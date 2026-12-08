import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const kinds = new Set([
  "performance",
  "residency",
  "visit",
  "partnership",
  "other",
  "newsletter",
]);

const hits = new Map<string, { count: number; reset: number }>();

function clean(value: unknown, max: number) {
  return (typeof value === "string" ? value : "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);
}

function emailOk(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let json: Record<string, unknown>;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
    }
    json = body as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  if (clean(json.company, 200)) {
    return NextResponse.json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const bucket = hits.get(ip);
  if (!bucket || bucket.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60 * 60 * 1000 });
  } else if (bucket.count >= 8) {
    return NextResponse.json({ ok: false, error: "failed" }, { status: 429 });
  } else {
    bucket.count += 1;
  }

  const kind = clean(json.kind, 40);
  const email = clean(json.email, 160);
  const name = clean(json.name, 120);
  const message = (typeof json.message === "string" ? json.message : "")
    .replace(/\u0000/g, "")
    .trim()
    .slice(0, 4000);
  const locale = json.locale === "en" ? "en" : "sq";

  if (!kinds.has(kind) || !emailOk(email)) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }
  if (kind !== "newsletter" && (!name || !message)) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO;
  if (!host || !user || !pass || !to) {
    return NextResponse.json({ ok: false, error: "unconfigured" }, { status: 503 });
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const labels: Record<string, string> = {
    performance: locale === "sq" ? "Shfaqje" : "Performance",
    residency: locale === "sq" ? "Rezidencë" : "Residency",
    visit: locale === "sq" ? "Vizitë" : "Visit",
    partnership: locale === "sq" ? "Partneritet ose donacion" : "Partnership or donation",
    other: locale === "sq" ? "Tjetër" : "Other",
    newsletter: "Newsletter",
  };

  const organization = clean(json.organization, 160);
  const phone = clean(json.phone, 40);
  const date = clean(json.date, 40);
  const subject =
    kind === "newsletter"
      ? `SERPENTINE · Newsletter · ${email}`
      : `SERPENTINE · ${labels[kind]} · ${name}`;

  const text = [
    `Language: ${locale}`,
    `Kind: ${labels[kind]}`,
    `Name: ${name}`,
    `Email: ${email}`,
    organization ? `Organisation: ${organization}` : "",
    phone ? `Phone: ${phone}` : "",
    date ? `Preferred date: ${date}` : "",
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || user,
      to,
      replyTo: email,
      subject,
      text,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ ok: false, error: "failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
