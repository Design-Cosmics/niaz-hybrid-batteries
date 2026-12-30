import Link from "next/link";
import Cta from "@/components/Cta";
import Directory from "@/components/Directory";
import FinderSection from "@/components/FinderSection";
import PageHead from "@/components/PageHead";
import { CompatTag } from "@/components/VehicleCard";
import { COMPAT, type Compat } from "@/lib/labels";
import { meta } from "@/lib/seo";
import { BRANDS, card, VEHICLES } from "@/lib/vehicles";

export const metadata = meta({ path: "/vehicles/", title: "Hybrid and EV Directory for Pakistan", description: "Find your hybrid, plug-in or electric car. Compare battery specs, check availability in Pakistan and see whether we service it." });

export default function Vehicles() {
  return (
    <>
      <PageHead title="Hybrid and electric vehicle directory" crumbs={[["Vehicles", "/vehicles/"]]} lead={`${VEHICLES.length} models from ${BRANDS.length} brands, with battery details, availability in Pakistan and an honest answer on whether we can service each one.`} />
      <FinderSection />
      <section className="sec" aria-labelledby="dir-h" id="directory"><div className="wrap">
        <div className="sec__head"><h2 id="dir-h">Browse every vehicle</h2></div>
        <Directory brands={BRANDS.map((b) => [b.slug, b.name])} items={VEHICLES.map((v) => ({ ...card(v), search: `${v.title} ${v.variants.map((r) => r.name).join(" ")}`.toLowerCase() }))} />
      </div></section>
      <section className="sec sec--alt" aria-labelledby="br-h"><div className="wrap"><div className="sec__head"><h2 id="br-h">Browse by brand</h2></div>
        <ul className="brands">{BRANDS.map((b) => <li key={b.slug}><Link href={b.url} prefetch={false}>{b.name} <span>{b.count}</span></Link></li>)}</ul></div></section>
      <section className="sec" aria-labelledby="how-h"><div className="wrap"><div className="sec__head"><h2 id="how-h">What the support labels mean</h2></div>
        <ul className="grid4">{(Object.keys(COMPAT) as Compat[]).map((k) => <li key={k}><CompatTag level={k} /><h3>{COMPAT[k].title}</h3><p>{COMPAT[k].text}</p></li>)}</ul>
        <p className="note">Specifications and availability were checked against public sources in December 2026 and are linked on each vehicle page. Markets change quickly, so confirm with the dealer before you buy a car.</p></div></section>
      <Cta title="Car not in the list?" text="Tell us the make, model and year. We will check battery options for you." />
    </>
  );
}
