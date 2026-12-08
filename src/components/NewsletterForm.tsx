"use client";

import { FormEvent, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";

export function NewsletterForm({ locale }: { locale: Locale }) {
  const copy = ui[locale].form;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "newsletter",
          email: data.get("email"),
          company: data.get("company"),
          locale,
        }),
      });
      const json = (await response.json()) as { ok?: boolean; error?: string };
      if (json.ok) {
        setStatus("done");
        setMessage(copy.newsletterSuccess);
        return;
      }
      setStatus("error");
      setMessage(json.error === "unconfigured" ? copy.unconfigured : copy.failed);
    } catch {
      setStatus("error");
      setMessage(copy.failed);
    }
  }

  if (status === "done") return <p className="ok">{message}</p>;

  return (
    <form onSubmit={onSubmit}>
      <p className="kicker">{copy.newsletter}</p>
      <p className="note">{copy.newsletterHint}</p>
      <label className="hp" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="field">
        <span>{copy.email}</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <button className="button" type="submit" disabled={status === "sending"} style={{ marginTop: "1rem" }}>
        {status === "sending" ? copy.sending : copy.newsletterSubmit}
      </button>
      {status === "error" ? <p className="note">{message}</p> : null}
    </form>
  );
}
