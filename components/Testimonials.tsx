import data from "@/data/testimonials.json";

interface Testimonial { quote: string; name: string; vehicle?: string; city?: string; source?: string }

/** Real customer reviews only. Nothing is shown while data/testimonials.json is empty. */
export default function Testimonials() {
  const items = data as Testimonial[];
  if (!items.length) return null;
  return (
    <section className="sec" aria-labelledby="tes-h"><div className="wrap"><div className="sec__head"><h2 id="tes-h">What our customers say</h2></div>
      <ul className="tes">{items.map((t) => (
        <li key={t.quote} data-reveal=""><blockquote><p>{t.quote}</p></blockquote><p className="tes__by"><b>{t.name}</b> {[t.vehicle, t.city].filter(Boolean).join(", ")}</p>
          {t.source && <a href={t.source} target="_blank" rel="noopener">Read the original</a>}</li>
      ))}</ul>
    </div></section>
  );
}
