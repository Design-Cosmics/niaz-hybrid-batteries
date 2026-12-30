import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import { More } from "@/components/Links";
import PageHead from "@/components/PageHead";
import VehicleCard from "@/components/VehicleCard";
import { meta } from "@/lib/seo";
import { BRANDS, card, VEHICLES } from "@/lib/vehicles";

type Props = { params: Promise<{ brand: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => BRANDS.map((b) => ({ brand: b.slug }));

async function find(params: Props["params"]) {
  const { brand } = await params;
  const b = BRANDS.find((x) => x.slug === brand);
  if (!b) notFound();
  return { b, list: VEHICLES.filter((v) => v.brandSlug === brand) };
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { b, list } = await find(params);
  return meta({
    path: b.url, index: list.some((v) => v.indexable), title: `${b.name} Hybrid and EV Batteries in Pakistan`,
    description: b.supported ? `${b.name} hybrid and electric models in Pakistan with battery specs, availability and the ones we supply batteries for.` : `${b.name} hybrid and electric models: battery capacity, range, availability in Pakistan and what battery service is possible.`,
  });
}
export default async function BrandPage({ params }: Props) {
  const { b, list } = await find(params);
  const lead = b.supported
    ? `We supply and fit hybrid batteries for ${b.supported === 1 ? `one ${b.name} model` : `${b.supported} ${b.name} models`} here. Open a model to see variants, battery details and the services that apply.`
    : list.some((v) => v.compat === "confirm")
      ? `We can scan and inspect the conventional hybrids in this list. Plug-in and electric ${b.name} models need specialist high-voltage equipment.`
      : `We do not currently offer battery work for these ${b.name} models. We list them so owners can check specs and get a straight answer.`;
  return (
    <>
      <PageHead title={`${b.name} hybrid and electric batteries`} lead={lead} crumbs={[["Vehicles", "/vehicles/"], [b.name, b.url]]} />
      <section className="sec sec--tight"><div className="wrap">
        <h2 className="count">{b.count} {b.name} {b.count === 1 ? "model" : "models"}</h2>
        <div className="cars">{list.map((v) => <VehicleCard key={v.id} v={card(v)} reveal />)}</div>
        <p className="mt"><More href="/vehicles/">All brands</More></p></div></section>
      <Cta title={`Own a ${b.name}?`} text="Send us the model, year and what the car is doing. We will tell you what is possible." />
    </>
  );
}
