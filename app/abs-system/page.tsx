import AbsHead, { ABS_CTA } from "@/components/AbsHead";
import Cta from "@/components/Cta";
import Icon from "@/components/Icon";
import { More } from "@/components/Links";
import { JsonLd, meta, serviceSchema } from "@/lib/seo";

const description = "ABS fault code scanning, module replacement, brake inspection and test drive for hybrid cars, at our Karachi workshop or your location.";
export const metadata = meta({ path: "/abs-system/", title: "ABS Fault Scanning and Repair for Hybrid Cars", description });

const COVERS = [
  ["scan", "Fault code scanning", "We scan the ABS system, identify the fault codes and clear them where the cause has been fixed."],
  ["box", "Genuine imported modules", "ABS units come with a warranty card. We do not fit repaired or locally used units."],
  ["tool", "Module replacement", "Faulty units are replaced, fitted and connected by our own technicians."],
  ["brake", "Brake inspection", "Key ABS components and related brake functions are checked while the car is with us."],
  ["pin", "Workshop or on location", "Come to DHA Karachi, or ask whether we can come to you."],
  ["car", "Test drive", "Every ABS job ends with a final inspection and a test drive."],
];
export default function AbsSystem() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "ABS diagnostics and repair", description, url: "/abs-system/" })} />
      <AbsHead title="ABS diagnostics and repair" lead="ABS fault scanning, module replacement, brake inspection and a test drive, at our workshop or your location." img="abs-stock" alt="Imported ABS actuators laid out at the workshop" name="ABS Diagnostics and Repair" url="/abs-system/" />
      <section className="sec sec--tight"><div className="wrap"><div className="sec__head"><h2>What the ABS service covers</h2></div>
        <ul className="grid3">{COVERS.map(([i, t, d]) => <li key={t} data-reveal=""><Icon name={i} /><h3>{t}</h3><p>{d}</p></li>)}</ul>
        <p className="mt"><More href="/abs-replacement/">See ABS replacement and supported cars</More></p></div></section>
      <Cta {...ABS_CTA} />
    </>
  );
}
