import "server-only";
/**
 * Vehicle directory. data/vehicles.json is the single source of truth:
 * brand > model > variants > specs > availability > support level > services.
 */
import raw from "@/data/vehicles.json";
import creditsJson from "@/data/image-credits.json";
import type { Availability, Compat, FinderVehicle, Variant, VehicleCardData } from "./labels";

interface RawVehicle {
  brand: string; model: string; slug: string; body: string;
  availability: Availability; availability_note: string; availability_source: string | null;
  compat: Compat; services: string[]; price_from: number | null;
  image: string; company_photo: boolean; checked: string; variants: Variant[];
}
export interface Vehicle extends FinderVehicle {
  slug: string; body: string; note: string; source: string | null; checked: string; indexable: boolean;
}
export interface Credit { title: string; author: string; license: string; license_url: string; source: string }
export interface Brand { name: string; slug: string; url: string; count: number; supported: number }

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Services offered at each support level unless a vehicle lists its own. */
const SERVICES_BY_LEVEL: Record<Compat, string[]> = {
  supported: ["hybrid-battery-replacement", "hybrid-battery-diagnostics", "battery-cell-replacement", "battery-balancing", "battery-cleaning", "computerized-vehicle-scanning", "hybrid-battery-health-inspection"],
  confirm: ["hybrid-battery-diagnostics", "computerized-vehicle-scanning", "hybrid-battery-health-inspection", "battery-cleaning"],
  specialist: [],
  unsupported: [],
};
const COMPAT_ORDER: Compat[] = ["supported", "confirm", "specialist", "unsupported"];
const AVAIL_ORDER: Availability[] = ["official", "launched", "booking", "used", "imported", "upcoming", "international"];

/** Only pages with something useful for a customer are offered to search engines. */
function indexable(v: RawVehicle) {
  if (v.compat === "supported" || v.compat === "confirm") return v.availability !== "international";
  return v.availability === "official" || v.availability === "launched" || v.availability === "booking";
}

/** Every vehicle, best first: supported, priced, in market, then A to Z. */
export const VEHICLES: Vehicle[] = (raw as unknown as RawVehicle[])
  .map((v) => {
    const brandSlug = slugify(v.brand);
    return {
      id: `${brandSlug}-${v.slug}`, slug: v.slug, title: `${v.brand} ${v.model}`, brand: v.brand, brandSlug, model: v.model,
      url: `/vehicles/${brandSlug}/${v.slug}/`, types: [...new Set(v.variants.map((r) => r.powertrain))], body: v.body,
      availability: v.availability, note: v.availability_note, source: v.availability_source, checked: v.checked,
      compat: v.compat, services: v.services.length ? v.services : SERVICES_BY_LEVEL[v.compat], price: v.price_from,
      img: v.image ? `/img/vehicles/${v.image}` : "", variants: v.variants, indexable: indexable(v),
    };
  })
  .sort((a, b) =>
    COMPAT_ORDER.indexOf(a.compat) - COMPAT_ORDER.indexOf(b.compat) ||
    Number(!a.price) - Number(!b.price) ||
    AVAIL_ORDER.indexOf(a.availability) - AVAIL_ORDER.indexOf(b.availability) ||
    a.title.localeCompare(b.title));

export const getVehicle = (brand: string, slug: string) => VEHICLES.find((v) => v.brandSlug === brand && v.slug === slug);
export const byId = (id: string) => VEHICLES.find((v) => v.id === id);
export const supported = () => VEHICLES.filter((v) => v.compat === "supported");
export const getCredit = (id: string) => (creditsJson as Record<string, Credit>)[id];
export const CREDITS = Object.values(creditsJson as Record<string, Credit>).sort((a, b) => a.title.localeCompare(b.title));

export const BRANDS: Brand[] = Object.values(
  VEHICLES.reduce<Record<string, Brand>>((acc, v) => {
    const b = (acc[v.brandSlug] ??= { name: v.brand, slug: v.brandSlug, url: `/vehicles/${v.brandSlug}/`, count: 0, supported: 0 });
    b.count++;
    if (v.compat === "supported") b.supported++;
    return acc;
  }, {}),
).sort((a, b) => a.name.localeCompare(b.name));

export const card = (v: Vehicle): VehicleCardData => ({
  id: v.id, title: v.title, brand: v.brand, brandSlug: v.brandSlug, model: v.model, url: v.url, types: v.types,
  availability: v.availability, compat: v.compat, price: v.price, img: v.img,
});
export const quoteUrl = (v: VehicleCardData, variant?: string) =>
  `/contact-us/?${new URLSearchParams({ brand: v.brand, model: variant ? `${v.model}, ${variant}` : v.model })}#quote`;
