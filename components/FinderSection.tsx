import Finder from "./Finder";
import { SERVICES, serviceUrl } from "@/lib/site";
import { VEHICLES } from "@/lib/vehicles";
import type { Powertrain } from "@/lib/labels";

export default function FinderSection() {
  const counts: Partial<Record<Powertrain, number>> = {};
  for (const v of VEHICLES) for (const t of v.types) counts[t] = (counts[t] ?? 0) + 1;
  return (
    <section className="sec sec--alt finder" id="finder" aria-labelledby="finder-h"><div className="wrap">
      <div className="sec__head"><h2 id="finder-h">Find the right battery for your vehicle</h2><p>Type your car, or choose it step by step. You will see its battery details, whether it is sold in Pakistan, and what we can do for it.</p></div>
      <Finder counts={counts} services={Object.fromEntries(SERVICES.map((s) => [s.slug, [s.title, serviceUrl(s)] as [string, string]]))} />
    </div></section>
  );
}
