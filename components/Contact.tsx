import Icon from "./Icon";
import QuoteForm from "./QuoteForm";
import { SITE, TEL, wa } from "@/lib/site";
import { BRANDS } from "@/lib/vehicles";

export default function Contact({ h1 }: { h1?: boolean }) {
  const H = h1 ? "h1" : "h2";
  return (
    <section className="sec sec--alt contact" aria-labelledby="con-h"><div className="wrap contact__grid">
      <div>
        <H id="con-h">Tell us your car. We will tell you the battery and the price.</H>
        <p className="lead">Prefer to talk? Call or message us any day, {SITE.hours.split(",")[0]}.</p>
        <div className="contact__big">
          <a href={TEL}><Icon name="phone" /><span>Call</span><b>{SITE.phone}</b></a>
          <a href={wa()} target="_blank" rel="noopener"><Icon name="whatsapp" /><span>WhatsApp</span><b>{SITE.phone}</b></a>
          <a href={`mailto:${SITE.email}`}><Icon name="mail" /><span>Email</span><b>{SITE.email}</b></a>
        </div>
      </div>
      <QuoteForm brands={BRANDS.map((b) => b.name)} />
    </div></section>
  );
}
