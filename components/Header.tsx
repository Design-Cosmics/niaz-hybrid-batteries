"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

interface Props { nav: [string, string][]; tel: string; phone: string; wa: string }

export default function Header({ nav, tel, phone, wa }: Props) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let queued = false;
    const update = () => {
      queued = false;
      const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      setStuck(y > 24);
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      document.body.classList.toggle("dock-on", y > innerHeight * 0.7);
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on, { passive: true });
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    document.querySelectorAll<HTMLElement>("#main, .foot").forEach((el) => { el.inert = open; });
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const wide = matchMedia("(min-width: 1121px)");
    const close = () => setOpen(false);
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);

  return (
    <header className={`nav${stuck ? " is-stuck" : ""}${open ? " is-open" : ""}`}>
      <div className="wrap nav__in">
        <Link className="nav__logo" href="/" aria-label="Niaz Hybrid Battery, home">
          <img src="/img/brand/logo.webp" width={364} height={176} alt="Niaz Hybrid Battery Centre" />
        </Link>
        {/* Closing on click also covers links to the page you are already on. */}
        <nav className="nav__menu" id="menu" aria-label="Main" onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
          <ul className="nav__list">
            {nav.map(([label, href]) => (
              <li key={href}><Link href={href} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined}>{label}</Link></li>
            ))}
          </ul>
          <div className="nav__extra">
            <Link className="btn btn--main" href="/contact-us/#quote">Get a Quote</Link>
            <a className="btn btn--line" href={tel}><Icon name="phone" />Call {phone}</a>
          </div>
        </nav>
        <div className="nav__cta">
          <a className="iconbtn" href={wa} target="_blank" rel="noopener" aria-label="WhatsApp us"><Icon name="whatsapp" /></a>
          <Link className="btn btn--main btn--sm nav__quote" href="/contact-us/#quote">Get a Quote</Link>
          <button ref={toggle} className="iconbtn nav__toggle" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Menu"} onClick={() => setOpen(!open)}>
            <Icon name="menu" className="i-menu" /><Icon name="close" className="i-close" />
          </button>
        </div>
      </div>
      <div className="nav__charge" aria-hidden="true"><i ref={bar} /></div>
    </header>
  );
}
