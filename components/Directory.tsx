"use client";
import { useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import { WaBtn } from "./Links";
import VehicleCard from "./VehicleCard";
import { AVAILABILITY, COMPAT, POWERTRAINS, type VehicleCardData } from "@/lib/labels";

export type DirectoryItem = VehicleCardData & { search: string };
const PAGE = 24;
const NONE = { q: "", types: "", brand: "", avail: "", compat: "" };
type Filters = typeof NONE;

export default function Directory({ items, brands }: { items: DirectoryItem[]; brands: [string, string][] }) {
  const [f, setF] = useState<Filters>(NONE);
  const [limit, setLimit] = useState(PAGE);
  const search = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  const found = useMemo(() => {
    const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((v) =>
      (!f.types || v.types.includes(f.types as never)) && (!f.brand || v.brandSlug === f.brand) && (!f.avail || v.availability === f.avail) &&
      (!f.compat || v.compat === f.compat) && words.every((w) => v.search.includes(w)));
  }, [f, items]);

  const set = (k: keyof Filters, value: string) => { setF({ ...f, [k]: value }); setLimit(PAGE); };
  const select = (k: keyof Filters, label: string, any: string, options: [string, string][]) => (
    <div className="fld"><label htmlFor={`f-${k}`}>{label}</label><div className="sel">
      <select id={`f-${k}`} value={f[k]} onChange={(e) => set(k, e.target.value)}><option value="">{any}</option>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><Icon name="chevron" /></div></div>
  );
  const more = () => {
    const first = limit;
    setLimit(limit + PAGE);
    requestAnimationFrame(() => requestAnimationFrame(() => grid.current?.querySelectorAll<HTMLElement>("h3 a")[first]?.focus({ preventScroll: true })));
  };

  return (
    <>
      <form className="filters" onSubmit={(e) => e.preventDefault()}>
        <div className="fld"><label htmlFor="f-q">Search</label><input ref={search} id="f-q" type="search" placeholder="Model or variant" autoComplete="off" value={f.q} onChange={(e) => set("q", e.target.value)} /></div>
        {select("types", "Vehicle type", "All types", Object.entries(POWERTRAINS).map(([k, p]) => [k, p.label]))}
        {select("brand", "Manufacturer", "All brands", brands)}
        {select("avail", "Availability", "Any availability", Object.entries(AVAILABILITY))}
        {select("compat", "Battery support", "Any support level", Object.entries(COMPAT).map(([k, c]) => [k, c.label]))}
      </form>
      <p className="count" role="status">{found.length} {found.length === 1 ? "vehicle" : "vehicles"}</p>
      <div className="cars" ref={grid}>{found.slice(0, limit).map((v) => <VehicleCard key={v.id} v={v} />)}</div>
      {!found.length && (
        <div className="empty"><h3>No vehicle matches those filters</h3><p>Clear them to see everything, or send us your car on WhatsApp.</p><div className="row">
          <button className="btn btn--line" type="button" onClick={() => { setF(NONE); setLimit(PAGE); search.current?.focus(); }}>Clear filters</button>
          <WaBtn icon={false} className="btn btn--main" text="Hello, I could not find my car on your website. It is: ">Ask on WhatsApp</WaBtn></div></div>
      )}
      {found.length > limit && <div className="row row--center"><button className="btn btn--line" type="button" onClick={more}>Show more vehicles</button></div>}
    </>
  );
}
