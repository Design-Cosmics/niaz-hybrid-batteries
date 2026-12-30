"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";
import { VehiclePhoto } from "./VehicleCard";
import VehicleSearch from "./VehicleSearch";
import { loadVehicles } from "@/lib/client-vehicles";
import { AVAILABILITY, COMPAT, POWERTRAINS, isPlugIn, price, variantCompat, type FinderVehicle, type Powertrain, type Variant } from "@/lib/labels";
import { wa } from "@/lib/wa";

const TYPES: [Powertrain, string, string][] = [
  ["HEV", "battery", "Charges itself while you drive. No plug."],
  ["PHEV", "plug", "Plugs in for daily electric driving, with an engine for longer trips."],
  ["BEV", "cells", "Runs only on its battery. No engine."],
  ["REEV", "pulse", "Drives on electricity. A small engine tops up the battery."],
];
const STEPS = ["Type", "Brand", "Model", "Variant", "Result"];

interface Choice { type?: Powertrain; brand?: string; car?: FinderVehicle; variant?: Variant }
interface Props { counts: Partial<Record<Powertrain, number>>; services: Record<string, [title: string, url: string]> }

const variantsFor = (car: FinderVehicle, type?: Powertrain) => (type ? car.variants.filter((r) => r.powertrain === type) : car.variants);
/** Skip the variant step when there is nothing to choose. */
const withCar = (car: FinderVehicle, type?: Powertrain): Choice => {
  const list = variantsFor(car, type);
  return { type, brand: car.brand, car, variant: list.length === 1 ? list[0] : undefined };
};

