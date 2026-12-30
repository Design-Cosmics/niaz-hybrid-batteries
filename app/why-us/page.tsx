import Cta from "@/components/Cta";
import Gallery from "@/components/Gallery";
import { More } from "@/components/Links";
import PageHead from "@/components/PageHead";
import { Steps } from "@/components/Services";
import Why from "@/components/Why";
import { meta } from "@/lib/seo";

export const metadata = meta({ path: "/why-us/", title: "About Our Karachi Hybrid Workshop", description: "Why hybrid owners choose Niaz Hybrid Battery: direct imports from Japan and Dubai, testing before replacement, warranty card and no advance payment." });

export default function About() {
  return (
    <>
      <PageHead title="A Karachi workshop built around hybrid cars" crumbs={[["About Us", "/why-us/"]]} lead="We import hybrid batteries and ABS units, fit them ourselves, and explain what we find before you spend anything." img="workshop-counter" alt="Front counter of the Niaz Hybrid Battery Centre with battery packs on the shelves" />
      <section className="sec sec--tight"><div className="wrap split"><div><h2>What we do</h2></div><div className="prose"><p>Niaz Hybrid Battery Centre works on hybrid batteries, hybrid diagnostics and electronic ABS units for Toyota, Honda, Lexus, Nissan and other hybrid cars. Our batteries are imported directly from Japan and Dubai, and our ABS units from Japan, the UAE and Thailand.</p><p>You can drive to our workshop in DHA Phase II Extension, Karachi, or ask about doorstep installation. In Rawalpindi, Islamabad, Lahore and Faisalabad we work through distributors and sellers.</p><p>Our aim is simple: give hybrid owners a dependable battery, proper fitting and an honest answer.</p></div></div></section>
      <Why />
      <section className="sec sec--alt"><div className="wrap split"><div><h2>From first message to final scan</h2></div><Steps items={[
        ["Tell us the car", "Send the model, year and the symptoms by WhatsApp, phone or the quote form."],
        ["We test it", "Fault codes, block voltages and the cooling fan are checked at the workshop or on location."],
        ["You choose", "You get the readings, the options, the price and the warranty. No advance payment."],
        ["We fit and prove it", "Battery fitted, fan and terminals cleaned, codes cleared, final scan shown to you."],
      ]} /></div></section>
      <section className="sec"><div className="wrap"><div className="sec__head sec__head--row"><h2>Inside the workshop</h2><More href="/work-proof/">See all photos</More></div><Gallery limit={7} /></div></section>
      <Cta />
    </>
  );
}
