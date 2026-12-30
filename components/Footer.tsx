import Link from "next/link";
import Icon from "./Icon";
import NewsForm from "./NewsForm";
import { QUOTE } from "./Links";
import { SERVICES, serviceUrl, SITE, TEL, wa } from "@/lib/site";
import { BRANDS } from "@/lib/vehicles";

const TOP = ["toyota", "honda", "lexus", "nissan", "haval", "mg", "byd"];
const QUICK: [string, string][] = [
  ["Battery prices", "/batteries-prices/"], ["Battery warranty", "/battery-warranty/"], ["Battery guide", "/battery-guide/"],
  ["ABS diagnostics", "/abs-system/"], ["Our work", "/work-proof/"], ["FAQs", "/benefits/"], ["About us", "/why-us/"],
];

export default function Footer() {
  const [karachi, ...sellers] = SITE.locations;
  return (
    <>
      <footer className="foot">
        <div className="wrap foot__grid">
          <div className="foot__brand">
            <img src="/img/brand/logo.webp" width={364} height={176} alt="Niaz Hybrid Battery Centre" loading="lazy" />
            <p>Hybrid battery replacement, diagnostics and genuine ABS units from our workshop in DHA Karachi, with sellers in four more cities.</p>
            <NewsForm />
          </div>
          <nav aria-label="Services"><h2>Services</h2><ul>
            {SERVICES.map((s) => <li key={s.slug}><Link href={serviceUrl(s)}>{s.title}</Link></li>)}
          </ul></nav>
          <nav aria-label="Vehicle directory"><h2>Vehicle directory</h2><ul>
            {BRANDS.filter((b) => TOP.includes(b.slug)).sort((a, b) => TOP.indexOf(a.slug) - TOP.indexOf(b.slug)).map((b) => <li key={b.slug}><Link href={b.url}>{b.name}</Link></li>)}
            <li><Link href="/vehicles/">All {BRANDS.length} brands</Link></li>
          </ul></nav>
          <nav aria-label="Quick links"><h2>Quick links</h2><ul>
            {QUICK.map(([l, u]) => <li key={u}><Link href={u}>{l}</Link></li>)}
          </ul></nav>
          <div><h2>Workshop</h2>
            <address>{karachi.address}</address>
            <ul>
              <li><a href={TEL}>{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><Link href="/location/">Sellers in {sellers.map((l) => l.city).join(", ")}</Link></li>
            </ul>
            <div className="foot__social">
              <a className="iconbtn" href={SITE.facebook} target="_blank" rel="noopener" aria-label="Facebook"><Icon name="facebook" /></a>
              <a className="iconbtn" href={wa()} target="_blank" rel="noopener" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
            </div>
          </div>
        </div>
        <div className="wrap foot__base">
          <p>© {new Date().getFullYear()} Niaz Hybrid Battery. All rights reserved.</p>
          <p>Vehicle names and trademarks belong to their owners. <Link href="/image-credits/">Image credits</Link></p>
        </div>
      </footer>
      <a className="wa" href={wa()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon name="whatsapp" /><span>WhatsApp</span></a>
      <div className="dock">
        <a href={TEL}><Icon name="phone" />Call</a>
        <a href={wa()} target="_blank" rel="noopener"><Icon name="whatsapp" />WhatsApp</a>
        <Link className="dock__main" href={QUOTE}>Get a Quote</Link>
      </div>
    </>
  );
}
