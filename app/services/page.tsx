import Link from "next/link";
import Cta from "@/components/Cta";
import PageHead from "@/components/PageHead";
import { ServiceGrid } from "@/components/Services";
import { meta } from "@/lib/seo";

export const metadata = meta({ path: "/services/", title: "Hybrid Battery and ABS Services", description: "Hybrid battery replacement, diagnostics, cell replacement, balancing, cleaning, scanning and ABS replacement in Karachi and across Pakistan." });

export default function Services() {
  return (
    <>
      <PageHead title="Hybrid battery and ABS services" crumbs={[["Services", "/services/"]]} lead="Seven services that cover the life of a hybrid battery, plus genuine ABS units. At our Karachi workshop, or at your doorstep in eligible areas." />
      <section className="sec sec--tight"><div className="wrap"><h2 className="sr">Our services</h2><ServiceGrid /></div></section>
      <section className="sec sec--alt" aria-labelledby="ev-h"><div className="wrap split">
        <div><h2 id="ev-h">Plug-in and electric cars</h2></div>
        <div className="prose"><p>Conventional hybrid batteries are our everyday work. The packs in plug-in, range-extended and fully electric cars hold many times more energy and run at higher voltage. Opening them needs specialist equipment and training, so we do not advertise repairs for them.</p><p>If you drive one, check it in the <Link href="/vehicles/">vehicle directory</Link> or ask us. We will tell you what is possible and when the authorised dealer is the right place.</p></div>
      </div></section>
      <Cta />
    </>
  );
}
