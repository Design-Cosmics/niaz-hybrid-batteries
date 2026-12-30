import Cta from "@/components/Cta";
import Gallery from "@/components/Gallery";
import PageHead from "@/components/PageHead";
import Testimonials from "@/components/Testimonials";
import { meta } from "@/lib/seo";

export const metadata = meta({ path: "/work-proof/", title: "Our Work: Real Workshop Photos", description: "Photos from the Niaz Hybrid Battery workshop in DHA Karachi: customer cars, battery stock, open packs and imported ABS units." });

export default function Work() {
  return (
    <>
      <PageHead title="Our work" crumbs={[["Our Work", "/work-proof/"]]} lead="Customer cars, battery stock and ABS units, photographed at our own workshop in DHA Karachi. Tap a photo to enlarge it." />
      <section className="sec sec--tight"><div className="wrap"><h2 className="sr">Workshop photos</h2><Gallery /></div></section>
      <Testimonials />
      <Cta />
    </>
  );
}
