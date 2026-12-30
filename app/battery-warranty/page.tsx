import Cta from "@/components/Cta";
import FaqList from "@/components/FaqList";
import PageHead from "@/components/PageHead";
import { Steps, Ticks } from "@/components/Services";
import { meta } from "@/lib/seo";
import { FAQS, SITE } from "@/lib/site";

export const metadata = meta({ path: "/battery-warranty/", title: `Hybrid Battery Warranty up to ${SITE.warranty_years} Years`, description: "How our hybrid battery warranty works, what to confirm before installation and what the official warranty card records." });

export default function WarrantyPage() {
  return (
    <>
      <PageHead title="Hybrid battery warranty" crumbs={[["Battery Warranty", "/battery-warranty/"]]} lead={`Up to ${SITE.warranty_years} years of official warranty on eligible batteries. The period depends on the battery you choose, and we confirm it before installation.`} />
      <section className="sec sec--tight"><div className="wrap split"><div><h2>How it works</h2></div><Steps items={[
        ["Choose the battery", `Each battery option has its own warranty period, up to ${SITE.warranty_years} years. We quote the price and the period together.`],
        ["Confirm the terms", "Ask what is covered, for how long, and what you need to do if a warning light returns. Get this clear before fitting."],
        ["Get your card", "After installation and the final scan you receive an official warranty card. Keep it with the car papers."],
        ["Call us first", "If anything looks wrong, contact us before another workshop opens the battery, so we can scan it as it is."],
      ]} /></div></section>
      <section className="sec sec--alt"><div className="wrap split"><div><h2>Ask these before you buy from anyone</h2></div><Ticks items={["Is this battery new, original or rebuilt?", "Where was it imported from, and can I see the documents?", "How long is the warranty for my exact car?", "Does the warranty cover labour as well as the battery?", "Who do I call in my city if it fails?"]} /></div></section>
      <section className="sec"><div className="wrap faqwrap"><div className="faqwrap__head"><h2>Warranty and battery questions</h2></div><FaqList items={FAQS.filter((f) => f.g === "Warranty" || f.g === "Replacement")} /></div></section>
      <Cta title="What warranty can my car get?" text="Send the model and year. We will reply with battery options and the warranty for each." />
    </>
  );
}
