import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import { More, QUOTE, WaBtn } from "@/components/Links";
import PageHead from "@/components/PageHead";
import { ServiceDetail, ServiceLinks } from "@/components/Services";
import { Rail } from "@/components/VehicleCard";
import { JsonLd, meta, serviceSchema } from "@/lib/seo";
import { getService, SERVICES, serviceUrl } from "@/lib/site";
import { card, supported } from "@/lib/vehicles";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
/** ABS replacement keeps its original URL, /abs-replacement/. */
export const generateStaticParams = () => SERVICES.filter((s) => !s.url).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? meta({ path: serviceUrl(s), title: s.seo_title, description: s.seo_desc }) : {};
}
export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  return (
    <>
      <JsonLd data={serviceSchema({ name: s.title, description: s.seo_desc, url: serviceUrl(s) })} />
      <PageHead title={s.title} lead={s.lead} img={s.image} alt={`${s.title} at the Niaz Hybrid Battery Centre workshop`} crumbs={[["Services", "/services/"], [s.title, serviceUrl(s)]]}>
        <Link className="btn btn--main" href={QUOTE}>Request a quote</Link>
        <WaBtn text={`Hello, I need ${s.title.toLowerCase()} for my car. Model and year: `}>WhatsApp us</WaBtn>
      </PageHead>
      <ServiceDetail s={s} />
      <section className="sec sec--alt" aria-labelledby="sv-car"><div className="wrap">
        <div className="sec__head sec__head--row"><h2 id="sv-car">Popular vehicles we service</h2><More href="/vehicles/">Find your vehicle</More></div>
        <Rail label="Popular vehicles" items={supported().filter((v) => v.services.includes(s.slug)).slice(0, 8).map(card)} />
      </div></section>
      <section className="sec" aria-labelledby="sv-oth"><div className="wrap"><div className="sec__head"><h2 id="sv-oth">Related services</h2></div><ServiceLinks items={SERVICES.filter((o) => o !== s)} /></div></section>
      <Cta />
    </>
  );
}
