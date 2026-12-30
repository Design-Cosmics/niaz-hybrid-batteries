/** Quote and newsletter rules, shared by the form in the browser and the API so they cannot drift apart. */
export type Fields = Record<string, string>;

export function validate(kind: "quote" | "newsletter", f: Fields): Fields {
  const v = (k: string) => (f[k] ?? "").trim();
  const e: Fields = {};
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"));
  if (kind === "newsletter") {
    if (!emailOk) e.email = "Enter a valid email address.";
    return e;
  }
  const digits = v("phone").replace(/\D/g, "");
  const year = Number(v("year"));
  if (v("name").length < 2) e.name = "Enter your name.";
  if (digits.length < 10 || digits.length > 15) e.phone = "Enter a valid phone number, e.g. 0300 1234567.";
  if (!v("brand")) e.brand = "Choose your vehicle brand.";
  if (!v("model")) e.model = "Enter your vehicle model.";
  if (!/^\d{4}$/.test(v("year")) || year < 1997 || year > new Date().getFullYear() + 1) e.year = "Enter the year, e.g. 2016.";
  return e;
}

export interface LeadReply { ok: boolean; message: string; errors?: Fields; whatsapp?: boolean }

export async function sendLead(form: HTMLFormElement): Promise<LeadReply> {
  try {
    const r = await fetch("/api/lead/", { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    return (await r.json()) as LeadReply;
  } catch {
    return { ok: false, message: "We could not reach the server. Please call or WhatsApp us.", whatsapp: true };
  }
}