export default function Finder({ counts, services }: Props) {
  const [all, setAll] = useState<FinderVehicle[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [c, setC] = useState<Choice>({});
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const load = () => loadVehicles().then((v) => { setAll(v); setFailed(false); }).catch(() => setFailed(true));
  const pick = (next: Choice) => { moved.current = true; load(); setC(next); };
  const step = c.variant ? 4 : c.car ? 3 : c.brand ? 2 : c.type ? 1 : 0;

  // Keep keyboard and screen-reader users at the new step, and bring it into view on small screens.
  useEffect(() => {
    if (!moved.current) return;
    const s = stage.current!;
    s.focus({ preventScroll: true });
    const top = s.getBoundingClientRect().top;
    if (top < 80 || top > innerHeight * 0.75) root.current!.scrollIntoView({ block: "start" });
  }, [step]);

  const back = [
    () => setC({}),
    () => setC({ type: c.type ?? c.car?.types[0] }),
    () => setC({ type: c.type ?? c.car?.types[0], brand: c.brand }),
    () => setC({ type: c.type, brand: c.brand, car: c.car }),
  ];
  const typeLabel = c.type ? POWERTRAINS[c.type].label : c.car ? "Any" : "";
  const values = [typeLabel, c.brand, c.car?.model, c.variant?.name];

  return (
    <div className="fx" ref={root}>
      <VehicleSearch id="fx" all={all} load={load} choose={(car) => pick(withCar(car, car.types.length === 1 ? car.types[0] : undefined))} />
      <ol className="fx__steps">
        {STEPS.map((s, i) => (
          <li key={s}><button type="button" disabled={i > step} className={i < step ? "is-done" : undefined} aria-current={i === step ? "step" : undefined} onClick={() => { if (i < step) { moved.current = true; back[i](); } }}>
            <i aria-hidden="true" /><span>{s}</span><em>{i < step ? values[i] : ""}</em></button></li>
        ))}
      </ol>
      <div className="fx__stage" ref={stage} tabIndex={-1} aria-live="polite">
        {step === 0 ? (
          <div className="fx__types">{TYPES.map(([t, icon, text]) => (
            <button type="button" key={t} className="fx__type" onClick={() => pick({ type: t })}><Icon name={icon} /><strong>{POWERTRAINS[t].label}</strong><span>{text}</span><small>{counts[t] ?? 0} models</small></button>
          ))}</div>
        ) : failed ? (
          <p>We could not load the vehicle list. <a href={wa("Hello, I need a battery for my car: ")}>Send us your car on WhatsApp</a> and we will check for you.</p>
        ) : !all ? <p>Loading vehicles…</p>
          : step === 1 ? <Brands all={all} type={c.type!} pick={(brand) => pick({ ...c, brand })} />
          : step === 2 ? <Models list={all.filter((v) => v.brand === c.brand && (!c.type || v.types.includes(c.type)))} pick={(car) => pick(withCar(car, c.type))} />
          : step === 3 ? (
            <div className="pick pick--var">{variantsFor(c.car!, c.type).map((r) => (
              <button type="button" key={r.name + r.powertrain} onClick={() => pick({ ...c, variant: r })}><span>{r.name}</span><small>{r.years ?? POWERTRAINS[r.powertrain].label}</small></button>
            ))}</div>
          ) : <Result v={c.car!} r={c.variant!} services={services} />}
      </div>
      <noscript><p className="note" style={{ padding: "0 24px 24px" }}>The finder needs JavaScript. You can still <a href="/vehicles/">browse every vehicle</a>.</p></noscript>
    </div>
  );
}

function Brands({ all, type, pick }: { all: FinderVehicle[]; type: Powertrain; pick: (b: string) => void }) {
  const n = new Map<string, number>();
  for (const v of all) if (v.types.includes(type)) n.set(v.brand, (n.get(v.brand) ?? 0) + 1);
  return <div className="pick">{[...n].sort(([a], [b]) => a.localeCompare(b)).map(([b, count]) => <button type="button" key={b} onClick={() => pick(b)}>{b} <small>{count}</small></button>)}</div>;
}

function Models({ list, pick }: { list: FinderVehicle[]; pick: (v: FinderVehicle) => void }) {
  return <div className="pick pick--cars">{list.map((v) => (
    <button type="button" key={v.id} onClick={() => pick(v)}><span className="car__img"><VehiclePhoto v={v} /></span><b>{v.model}</b><small>{AVAILABILITY[v.availability]}</small></button>
  ))}</div>;
}

function Result({ v, r, services }: { v: FinderVehicle; r: Variant; services: Props["services"] }) {
  const level = variantCompat(v.compat, r), info = COMPAT[level];
  const nv = <span className="nv">Not verified</span>;
  const specs: [string, ReactNode][] = [
    ["Type", POWERTRAINS[r.powertrain].label], ["Years", r.years ?? nv], ["Battery", r.battery_kwh ? `${r.battery_kwh} kWh` : nv],
    ["Chemistry", r.battery_chemistry ?? nv], ["Voltage", r.battery_voltage ? `${r.battery_voltage} V` : nv],
    isPlugIn(r.powertrain) ? ["Electric range", r.range_km ? `${r.range_km} km ${r.range_cycle ?? ""}`.trim() : nv] : ["Engine", r.engine_cc ? `${r.engine_cc} cc` : nv],
  ];
  const offered = level === "supported" || level === "confirm" ? v.services.filter((s) => services[s]) : [];
  return (
    <div className="res">
      <div className="car__img"><VehiclePhoto v={v} /></div>
      <div>
        <h3>{v.title}</h3><p className="res__sub">{r.name}. {AVAILABILITY[v.availability]}</p>
        <div className={`verdict verdict--${level}`}><h4>{info.title}</h4><p>{info.text}</p></div>
        <dl className="specs">{specs.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
        {level === "supported" && v.price && <p className="res__sub">Battery from <b style={{ color: "var(--accent)" }}>{price(v.price)}</b>, exact price on request</p>}
        {offered.length > 0 && <ul className="chips res__svc">{offered.map((s) => <li key={s}><Link href={services[s][1]}>{services[s][0]}</Link></li>)}</ul>}
        <div className="row">
          <Link className="btn btn--main" href={`/contact-us/?${new URLSearchParams({ brand: v.brand, model: `${v.model}, ${r.name}` })}#quote`}>{level === "supported" ? "Request a quotation" : "Ask about this car"}</Link>
          <a className="btn btn--line" href={wa(`Hello Niaz Hybrid Battery, I would like ${level === "supported" ? "a quote for" : "to ask about"} my ${v.title} (${r.name}). Year: `)} target="_blank" rel="noopener"><Icon name="whatsapp" />WhatsApp inquiry</a>
        </div>
        <Link className="more" href={v.url}>Full vehicle page<Icon name="arrow" /></Link>
      </div>
    </div>
  );
}
