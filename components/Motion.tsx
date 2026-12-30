"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll reveals, count-up figures, parallax and a short page fade. Skipped for people who prefer reduced motion. */
export default function Motion() {
  const path = usePathname();
  const last = useRef(path);

  // A short fade between pages. The first load is left alone so it paints at once.
  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    if (!calm()) document.getElementById("main")?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
  }, [path]);

  useEffect(() => {
    const main = document.getElementById("main")!;
    const still = calm();

    const reveal = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty("--d", `${Math.min(n++, 6) * 0.07}s`);
        el.classList.add("is-in");
        reveal.unobserve(el);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    const count = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        count.unobserve(e.target);
        const el = e.target as HTMLElement, end = Number(el.dataset.count), t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, Math.max(0, (t - t0) / 900));
          el.textContent = String(Math.round(end * (1 - (1 - p) ** 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        tick(t0);
      }
    }, { threshold: 0.6 });

    // Page content arrives in pieces after an in-app navigation, so pick elements up whenever they appear.
    const seen = new WeakSet<Element>();
    const scan = () => {
      for (const el of main.querySelectorAll("[data-reveal],[data-count],.sec__head")) {
        if (seen.has(el)) continue;
        seen.add(el);
        if (el.hasAttribute("data-count")) { if (!still) count.observe(el); }
        else if (still) el.classList.add("is-in");
        else reveal.observe(el);
      }
    };
    scan();
    const added = new MutationObserver(scan);
    added.observe(main, { childList: true, subtree: true });

    let queued = false;
    const move = () => {
      queued = false;
      const y = scrollY, h = innerHeight, hero = main.querySelector<HTMLElement>("[data-hero]");
      if (hero && y < h * 1.2) hero.style.transform = innerWidth > 859 ? `translate3d(0,${y * 0.16}px,0) scale(${1 + (y / h) * 0.05})` : "";
      for (const el of main.querySelectorAll<HTMLElement>("[data-parallax]")) {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom > 0 && r.top < h) el.style.transform = `translate3d(0,${((r.top + r.height / 2 - h / 2) * -0.035).toFixed(1)}px,0)`;
      }
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
    if (!still) addEventListener("scroll", on, { passive: true });
    return () => { added.disconnect(); reveal.disconnect(); count.disconnect(); removeEventListener("scroll", on); };
  }, []);

  return null;
}
