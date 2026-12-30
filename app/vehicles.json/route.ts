import { card, VEHICLES } from "@/lib/vehicles";
import type { FinderVehicle } from "@/lib/labels";

export const dynamic = "force-static";

/** Compact directory data for the finder and the quote form. */
export function GET() {
  return Response.json(VEHICLES.map((v): FinderVehicle => ({ ...card(v), services: v.services, variants: v.variants.map((r) => ({ ...r, source: null })) })));
}
