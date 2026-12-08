"use client";

import { FormEvent, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/content/types";

const kinds = ["performance", "residency", "visit", "partnership", "other"] as const;

export function ContactForm({ locale }: { locale: Locale }) {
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
          kind: data.get("kind"),
          name: data.get("name"),
          organization: data.get("organization"),
          email: data.get("email"),
          phone: data.get("phone"),
          date: data.get("date"),
          message: data.get("message"),
          company: data.get("company"),
          locale,
        }),
      });
      const json = (await response.json()) as { ok?: boolean; error?: string };
      if (json.ok) {
        setStatus("done");
        setMessage(copy.success);
        return;
      }
      setStatus("error");
      setMessage(
        json.error === "unconfigured"
          ? copy.unconfigured
          : json.error === "validation"
            ? copy.validation
            : copy.failed,
      );
    } catch {
      setStatus("error");
      setMessage(copy.failed);
    }
  }

  if (status === "done") return <p className="ok">{message}</p>;

  return (
    <form onSubmit={onSubmit} className="form-grid">
      <label className="hp" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="field">
        <span>{copy.name}</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label className="field">
        <span>{copy.organization}</span>
        <input name="organization" autoComplete="organization" />
      </label>
      <label className="field">
        <span>{copy.email}</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="field">
        <span>{copy.phone}</span>
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label className="field">
        <span>{copy.kind}</span>
        <select name="kind" defaultValue="visit">
          {kinds.map((kind) => (
            <option key={kind} value={kind}>
              {copy.kinds[kind]}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>{copy.date}</span>
        <input name="date" />
      </label>
      <label className="field wide">
        <span>{copy.message}</span>
        <textarea name="message" required />
      </label>
      <div className="wide">
        <button className="button solid" type="submit" disabled={status === "sending"}>
          {status === "sending" ? copy.sending : copy.submit}
        </button>
        {status === "error" ? <p className="note">{message}</p> : null}
      </div>
    </form>
  );
}
