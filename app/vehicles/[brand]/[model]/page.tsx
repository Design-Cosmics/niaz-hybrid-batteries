import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Crumbs from "@/components/Crumbs";
import { More, WaBtn } from "@/components/Links";
import { ServiceLinks } from "@/components/Services";
import { CompatTag, PhotoMorph, Rail, VehiclePhoto } from "@/components/VehicleCard";
import { AVAILABILITY, COMPAT, isPlugIn, POWERTRAINS, price, variantCompat } from "@/lib/labels";
import { JsonLd, meta, serviceSchema } from "@/lib/seo";
import { SERVICES } from "@/lib/site";
import { card, getCredit, getVehicle, quoteUrl, VEHICLES } from "@/lib/vehicles";

type Props = { params: Promise<{ brand: string; model: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => VEHICLES.map((v) => ({ brand: v.brandSlug, model: v.slug }));

async function find(params: Props["params"]) {
  const { brand, model } = await params;
  return getVehicle(brand, model) ?? notFound();
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = await find(params);
  const serviced = v.compat === "supported" || v.compat === "confirm";
  return meta({
    path: v.url, index: v.indexable,
    title: `${v.title} ${v.compat === "supported" ? "Hybrid Battery Replacement".slice(/hybrid/i.test(v.title) ? 7 : 0) : "Battery Specs and Service"}`,
    description: serviced
      ? `${v.title} battery in Pakistan${v.price ? ` from ${price(v.price)}` : ""}. Check variants, battery type, availability and services, then request a quote.`
      : `${v.title} battery capacity, range and availability in Pakistan, with a clear answer on what battery service is possible.`,
  });
}

const Val = ({ x, unit = "" }: { x: string | number | null; unit?: string }) => (x === null || x === "" ? <span className="nv">Not verified</span> : <>{x}{unit}</>);

export default async function VehiclePage({ params }: Props) {
  const v = await find(params);
  const info = COMPAT[v.compat], isSupported = v.compat === "supported";
  const levels = new Set(v.variants.map((r) => variantCompat(v.compat, r)));
  const plug = v.types.some(isPlugIn);
  const credit = getCredit(v.id);
  const services = SERVICES.filter((s) => v.services.includes(s.slug));
  const more = VEHICLES.filter((o) => o.brandSlug === v.brandSlug && o !== v).slice(0, 8);
  const checked = v.checked && new Date(`${v.checked}-15`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return (
    <>
      {isSupported && <JsonLd data={serviceSchema({ name: `${v.title} battery replacement`, url: v.url, minPrice: v.price })} />}
      <section className="veh"><div className="wrap veh__grid">
        <div className="veh__text">
          <Crumbs items={[["Vehicles", "/vehicles/"], [v.brand, `/vehicles/${v.brandSlug}/`], [v.model, v.url]]} />
          <h1><span>{v.brand}</span> {v.model}</h1>
          <p className="veh__meta">{v.types.map((t) => POWERTRAINS[t].long).join(", ")}{v.body && `. ${v.body}`}</p>
          <div className={`verdict verdict--${v.compat}`}><h2>{info.title}</h2><p>{info.text}</p>{levels.size > 1 && <p>Support differs by variant. See the table below.</p>}</div>
          {v.price && <p className="veh__price">Hybrid battery from <b>{price(v.price)}</b></p>}
          <div className="row"><Link className="btn btn--main" href={quoteUrl(v)}>{isSupported ? "Request a quotation" : "Ask about this car"}</Link>
            <WaBtn text={`Hello Niaz Hybrid Battery, I would like ${isSupported ? "a battery quote for" : "to ask about"} my ${v.title}. Year: `}>WhatsApp inquiry</WaBtn></div>
        </div>
        <figure className="veh__img"><PhotoMorph id={v.id}><div className="car__stage"><VehiclePhoto v={v} eager /></div></PhotoMorph>
          {credit && <figcaption>Photo: <a href={credit.source} target="_blank" rel="noopener">{credit.author}</a>, {credit.license}, background removed</figcaption>}</figure>
      </div></section>
      <section className="sec sec--tight" aria-labelledby="var-h"><div className="wrap">
        <h2 id="var-h">Variants and battery details</h2>
        <div className="tbl" tabIndex={0} role="region" aria-labelledby="var-h"><table>
          <thead><tr>{["Variant", "Type", "Years", "Battery", "Chemistry", "Voltage", ...(plug ? ["Electric range"] : []), "Engine", "Our support"].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{v.variants.map((r, i) => (
            <tr key={i}>
              <th scope="row">{r.name}{r.source && <> <a className="src" href={r.source} target="_blank" rel="noopener nofollow">Source</a></>}</th>
              <td>{POWERTRAINS[r.powertrain].label}</td><td><Val x={r.years} /></td><td><Val x={r.battery_kwh} unit=" kWh" /></td><td><Val x={r.battery_chemistry} /></td><td><Val x={r.battery_voltage} unit=" V" /></td>
              {plug && <td>{isPlugIn(r.powertrain) ? <Val x={r.range_km} unit={` km${r.range_cycle ? ` ${r.range_cycle}` : ""}`} /> : "Not applicable"}</td>}
              <td>{r.powertrain === "BEV" ? "None" : <Val x={r.engine_cc} unit=" cc" />}</td><td><CompatTag level={variantCompat(v.compat, r)} /></td>
            </tr>
          ))}</tbody></table></div>
        <p className="note">Battery size can differ by market and year. We confirm the exact pack from your chassis number before quoting.</p>
      </div></section>
      <section className="sec sec--alt"><div className="wrap split">
        <div><h2>In Pakistan</h2><p className="avail">{AVAILABILITY[v.availability]}</p>{v.note && <p>{v.note}</p>}
          <p className="note">{checked && `Checked ${checked}. `}{v.source && <a href={v.source} target="_blank" rel="noopener nofollow">See the source</a>}</p></div>
        <div><h2>{services.length ? "Services for this car" : "What you can do next"}</h2>
          {services.length ? <ServiceLinks items={services} /> : <><p>For battery faults, start with the authorised dealer and your vehicle warranty. If you are unsure what a warning means, message us and we will point you in the right direction.</p><p><More href="/battery-guide/">Understand your battery type</More></p></>}</div>
      </div></section>
      {more.length > 0 && <section className="sec" aria-labelledby="mo-h"><div className="wrap"><div className="sec__head sec__head--row"><h2 id="mo-h">More from {v.brand}</h2><More href={`/vehicles/${v.brandSlug}/`}>All {v.brand} models</More></div><Rail label="More models" items={more.map(card)} /></div></section>}
    </>
  );
}
