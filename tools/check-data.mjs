/** Validates data/*.json before a build. Run: npm run check:data */
import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(new URL(`../data/${f}.json`, import.meta.url)));
const problems = [];
const bad = (id, msg) => problems.push(`${id}: ${msg}`);
const oneOf = { availability: ["official", "launched", "booking", "upcoming", "imported", "used", "international"], compat: ["supported", "confirm", "specialist", "unsupported"], powertrain: ["HEV", "PHEV", "BEV", "REEV", "MHEV"] };
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const vehicles = read("vehicles"), credits = read("image-credits"), services = new Set(read("services").map((s) => s.slug));
const seen = new Set();
const range = (id, k, v, lo, hi) => { if (v !== null && (typeof v !== "number" || v < lo || v > hi)) bad(id, `${k} looks wrong: ${v}`); };
for (const v of vehicles) {
  const id = `${slug(v.brand ?? "")}-${v.slug}`;
  if (!v.brand || !v.model || !v.slug) bad(id, "brand, model and slug are required");
  if (v.slug !== slug(v.slug ?? "")) bad(id, "slug must be lowercase with hyphens");
  if (seen.has(id)) bad(id, "duplicate vehicle"); seen.add(id);
  for (const k of ["availability", "compat"]) if (!oneOf[k].includes(v[k])) bad(id, `unknown ${k}: ${v[k]}`);
  if (!v.availability_source && v.availability !== "international") bad(id, "availability needs a source");
  if (v.price_from !== null && v.compat !== "supported") bad(id, "only supported vehicles may show a battery price");
  for (const s of v.services) if (!services.has(s)) bad(id, `unknown service: ${s}`);
  if (v.image && !fs.existsSync(new URL(`../public/img/vehicles/${v.image}`, import.meta.url))) bad(id, `missing image: ${v.image}`);
  if (v.image && !v.company_photo && !credits[id]) bad(id, "photo has no credit");
  if (!v.variants?.length) bad(id, "needs at least one variant");
  for (const r of v.variants ?? []) {
    if (!oneOf.powertrain.includes(r.powertrain)) bad(id, `unknown powertrain: ${r.powertrain}`);
    if (r.compat && !oneOf.compat.includes(r.compat)) bad(id, `unknown variant compat: ${r.compat}`);
    range(id, "battery_kwh", r.battery_kwh, 0.02, 250); range(id, "battery_voltage", r.battery_voltage, 12, 1000);
    range(id, "range_km", r.range_km, 10, 1200); range(id, "engine_cc", r.engine_cc, 500, 7000);
  }
}
const brands = new Set(vehicles.map((v) => slug(v.brand)));
console.log(`${vehicles.length} models, ${vehicles.reduce((n, v) => n + v.variants.length, 0)} variants, ${brands.size} brands`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("Data OK");
