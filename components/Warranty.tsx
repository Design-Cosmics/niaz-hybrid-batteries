import Link from "next/link";
import { WaBtn } from "./Links";
import { Ticks } from "./Services";
import { SITE } from "@/lib/site";

export default function Warranty() {
  return (
    <section className="sec warranty" aria-labelledby="war-h"><div className="wrap warranty__grid">
      <div className="warranty__text" data-reveal="">
        <h2 id="war-h" className="caps">Confidence that goes the extra mile.</h2>
        <p className="lead">Up to {SITE.warranty_years} years of official warranty on eligible hybrid batteries.</p>
        <Ticks items={["An official warranty card with your battery", "Period and terms confirmed for your car before we install", "One workshop to call if anything needs checking"]} />
        <div className="row"><WaBtn icon={false} className="btn btn--main" text="Hello, please tell me the warranty available for my car. Model and year: ">Ask about my warranty</WaBtn><Link className="btn btn--line" href="/battery-warranty/">How it works</Link></div>
      </div>
      <div className="warranty__pic" data-reveal="">
        <div className="years" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <img src="/img/site/prius-battery.webp" alt="Toyota Prius with its hybrid battery pack shown in front" width={1100} height={750} loading="lazy" decoding="async" data-parallax="" />
      </div>
    </div></section>
  );
}
