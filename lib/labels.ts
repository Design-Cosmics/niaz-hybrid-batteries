/** Types and labels shared by server and browser code. Keep this file free of large data imports. */
export type Powertrain = "HEV" | "PHEV" | "BEV" | "REEV" | "MHEV";
export type Availability = "official" | "launched" | "booking" | "upcoming" | "imported" | "used" | "international";
export type Compat = "supported" | "confirm" | "specialist" | "unsupported";

export interface Variant {
  name: string;
  powertrain: Powertrain;
  years: string | null;
  battery_kwh: number | null;
  battery_chemistry: string | null;
  battery_voltage: number | null;
  range_km: number | null;
  range_cycle: string | null;
  engine_cc: number | null;
  source: string | null;
  /** Optional override; otherwise worked out by variantCompat(). */
  compat?: Compat;
}

/** What a vehicle card needs, nothing more. */
export interface VehicleCardData {
  id: string;
  title: string;
  brand: string;
  brandSlug: string;
  model: string;
  url: string;
  types: Powertrain[];
  availability: Availability;
  compat: Compat;
  price: number | null;
  img: string;
}
/** Card data plus variants and services: the finder's index. */
export interface FinderVehicle extends VehicleCardData {
  services: string[];
  variants: Variant[];
}

export const POWERTRAINS: Record<Powertrain, { label: string; long: string }> = {
  HEV: { label: "Hybrid", long: "Hybrid (HEV)" },
  PHEV: { label: "Plug-in hybrid", long: "Plug-in hybrid (PHEV)" },
  BEV: { label: "Fully electric", long: "Fully electric (BEV)" },
  REEV: { label: "Range extended", long: "Range extended electric (REEV)" },
  MHEV: { label: "Mild hybrid", long: "Mild hybrid (MHEV)" },
};

export const AVAILABILITY: Record<Availability, string> = {
  official: "Officially available in Pakistan",
  launched: "Officially launched",
  booking: "Booking open",
  upcoming: "Announced / upcoming",
  imported: "Privately imported",
  used: "Available in used market",
  international: "International model, not confirmed in Pakistan",
};

export const COMPAT: Record<Compat, { label: string; title: string; text: string }> = {
  supported: {
    label: "We service this",
    title: "Supported by Niaz Hybrid Battery",
    text: "This model is on our battery list. Send us the year and variant so we can match the right pack.",
  },
  confirm: {
    label: "Inspection first",
    title: "We can inspect it, then confirm",
    text: "We can scan and inspect this hybrid. Battery availability has to be confirmed for your exact year and variant before we quote.",
  },
  specialist: {
    label: "Specialist EV work",
    title: "Needs specialist high-voltage equipment",
    text: "This car has a large high-voltage traction pack, which is different work from a conventional hybrid battery. We do not advertise pack repair for it. Ask us and we will tell you honestly what is possible, or use the authorised dealer.",
  },
  unsupported: {
    label: "Not supported",
    title: "Not currently supported",
    text: "We do not offer battery work for this vehicle at the moment. It is listed for reference only.",
  },
};

/** A model can mix a conventional hybrid we service with a plug-in or electric version that has a very different pack. */
export function variantCompat(level: Compat, v: Variant): Compat {
  if (v.compat) return v.compat;
  const conventional = v.powertrain === "HEV" || v.powertrain === "MHEV";
  return !conventional && (level === "supported" || level === "confirm") ? "specialist" : level;
}

export const price = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
export const isPlugIn = (p: Powertrain) => p === "PHEV" || p === "BEV" || p === "REEV";
