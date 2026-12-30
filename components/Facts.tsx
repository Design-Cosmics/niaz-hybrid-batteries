import { SITE } from "@/lib/site";

/** Verified figures only. Edit them in data/site.json. */
export default function Facts() {
  return (
    <section className="facts" aria-label="At a glance"><div className="wrap"><dl className="facts__grid">
      {SITE.facts.map((f) => (
        <div key={f.label} data-reveal=""><dt>{f.label}</dt><dd><small>{f.prefix ?? ""}</small><b data-count={f.count}>{f.value}</b><small>{f.suffix ?? ""}</small></dd></div>
      ))}
    </dl></div></section>
  );
}
