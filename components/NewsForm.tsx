"use client";
import { useState, type FormEvent } from "react";
import { track } from "./Analytics";
import { sendLead, validate, type LeadReply } from "@/lib/lead";

export default function NewsForm() {
  const [busy, setBusy] = useState(false);
  const [reply, setReply] = useState<LeadReply | null>(null);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const bad = validate("newsletter", { email: String(new FormData(form).get("email") ?? "") }).email;
    if (bad) { setReply({ ok: false, message: bad }); form.querySelector<HTMLInputElement>("[name=email]")?.focus(); return; }
    setBusy(true);
    const r = await sendLead(form);
    setBusy(false);
    setReply(r);
    if (r.ok) { form.reset(); track("generate_lead", { method: "newsletter" }); }
  }
  return (
    <form className="news" action="/api/lead/" method="post" noValidate onSubmit={submit}>
      <input type="hidden" name="form" value="newsletter" /><input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label htmlFor="news-email">Get battery care tips and offers by email</label>
      <div className="news__row"><input id="news-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" required aria-describedby="news-status" /><button className="btn btn--line btn--sm" type="submit" disabled={busy}>Subscribe</button></div>
      <p id="news-status" className={`form__status ${reply ? (reply.ok ? "is-ok" : "is-bad") : ""}`} role="status">{reply?.message}</p>
    </form>
  );
}
