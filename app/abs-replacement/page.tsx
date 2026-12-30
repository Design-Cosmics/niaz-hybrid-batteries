import AbsHead, { ABS_CTA } from "@/components/AbsHead";
import Cta from "@/components/Cta";
import { More } from "@/components/Links";
import { Chips, ServiceDetail } from "@/components/Services";
import { JsonLd, meta, serviceSchema } from "@/lib/seo";
import { getService } from "@/lib/site";

const s = getService("abs-replacement")!;
export const metadata = meta({ path: "/abs-replacement/", title: s.seo_title, description: s.seo_desc });

const CARS = ["Toyota Prius", "Toyota Aqua", "Toyota Camry and Crown", "Toyota Axio", "Toyota Fielder", "Toyota Sienta", "Toyota Vitz", "Toyota C-HR", "Toyota Corolla Cross", "Honda Fit", "Honda Vezel", "Honda Grace", "Honda Insight", "Honda Civic Hybrid", "Honda Accord Hybrid", "Nissan Note e-Power", "Haval H6", "MG HS", "Lexus models"];

export default function AbsReplacement() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: s.title, description: s.seo_desc, url: "/abs-replacement/" })} />
      <AbsHead title="Genuine ABS replacement for hybrid cars" lead={s.lead} img="abs-unit" alt="Imported ABS actuator with brake fluid reservoir" name="ABS Replacement" url="/abs-replacement/" />
      <ServiceDetail s={s} />
      <section className="sec sec--alt"><div className="wrap split"><div><h2>Cars we supply ABS units for</h2><p>Not listed? Ask us. We can check many other models.</p></div><Chips items={CARS} /></div></section>
      <section className="sec"><div className="wrap split"><div><h2>Why not a repaired unit?</h2></div><div className="prose"><p>Your brakes depend on it. Repaired and locally used ABS units are often sold without a proper warranty, and it is hard to know how long they will last.</p><p>Ours are genuine units imported from Japan, the UAE and Thailand, with import certificates and warranty documents. Fitting, brake cleaning and error clearing are free with the unit.</p><p><More href="/abs-system/">How ABS diagnostics work</More></p></div></div></section>
      <Cta {...ABS_CTA} />
    </>
  );
}
