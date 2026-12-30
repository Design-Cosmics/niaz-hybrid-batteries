import { SITE } from "@/lib/site";
import { validate, type Fields, type LeadReply } from "@/lib/lead";

const LIMITS: Record<string, number> = { name: 80, phone: 24, email: 120, brand: 60, model: 80, year: 4, km: 12, message: 2000 };
const WINDOW = 10 * 60_000, MAX = 8;
/** Per server instance. Stops casual abuse; put a WAF rule in front for anything stronger. */
const hits = new Map<string, { n: number; until: number }>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, h] of hits) if (h.until < now) hits.delete(k);
  const h = hits.get(ip);
  if (!h || h.until < now) { hits.set(ip, { n: 1, until: now + WINDOW }); return false; }
  return ++h.n > MAX;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function reply(req: Request, status: number, body: LeadReply) {
  if (req.headers.get("accept")?.includes("text/html")) { // Sent without JavaScript.
    const detail = body.errors ? Object.values(body.errors).join(" ") : "";
    return new Response(`<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Niaz Hybrid Battery</title><body style="font:18px/1.6 system-ui;background:#05070B;color:#fff;padding:12vh 24px;max-width:36em;margin:auto"><h1>${body.ok ? "Thank you" : "Not sent yet"}</h1><p>${esc(body.message)} ${esc(detail)}</p><p>Call or WhatsApp <a style="color:#2EA6FF" href="tel:${SITE.phone_e164}">${SITE.phone}</a></p><p><a style="color:#2EA6FF" href="/contact-us/#quote">Back to the form</a></p>`, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
  }
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return reply(req, 403, { ok: false, message: "This form can only be sent from our website." });
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return reply(req, 413, { ok: false, message: "That message is too long. Please shorten it." });

  let form: FormData;
  try { form = await req.formData(); } catch { return reply(req, 400, { ok: false, message: "We could not read that form. Please try again." }); }

  const news = form.get("form") === "newsletter";
  const thanks = news ? "Thanks. You are on the list." : "Thanks. We have your details and will contact you soon.";
  if (form.get("website")) return reply(req, 200, { ok: true, message: thanks }); // A bot filled the hidden field: accept and discard.

  const f: Fields = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const raw = form.get(k);
    const value = typeof raw === "string" ? raw : "";
    // Control characters are removed so nothing can break out of a line in the email.
    f[k] = (k === "message" ? value.replace(/[^\P{Cc}\n]/gu, "") : value.replace(/\p{Cc}/gu, " ")).trim().slice(0, max);
  }
  const errors = validate(news ? "newsletter" : "quote", f);
  if (Object.keys(errors).length) return reply(req, 422, { ok: false, message: "Please check the highlighted fields.", errors });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return reply(req, 429, { ok: false, message: "Too many requests. Please call or WhatsApp us instead." });

  const failed = () => reply(req, 502, { ok: false, message: "We could not send your request just now. Please use WhatsApp or call us." });
  const { RESEND_API_KEY: key, LEAD_FROM: from, LEAD_TO: to = SITE.email, RESEND_API_URL: url = "https://api.resend.com/emails" } = process.env;
  if (!key || !from) {
    console.error("Lead email is not configured: set RESEND_API_KEY and LEAD_FROM.");
    return failed();
  }
  const subject = news ? `Newsletter sign-up: ${f.email}` : `Quote request: ${f.name}, ${f.brand} ${f.model} ${f.year}`;
  const text = Object.entries(f).filter(([, v]) => v).map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`).join("\n");
  try {
    const r = await fetch(url, {
      method: "POST", signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to || SITE.email], subject, text, ...(news ? { reply_to: f.email } : {}) }),
    });
    if (!r.ok) { console.error("Lead email rejected:", r.status); return failed(); }
  } catch (e) {
    console.error("Lead email failed:", (e as Error).name);
    return failed();
  }
  return reply(req, 200, { ok: true, message: thanks });
}
