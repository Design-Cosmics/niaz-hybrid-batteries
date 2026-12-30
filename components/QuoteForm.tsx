"use client";
import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { track } from "./Analytics";
import Icon from "./Icon";
import { loadVehicles } from "@/lib/client-vehicles";
import { sendLead, validate, type Fields, type LeadReply } from "@/lib/lead";
import { wa } from "@/lib/wa";

export default function QuoteForm({ brands }: { brands: string[] }) {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Fields>({});
  const [reply, setReply] = useState<LeadReply | null>(null);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [models, setModels] = useState<string[]>([]);

  const el = (name: string) => form.current!.elements.namedItem(name) as HTMLInputElement;
  const values = (): Fields => Object.fromEntries([...new FormData(form.current!)].map(([k, v]) => [k, String(v).trim()]));

  useEffect(() => {
    setReady(true);
    // Filled in from a vehicle page or the finder: /contact-us/?brand=Toyota&model=Aqua#quote
    const p = new URLSearchParams(location.search), brand = p.get("brand"), model = p.get("model");
    if (brand && brands.includes(brand)) el("brand").value = brand;
    if (model) el("model").value = model.slice(0, 80);
  }, [brands]);

  const suggest = () => loadVehicles().then((all) => {
    const brand = el("brand").value;
    setModels([...new Set(all.filter((v) => !brand || v.brand === brand).map((v) => v.model))]);
  }).catch(() => {});

  function fail(e: Fields, message: string) {
    setErrors(e);
    setReply({ ok: false, message });
    const first = Object.keys(e)[0];
    if (first) el(first)?.focus();
  }
  async function submit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate("quote", values());
    if (Object.keys(e).length) return fail(e, "Please check the highlighted fields.");
    setErrors({}); setReply(null); setBusy(true);
    const r = await sendLead(form.current!);
    setBusy(false);
    if (r.errors && Object.keys(r.errors).length) return fail(r.errors, r.message);
    setReply(r);
    if (r.ok) { form.current!.reset(); track("generate_lead", { method: "quote" }); }
  }
  function whatsapp() {
    const v = values(), { name: _n, phone: _p, ...e } = validate("quote", v);
    if (Object.keys(e).length) return fail(e, "Add your car details first.");
    setErrors({}); setReply(null);
    const lines = ["Hello Niaz Hybrid Battery, I would like a quote.", `Car: ${v.brand} ${v.model} ${v.year}`, v.km && `Km driven: ${v.km}`, v.name && `Name: ${v.name}`, v.message];
    track("whatsapp_click");
    window.open(wa(lines.filter(Boolean).join("\n")), "_blank", "noopener");
  }
  const bind = (name: string) => ({ id: `q-${name}`, name, "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `e-${name}` : undefined });
  const err = (name: string) => <p className="fld__err" id={`e-${name}`}>{errors[name]}</p>;
  const field = (name: string, label: string, attrs: InputHTMLAttributes<HTMLInputElement>) => (
    <div className="fld"><label htmlFor={`q-${name}`}>{label}</label><input {...bind(name)} {...attrs} />{err(name)}</div>
  );

  return (
    <form
      ref={form} className="form" id="quote" action="/api/lead/" method="post" noValidate onSubmit={submit}
      onInput={(e) => { const n = (e.target as HTMLInputElement).name; if (errors[n]) setErrors(({ [n]: _, ...rest }) => rest); }}
    >
      <input type="hidden" name="form" value="quote" /><input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {field("name", "Your name", { type: "text", autoComplete: "name", required: true, maxLength: 80 })}
      {field("phone", "Phone number", { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "0300 1234567", required: true, maxLength: 24 })}
      <div className="fld"><label htmlFor="q-brand">Vehicle brand</label><div className="sel">
        <select {...bind("brand")} required defaultValue="" onChange={suggest}><option value="">Choose brand</option>{brands.map((b) => <option key={b}>{b}</option>)}<option>Other</option></select><Icon name="chevron" /></div>{err("brand")}</div>
      {field("model", "Vehicle model", { type: "text", list: "q-models", placeholder: "Aqua, Vezel, Prius", required: true, maxLength: 80, autoComplete: "off", onFocus: suggest })}
      <datalist id="q-models">{models.map((m) => <option key={m} value={m} />)}</datalist>
      {field("year", "Vehicle year", { type: "text", inputMode: "numeric", placeholder: "2016", required: true, maxLength: 4 })}
      {field("km", "Km driven (optional)", { type: "text", inputMode: "numeric", placeholder: "120000", maxLength: 12 })}
      <div className="fld fld--full"><label htmlFor="q-message">Message (optional)</label><textarea id="q-message" name="message" rows={4} maxLength={2000} placeholder="Warning lights, symptoms, or the city you are in" /></div>
      <div className="form__foot fld--full"><button className="btn btn--main" type="submit" disabled={busy}>Request a quote</button>{ready && <button className="btn btn--line" type="button" onClick={whatsapp}><Icon name="whatsapp" />Send on WhatsApp instead</button>}</div>
      <p className={`form__status fld--full ${reply ? (reply.ok ? "is-ok" : "is-bad") : ""}`} role="status">{reply?.message}</p>
      <p className="form__note fld--full">We use these details only to answer your request.</p>
    </form>
  );
}
