import Cta from "@/components/Cta";
import FaqList from "@/components/FaqList";
import PageHead from "@/components/PageHead";
import { JsonLd, meta } from "@/lib/seo";
import { FAQS } from "@/lib/site";

export const metadata = meta({ path: "/benefits/", title: "Hybrid Battery FAQs", description: "Answers about hybrid battery replacement, price, warranty, installation at home, diagnostics, compatibility and booking in Pakistan." });

export default function Faqs() {
  const groups = [...new Set(FAQS.map((f) => f.g))];
  return (
    <>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHead title="Frequently asked questions" crumbs={[["FAQs", "/benefits/"]]} lead="Batteries, warranty, installation, diagnostics and booking." />
      {groups.map((g, i) => <section key={g} className={`sec sec--slim${i % 2 ? " sec--alt" : ""}`}><div className="wrap faqwrap"><div className="faqwrap__head"><h2>{g}</h2></div><FaqList items={FAQS.filter((f) => f.g === g)} /></div></section>)}
      <Cta title="Still have a question?" text="Ask us directly. We answer calls and WhatsApp every day." />
    </>
  );
}
