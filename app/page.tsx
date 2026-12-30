import Link from "next/link";
import { preload } from "react-dom";
import BatteryExplorer from "@/components/BatteryExplorer";
import Contact from "@/components/Contact";
import Facts from "@/components/Facts";
import FaqList from "@/components/FaqList";
import FinderSection from "@/components/FinderSection";
import Gallery from "@/components/Gallery";
import HeroSearch from "@/components/HeroSearch";
import { More } from "@/components/Links";
import Locations from "@/components/Locations";
import { ServiceGrid } from "@/components/Services";
import TechCards from "@/components/TechCards";
import Testimonials from "@/components/Testimonials";
import { Rail } from "@/components/VehicleCard";
import Warranty from "@/components/Warranty";
import Why from "@/components/Why";
import { meta } from "@/lib/seo";
import { FAQS } from "@/lib/site";
import { byId, card } from "@/lib/vehicles";

export const metadata = meta({ path: "/", title: "Hybrid Battery Replacement in Pakistan", description: "Genuine imported hybrid batteries and ABS units for Toyota, Honda, Nissan, Lexus and Haval. Free fitting, up to 5 years warranty, Karachi workshop." });

const POPULAR = ["toyota-aqua", "toyota-prius", "honda-vezel", "toyota-corolla-axio", "honda-fit", "nissan-note", "toyota-corolla-cross", "honda-grace"];

export default function Home() {
  preload("/img/site/hero-m.webp", { as: "image", type: "image/webp", media: "(max-width: 859px)", fetchPriority: "high" });
  preload("/img/site/hero-2039.webp", { as: "image", type: "image/webp", media: "(min-width: 860px)", fetchPriority: "high" });
  return (
    <>
      <section className="hero">
        <div className="hero__clip"><div className="hero__img" data-hero="">
          <picture>
            <source media="(max-width: 859px)" srcSet="/img/site/hero-m.webp" width={900} height={771} />
            <img src="/img/site/hero-2039.webp" width={2039} height={771} alt="Dark grey Toyota Aqua with two hybrid battery packs on the floor beside it" fetchPriority="high" />
          </picture>
          <i className="lamp" aria-hidden="true" /><i className="lamp lamp--far" aria-hidden="true" />
        </div></div>
        <div className="wrap hero__in">
          <h1 className="caps"><span className="ln"><span>Powering</span></span> <span className="ln"><span>your hybrid.</span></span> <span className="ln hl"><span>Redefining</span></span> <span className="ln hl"><span>your drive.</span></span></h1>
          <p>Advanced Hybrid Battery Solutions, Professional Diagnostics &amp; Next-Generation Automotive Technology Across Pakistan.</p>
          <HeroSearch />
          <div className="row"><Link className="btn btn--main btn--lg" href="#services">Explore Our Services</Link><Link className="btn btn--line btn--lg" href="#finder">Find Your Vehicle</Link></div>
        </div>
        <div className="charge" aria-hidden="true"><i /></div>
      </section>
      <Facts />
      <FinderSection />
      <section className="sec" id="services" aria-labelledby="svc-h"><div className="wrap">
        <div className="sec__head"><h2 id="svc-h">Everything a hybrid battery needs, in one workshop</h2><p>From a first scan to a new pack. Fitting, code clearing and cleaning are included with every battery we install.</p></div>
        <ServiceGrid swipe />
      </div></section>
      <section className="sec sec--alt" aria-labelledby="pop-h"><div className="wrap">
        <div className="sec__head sec__head--row"><div><h2 id="pop-h">Batteries drivers ask us for most</h2><p>Starting prices. The final price depends on year, battery type and warranty.</p></div><More href="/batteries-prices/">See all prices</More></div>
        <Rail label="Popular vehicles" items={POPULAR.map(byId).filter((v) => !!v).map(card)} />
      </div></section>
      <section className="sec inside" aria-labelledby="in-h"><div className="wrap">
        <div className="sec__head"><h2 id="in-h">See what is inside your hybrid battery</h2><p>One warning light can come from any of these parts. That is why we test before we replace.</p></div>
        <BatteryExplorer pinned />
      </div></section>
      <Why />
      <Warranty />
      <section className="sec" aria-labelledby="work-h"><div className="wrap">
        <div className="sec__head sec__head--row"><div><h2 id="work-h">Real cars, real stock, our own workshop</h2><p>Photos taken at the Niaz Hybrid Battery Centre in DHA Karachi.</p></div><More href="/work-proof/">See all photos</More></div>
        <Gallery limit={7} />
      </div></section>
      <Testimonials />
      <section className="sec sec--alt" aria-labelledby="loc-h"><div className="wrap">
        <div className="sec__head"><h2 id="loc-h">Visit us in Karachi, or find a seller near you</h2></div>
        <Locations />
      </div></section>
      <section className="sec" aria-labelledby="tech-h"><div className="wrap">
        <div className="sec__head sec__head--row"><div><h2 id="tech-h">Four kinds of electrified car, four very different batteries</h2><p>Knowing which one you drive tells you who can work on it.</p></div><More href="/battery-guide/">Read the battery guide</More></div>
        <TechCards swipe />
      </div></section>
      <section className="sec sec--alt" aria-labelledby="faq-h"><div className="wrap faqwrap">
        <div className="faqwrap__head"><h2 id="faq-h">Questions we hear every day</h2><More href="/benefits/">All FAQs</More></div>
        <FaqList items={FAQS.filter((f) => f.home)} />
      </div></section>
      <Contact />
    </>
  );
}
