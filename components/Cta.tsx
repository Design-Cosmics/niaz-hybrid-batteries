import Link from "next/link";
import { QUOTE, WaBtn } from "./Links";

export default function Cta({ title = "Not sure if it is the battery?", text = "Send us the car, the year and what the dashboard shows. We will tell you what to check first." }: { title?: string; text?: string }) {
  return (
    <section className="cta"><div className="wrap cta__in">
      <h2>{title}</h2><p>{text}</p>
      <div className="row"><Link className="btn btn--dark" href={QUOTE}>Request a quote</Link><WaBtn className="btn btn--darkline">WhatsApp us</WaBtn></div>
    </div></section>
  );
}
