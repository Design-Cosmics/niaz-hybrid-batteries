import Contact from "@/components/Contact";
import Crumbs from "@/components/Crumbs";
import Locations from "@/components/Locations";
import { meta } from "@/lib/seo";

export const metadata = meta({ path: "/contact-us/", title: "Get a Hybrid Battery Quote", description: "Send your vehicle details for a hybrid battery or ABS quote, or call and WhatsApp 0325-5545944. Open daily, 9:00 am to midnight." });

export default function ContactPage() {
  return (
    <>
      <div className="padtop"><div className="wrap"><Crumbs items={[["Contact Us", "/contact-us/"]]} /></div><Contact h1 /></div>
      <section className="sec" aria-labelledby="cl-h"><div className="wrap"><div className="sec__head"><h2 id="cl-h">Where to find us</h2></div><Locations /></div></section>
    </>
  );
}
