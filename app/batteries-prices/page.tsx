import Link from "next/link";
import Contact from "@/components/Contact";
import PageHead from "@/components/PageHead";
import { Chips } from "@/components/Services";
import { price } from "@/lib/labels";
import { meta } from "@/lib/seo";
import { quoteUrl, supported } from "@/lib/vehicles";

export const metadata = meta({ path: "/batteries-prices/", title: "Hybrid Battery Price in Pakistan", description: "Starting prices for hybrid batteries in Pakistan by model: Toyota Prius, Aqua, Axio, Corolla Cross, Honda Vezel, Fit, Nissan Note and more." });

export default function Prices() {
  return (
    <>
      <PageHead title="Hybrid battery prices in Pakistan" crumbs={[["Battery Prices", "/batteries-prices/"]]} lead="Starting prices by model. Your exact price depends on year, battery type and the warranty you choose, so ask for a quote before you decide." />
      <section className="sec sec--tight"><div className="wrap">
        <div className="tbl tbl--price"><table><thead><tr><th scope="col">Vehicle</th><th scope="col">Battery from</th><th scope="col"><span className="sr">Action</span></th></tr></thead><tbody>
          {supported().map((v) => (
            <tr key={v.id}><th scope="row"><Link href={v.url}>{v.img && <img src={v.img} alt="" width={120} height={75} loading="lazy" />}{v.title}</Link></th>
              <td>{v.price ? <b>{price(v.price)}</b> : "Call for price"}</td><td><Link className="btn btn--line btn--sm" href={quoteUrl(v)} prefetch={false}>Get a quote<span className="sr"> for {v.title}</span></Link></td></tr>
          ))}</tbody></table></div>
        <h2 className="mt">Included with every battery we install</h2>
        <Chips items={["Installation", "Error clearing", "Hybrid fan cleaning", "Computer scanning", "Battery cleaning", "Official warranty card"]} />
        <p className="note">Doorstep installation is available in eligible areas. Ask about any service charge for your location. Other hybrid? <Link href="/vehicles/">Check the directory</Link>.</p>
      </div></section>
      <Contact />
    </>
  );
}
