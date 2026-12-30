import Contact from "@/components/Contact";
import Locations from "@/components/Locations";
import PageHead from "@/components/PageHead";
import WorkshopMap from "@/components/WorkshopMap";
import { meta } from "@/lib/seo";

export const metadata = meta({ path: "/location/", title: "Hybrid Battery Workshop in Karachi and City Network", description: "Visit our hybrid battery workshop in DHA Phase II Extension, Karachi, or find a seller in Rawalpindi, Islamabad, Lahore and Faisalabad." });

export default function LocationPage() {
  return (
    <>
      <PageHead title="Hybrid battery workshop in Karachi, sellers across Pakistan" crumbs={[["Locations", "/location/"]]} lead="Come to DHA Phase II Extension, or ask us for a distributor or seller in Rawalpindi, Islamabad, Lahore or Faisalabad." />
      <section className="sec sec--tight"><div className="wrap"><h2 className="sr">Locations</h2><Locations /><WorkshopMap /></div></section>
      <section className="sec"><div className="wrap split"><div><h2>Can you come to me?</h2></div><div className="prose"><p>Doorstep battery and ABS installation is available in eligible areas across Pakistan. Send us your car, year and location on WhatsApp. We will confirm availability, timing and any service charge before we set out.</p></div></div></section>
      <Contact />
    </>
  );
}
