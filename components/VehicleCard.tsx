import Link from "next/link";
import { ViewTransition } from "react";
import Icon from "./Icon";
import { AVAILABILITY, COMPAT, POWERTRAINS, price, type Compat, type VehicleCardData } from "@/lib/labels";

export function VehiclePhoto({ v, eager }: { v: Pick<VehicleCardData, "img" | "title">; eager?: boolean }) {
  return v.img
    ? <img src={v.img} alt={v.title} width={760} height={475} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
    : <span className="car__none"><Icon name="car" />Photo not available</span>;
}
/** Gives a photo an identity across pages, so opening a card grows its photo into the vehicle page. Use once per vehicle on a page. */
export function PhotoMorph({ id, children }: { id: string; children: React.ReactNode }) {
  return <ViewTransition name={`car-${id}`} share="car-morph" default="none">{children}</ViewTransition>;
}
export function CompatTag({ level }: { level: Compat }) {
  return <span className={`tag tag--${level}`}>{COMPAT[level].label}</span>;
}
export default function VehicleCard({ v, reveal }: { v: VehicleCardData; reveal?: boolean }) {
  return (
    <article className="car" data-reveal={reveal ? "" : undefined}>
      <div className="car__img"><PhotoMorph id={v.id}><div className="car__stage"><VehiclePhoto v={v} /></div></PhotoMorph><CompatTag level={v.compat} /></div>
      <div className="car__body">
        <h3><Link href={v.url} prefetch={false}><span>{v.brand}</span> {v.model}</Link></h3>
        <p className="car__types">{v.types.map((t) => POWERTRAINS[t].label).join(", ")}</p>
        <p className="car__avail">{AVAILABILITY[v.availability]}</p>
        <p className="car__price">{v.price ? <>Battery from <b>{price(v.price)}</b></> : v.compat === "supported" ? "Ask for battery price" : null}</p>
      </div>
    </article>
  );
}
export function Rail({ items, label }: { items: VehicleCardData[]; label: string }) {
  return <div className="rail" tabIndex={0} role="group" aria-label={label}>{items.map((v) => <VehicleCard key={v.id} v={v} reveal />)}</div>;
}
