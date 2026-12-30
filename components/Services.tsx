import Link from "next/link";
import Icon from "./Icon";
import WorkImg from "./WorkImg";
import { SERVICES, serviceUrl, type Service } from "@/lib/site";

function ServiceCard({ s, big }: { s: Service; big: boolean }) {
  return (
    <Link className={`svc${big ? " svc--big" : ""}`} href={serviceUrl(s)} data-reveal="">
      <span className="svc__img"><WorkImg name={s.image} alt="" sizes={big ? "(min-width:900px) 50vw, 100vw" : "(min-width:900px) 33vw, 100vw"} /></span>
      <span className="svc__body">
        <Icon name={s.icon} className="svc__icon" />
        <strong className="svc__title">{s.title}</strong>
        <span className="svc__text">{s.short}</span>
        <span className="more">Learn more<Icon name="arrow" /></span>
      </span>
    </Link>
  );
}
/** `swipe` turns the grid into a swipeable row on phones. */
export function ServiceGrid({ swipe }: { swipe?: boolean }) {
  return <div className={`svcs${swipe ? " swipe" : ""}`}>{SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} big={i < 2} />)}</div>;
}
export function ServiceLinks({ items }: { items: Service[] }) {
  return <ul className="links">{items.map((s) => <li key={s.slug}><Link href={serviceUrl(s)}><Icon name={s.icon} /><span>{s.title}</span><Icon name="arrow" /></Link></li>)}</ul>;
}
export function ServiceDetail({ s }: { s: Service }) {
  return (
    <section className="sec sec--tight" aria-label="Service details"><div className="wrap split">
      <div><h2>When to ask for it</h2><Ticks items={s.when} /><h3 className="mt">Included</h3><ul className="chips">{s.included.map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div><h2>How we do it</h2><Steps items={s.steps} /></div>
    </div></section>
  );
}
export function Steps({ items }: { items: string[][] }) {
  return <ol className="steps">{items.map(([t, d]) => <li key={t} data-reveal=""><h3>{t}</h3><p>{d}</p></li>)}</ol>;
}
export function Ticks({ items }: { items: string[] }) {
  return <ul className="ticks">{items.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul>;
}
export function Chips({ items }: { items: string[] }) {
  return <ul className="chips chips--lg">{items.map((x) => <li key={x}>{x}</li>)}</ul>;
}
