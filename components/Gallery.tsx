"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";
import WorkImg from "./WorkImg";
import photos from "@/data/gallery.json";

export default function Gallery({ limit }: { limit?: number }) {
  const items = limit ? photos.slice(0, limit) : photos;
  const box = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [at, setAt] = useState<number | null>(null);
  const go = (n: number) => setAt((i) => ((i ?? 0) + n + items.length) % items.length);
  const g = at === null ? null : items[at];
  return (
    <>
      <ul className="gal">
        {items.map((p, i) => (
          <li key={p.img} data-reveal="">
            <a href={`/img/work/${p.img}-1200.webp`} onClick={(e) => { e.preventDefault(); setAt(i); box.current?.showModal(); }}>
              <WorkImg name={p.img} alt={p.alt} sizes="(min-width:900px) 33vw, 50vw" /><span>{p.cap}</span>
            </a>
          </li>
        ))}
      </ul>
      <dialog
        ref={box} className="lb" aria-label="Photo viewer"
        onClick={(e) => { const t = e.target as Element; if (t === box.current || t.tagName === "IMG") box.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}
      >
        {g && <img src={`/img/work/${g.img}-1200.webp`} alt={g.alt} />}
        <div className="lb__bar">
          <button type="button" className="iconbtn lb__prev" aria-label="Previous photo" onClick={() => go(-1)}><Icon name="arrow" /></button>
          <p aria-live="polite">{g && `${g.cap} (${at! + 1} of ${items.length})`}</p>
          <button type="button" className="iconbtn lb__next" aria-label="Next photo" onClick={() => go(1)}><Icon name="arrow" /></button>
        </div>
        <button type="button" className="iconbtn lb__x" aria-label="Close" onClick={() => box.current?.close()}><Icon name="close" /></button>
      </dialog>
    </>
  );
}
