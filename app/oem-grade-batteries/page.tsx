import Link from "next/link";
import Cta from "@/components/Cta";
import { More } from "@/components/Links";
import PageHead from "@/components/PageHead";
import VehicleCard from "@/components/VehicleCard";
import Warranty from "@/components/Warranty";
import { meta } from "@/lib/seo";
import { card, supported } from "@/lib/vehicles";

export const metadata = meta({ path: "/oem-grade-batteries/", title: "Imported Hybrid Batteries in Pakistan", description: "NiMH and lithium hybrid batteries imported from Japan and Dubai for Prius, Aqua, Vezel, Axio and more, with up to 5 years warranty on eligible packs." });

export default function Solutions() {
  return (
    <>
      <PageHead title="Imported hybrid batteries, matched to your car" crumbs={[["Battery Solutions", "/oem-grade-batteries/"]]} lead="NiMH and lithium packs imported from Japan and Dubai, tested, fitted and backed by an official warranty card." img="cells-pack" alt="Open hybrid battery pack with rows of cylindrical cells">
        <Link className="btn btn--main" href="/vehicles/#finder">Find my battery</Link><Link className="btn btn--line" href="/batteries-prices/">See prices</Link>
      </PageHead>
      <section className="sec sec--tight"><div className="wrap"><div className="sec__head"><h2>Two battery types, one question: which does your car need?</h2><p>The right choice is the type your car was built with. We confirm it from the model, year and chassis code.</p></div>
        <ul className="grid2">
          <li data-reveal=""><h3>Nickel-metal hydride (NiMH)</h3><p>Used in many Toyota and Lexus hybrids and in earlier Honda hybrids. Built from a chain of modules, so faults can often be traced to individual blocks.</p><p className="note">Examples: Toyota Prius 3rd generation, Toyota Aqua NHP10, Lexus CT 200h</p></li>
          <li data-reveal=""><h3>Lithium-ion (Li-ion)</h3><p>Lighter for the same energy. Common in newer hybrids and in Honda and Nissan models. It depends on its control electronics, so the correct pack and scan matter.</p><p className="note">Examples: Honda Vezel RU3, Toyota Prius 4th generation 2WD, Nissan Note e-Power</p></li>
        </ul></div></section>
      <section className="sec sec--alt"><div className="wrap split"><div><h2>What we do and do not sell</h2></div><div className="prose"><p>We import original batteries directly from Japan and Dubai. We do not sell aftermarket packs, repaired packs passed off as new, or batteries already used in Pakistan.</p><p>Before you pay, ask to see where the battery came from, the import documents and the warranty terms. We would rather you check.</p></div></div></section>
      <section className="sec"><div className="wrap"><div className="sec__head sec__head--row"><h2>Batteries by model</h2><More href="/vehicles/">Full directory</More></div><div className="cars">{supported().map((v) => <VehicleCard key={v.id} v={card(v)} reveal />)}</div></div></section>
      <Warranty />
      <Cta />
    </>
  );
}
