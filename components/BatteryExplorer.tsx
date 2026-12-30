"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import BatteryArt, { type PartId } from "./BatteryArt";
import Icon from "./Icon";

const PARTS: { id: PartId; name: string; text: string; link?: [label: string, url: string] }[] = [
  { id: "cover", name: "Cover", text: "A metal shell around the high-voltage parts. Do not open it yourself, even with the car switched off." },
  { id: "modules", name: "Battery modules", text: "A chain of modules stores the energy. When a few weaken, the whole pack feels weak, so each block is tested.", link: ["Module replacement", "/services/battery-cell-replacement/"] },
  { id: "links", name: "Connectors and sensors", text: "Metal links join the modules, and thin wires report voltage and temperature. Dirt or corrosion here can look like a dead battery.", link: ["Battery diagnostics", "/services/hybrid-battery-diagnostics/"] },
  { id: "fan", name: "Cooling fan", text: "It pulls cabin air through the pack. A dusty or blocked fan lets the battery run hot, which shortens its life.", link: ["Battery and fan cleaning", "/services/battery-cleaning/"] },
  { id: "ecu", name: "Control unit", text: "It watches every block and stores the fault codes behind your warning light.", link: ["Vehicle scanning", "/services/computerized-vehicle-scanning/"] },
  { id: "plug", name: "Safety plug", text: "The orange plug and cables carry high voltage. A technician removes the plug first to make the pack safe to work on." },
];
/** Share of the scroll spent opening the pack before the parts are explained one by one. */
const OPENING = 0.24;

/** `pinned` holds the drawing in place on wide screens while scrolling opens it. Otherwise it opens when seen. */
export default function BatteryExplorer({ pinned = false }: { pinned?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<PartId | null>(null);

  useEffect(() => {
    const el = root.current!;
    const mode = matchMedia("(min-width: 1000px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
    const open = (p: number) => el.style.setProperty("--p", String(p));
    let queued = false, stop = () => {};

    const start = () => {
      stop();
      const scrub = pinned && mode.matches;
      el.classList.toggle("is-pinned", scrub);
      if (!scrub) {
        const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { open(1); setActive((a) => a ?? "modules"); seen.disconnect(); } }, { threshold: 0.35 });
        open(0);
        seen.observe(el.querySelector("svg")!);
        stop = () => seen.disconnect();
        return;
      }
      const update = () => {
        queued = false;
        const box = el.getBoundingClientRect(), t = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
        const p = Math.min(1, t / OPENING);
        open(1 - (1 - p) ** 3);
        setActive(t < OPENING ? null : PARTS[Math.min(PARTS.length - 1, Math.floor(((t - OPENING) / (1 - OPENING)) * PARTS.length))].id);
      };
      const on = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
      update();
      addEventListener("scroll", on, { passive: true });
      addEventListener("resize", on, { passive: true });
      stop = () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
    };
    start();
    mode.addEventListener("change", start);
    return () => { stop(); mode.removeEventListener("change", start); };
  }, [pinned]);

  const choose = (i: number) => {
    const el = root.current!;
    if (!el.classList.contains("is-pinned")) return setActive(PARTS[i].id);
    const box = el.getBoundingClientRect(), t = OPENING + ((i + 0.5) / PARTS.length) * (1 - OPENING);
    scrollTo({ top: scrollY + box.top + t * (box.height - innerHeight), behavior: "smooth" });
  };

  return (
    <div className="bx" ref={root}>
      <div className="bx__view">
        <figure className="bx__art"><BatteryArt active={active} /><figcaption>Illustration of a typical pack. Layout differs by car.</figcaption></figure>
        <ul className="bx__list">{PARTS.map((p, i) => (
          <li key={p.id} className={p.id === active ? "is-on" : undefined}>
            <h3><button type="button" aria-expanded={p.id === active} aria-controls={`bx-${p.id}`} onClick={() => choose(i)}>{p.name}</button></h3>
            <div className="bx__more" id={`bx-${p.id}`}><div><p>{p.text}</p>{p.link && <Link className="more" href={p.link[1]}>{p.link[0]}<Icon name="arrow" /></Link>}</div></div>
          </li>
        ))}</ul>
      </div>
    </div>
  );
}
