import type { FinderVehicle } from "./labels";

let pending: Promise<FinderVehicle[]> | null = null;

/** The full directory, fetched once and only when a visitor starts using the finder or the form. */
export function loadVehicles() {
  pending ??= fetch("/vehicles.json")
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<FinderVehicle[]>; })
    .catch((e) => { pending = null; throw e; });
  return pending;
}
