import BatteryExplorer from "@/components/BatteryExplorer";
import Cta from "@/components/Cta";
import { More } from "@/components/Links";
import PageHead from "@/components/PageHead";
import TechCards from "@/components/TechCards";
import { meta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = meta({ path: "/battery-guide/", title: "HEV, PHEV, BEV and REEV Batteries Explained", description: "Plain-language guide to hybrid and EV batteries: how they work, why they fade, signs of failure, care, replacement and warranty." });

const TOC = [
  ["types", "HEV, PHEV, BEV and REEV"],
  ["how", "How hybrid batteries work"],
  ["difference", "Hybrid and EV batteries compared"],
  ["degradation", "Why batteries fade"],
  ["health", "Checking battery health"],
  ["care", "Making a battery last"],
  ["replacement", "When to replace"],
  ["warranty", "Warranty"],
];
export default function Guide() {
  return (
    <>
      <PageHead title="Hybrid and EV batteries, explained simply" crumbs={[["Battery Guide", "/battery-guide/"]]} lead="What the letters mean, why batteries fade, and how to tell when yours needs attention." />
      <div className="wrap guide">
        <nav className="guide__toc" aria-label="On this page"><h2>On this page</h2><ol>{TOC.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol></nav>
        <div className="guide__body">
<section id="types"><h2>What do HEV, PHEV, BEV and REEV mean?</h2><p>All four use an electric motor and a high-voltage battery. The difference is how big the battery is and how it is charged.</p><TechCards />
          <div className="prose"><h3>What is an HEV?</h3><p>A hybrid electric vehicle has an engine and a small battery. It recovers energy when you brake and uses it to help the engine. You never plug it in. Most hybrids on Pakistani roads, such as the Aqua, Prius and Vezel, are HEVs.</p><h3>What is a PHEV?</h3><p>A plug-in hybrid has a larger battery that you charge from a socket. It can do short daily trips on electricity, then runs like a hybrid on longer ones.</p><h3>What is a BEV?</h3><p>A battery electric vehicle has no engine at all. Everything depends on one large battery that you charge at home or at a public charger.</p><h3>What is a REEV?</h3><p>A range-extended electric vehicle is driven by its electric motor. It also carries a small engine that works mainly as a generator, recharging the battery when it runs low.</p></div></section>
          <section id="how"><h2>How hybrid batteries work</h2><div className="prose"><p>A hybrid battery is a chain of small modules connected in series to reach a high voltage. A control unit watches the voltage and temperature of each block and keeps the pack in a middle range, never completely full or empty.</p><p>It charges when you brake or when the engine has power to spare, and discharges when you pull away or accelerate. That can happen many times in a single trip, which is why cooling matters so much.</p></div><BatteryExplorer /></section>
          <section id="difference"><h2>Hybrid and EV batteries compared</h2><div className="tbl" tabIndex={0} role="region" aria-label="Comparison"><table><thead><tr><td></td><th scope="col">Hybrid (HEV)</th><th scope="col">Plug-in and electric</th></tr></thead><tbody>
          <tr><th scope="row">Typical size</th><td>About 1 to 2 kWh</td><td>About 10 to 100 kWh</td></tr><tr><th scope="row">Main job</th><td>Assist the engine</td><td>Drive the car</td></tr><tr><th scope="row">Usual location</th><td>Behind or under the rear seat</td><td>Under the floor</td></tr><tr><th scope="row">Cooling</th><td>Often air, through a cabin vent</td><td>Often liquid</td></tr><tr><th scope="row">Chemistry</th><td>NiMH or lithium-ion</td><td>Lithium-ion types such as LFP and NMC</td></tr><tr><th scope="row">Who works on it</th><td>A hybrid battery workshop like ours</td><td>A dealer or EV specialist with high-voltage pack equipment</td></tr></tbody></table></div><p className="note">High voltage is dangerous in both. Do not open a hybrid or EV battery yourself.</p></section>
          <section id="degradation"><h2>Why batteries fade</h2><div className="prose"><p>Every rechargeable battery loses capacity with age and use. Three things speed it up:</p><ul><li><b>Heat.</b> Hot weather, a parked car in the sun and a blocked battery fan all raise the temperature of the pack.</li><li><b>Imbalance.</b> When a few blocks weaken first, the rest work harder and the car limits the whole pack.</li><li><b>Long periods parked.</b> A hybrid left unused for months slowly loses charge.</li></ul></div></section>
          <section id="health"><h2>Checking battery health</h2><div className="prose"><p>Watch for lower fuel average, a charge gauge that rises and falls quickly, an engine that runs more than it used to, a loud fan behind the rear seat, or a hybrid warning light.</p><p>These signs can also come from other faults. A proper check compares the voltage and internal resistance of every block and reads the stored fault codes.</p><p><More href="/services/hybrid-battery-health-inspection/">Battery health inspection</More></p></div></section>
          <section id="care"><h2>Making a battery last</h2><div className="prose"><ul><li>Keep the vent near the rear seat clear. Seat covers and luggage often block it.</li><li>Have the battery fan cleaned as part of regular servicing, more often on dusty roads.</li><li>Drive the car regularly. If it will be parked for weeks, ask someone to run it.</li><li>Park in shade when you can.</li><li>Do not ignore a warning light that comes and goes.</li></ul><p><More href="/services/battery-cleaning/">Battery and fan cleaning</More></p></div></section>
          <section id="replacement"><h2>When to replace, and when not to</h2><div className="prose"><p>Replacement makes sense when several blocks are weak or the pack is old and uneven. Reconditioning can make sense when the fault is limited to a few modules and the rest test well. Testing decides, not the age of the car.</p><p><More href="/services/hybrid-battery-replacement/">Hybrid battery replacement</More></p></div></section>
          <section id="warranty"><h2>Warranty</h2><div className="prose"><p>Ask for the warranty period for your exact car, in writing. We offer up to {SITE.warranty_years} years on eligible hybrid batteries, recorded on an official warranty card. If your car is new, its battery is usually covered by the manufacturer, so check that first.</p><p><More href="/battery-warranty/">How our warranty works</More></p></div></section>
        </div>
      </div>
      <Cta />
    </>
  );
}
