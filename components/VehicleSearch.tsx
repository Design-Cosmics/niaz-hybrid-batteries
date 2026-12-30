"use client";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Icon from "./Icon";
import { CompatTag } from "./VehicleCard";
import { POWERTRAINS, type FinderVehicle } from "@/lib/labels";
import { wa } from "@/lib/wa";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

interface Props { id: string; all: FinderVehicle[] | null; load: () => void; choose: (v: FinderVehicle) => void; label?: string }

/** Type-ahead search over the directory, usable by keyboard. `id` keeps several on one page apart. */
export default function VehicleSearch({ id, all, load, choose, label = "Search by brand, model or variant" }: Props) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  const index = useMemo(() => (all ?? []).map((v) => {
    const title = norm(v.title);
    return { v, title, text: [title, title.replace(/ /g, ""), ...v.variants.map((r) => norm(r.name)), ...v.types.map((t) => norm(`${t} ${POWERTRAINS[t].label}`))].join(" ") };
  }), [all]);

  const hits = useMemo(() => {
    const full = norm(q), words = full.split(" ").filter(Boolean);
    if (!words.length) return [];
    return index
      .filter((x) => words.every((w) => x.text.includes(w)))
      .map((x, i) => ({ v: x.v, score: (x.title.includes(full) ? 0 : 50) + (words.every((w) => ` ${x.title}`.includes(` ${w}`)) ? 0 : 100) + i / 10 }))
      .sort((a, b) => a.score - b.score).slice(0, 8).map((x) => x.v);
  }, [q, index]);

  useEffect(() => {
    const away = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("click", away);
    return () => document.removeEventListener("click", away);
  }, []);
  useEffect(() => { if (open) document.getElementById(`${id}-o${active}`)?.scrollIntoView({ block: "nearest" }); }, [active, open, id]);

  const show = open && !!norm(q) && !!all;
  const take = (v: FinderVehicle) => { setQ(""); setOpen(false); choose(v); };
  const key = (e: KeyboardEvent) => {
    if (e.key === "Escape") return setOpen(false);
    if (e.key === "Enter") { e.preventDefault(); if (show && hits[active]) take(hits[active]); return; }
    const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (d && hits.length) { e.preventDefault(); setOpen(true); setActive((active + d + hits.length) % hits.length); }
  };

  return (
    <div className="fx__search" role="search" aria-label={label} ref={box}>
      <label className="sr" htmlFor={`${id}-q`}>{label}</label>
      <Icon name="search" />
      <input
        id={`${id}-q`} type="search" placeholder="Try Aqua or Vezel RU3" autoComplete="off" role="combobox" aria-expanded={show} aria-controls={`${id}-list`} aria-autocomplete="list"
        aria-activedescendant={show && hits.length ? `${id}-o${active}` : undefined} value={q}
        onFocus={() => { load(); setOpen(true); }} onChange={(e) => { setQ(e.target.value); setActive(0); setOpen(true); }} onKeyDown={key}
      />
      <ul id={`${id}-list`} className="fx__list" role="listbox" aria-label="Matching vehicles" hidden={!show}>
        {hits.map((v, i) => (
          <li key={v.id} id={`${id}-o${i}`} role="option" aria-selected={i === active} onMouseDown={(e) => e.preventDefault()} onClick={() => take(v)}>
            {v.img ? <img src={v.img} alt="" width={76} height={48} /> : <span className="ph"><Icon name="car" /></span>}
            <span><b>{v.title}</b><small>{v.types.map((t) => POWERTRAINS[t].label).join(", ")}</small></span><CompatTag level={v.compat} />
          </li>
        ))}
        {show && !hits.length && <li className="none" role="option" aria-selected={false} aria-disabled="true">No match for “{q}”. <a href={wa(`Hello, I need a battery for my ${q}. Year: `)} target="_blank" rel="noopener">Ask us on WhatsApp</a></li>}
      </ul>
    </div>
  );
}
