import { WaBtn } from "./Links";
import PageHead from "./PageHead";
import { SITE, TEL } from "@/lib/site";

export default function AbsHead(p: { title: string; lead: string; img: string; alt: string; name: string; url: string }) {
  return (
    <PageHead {...p} crumbs={[["Services", "/services/"], [p.name, p.url]]}>
      <WaBtn className="btn btn--main" text="Hello, I need an ABS price. Car model and year: ">Get an ABS price</WaBtn><a className="btn btn--line" href={TEL}>Call {SITE.phone}</a>
    </PageHead>
  );
}
export const ABS_CTA = { title: "ABS light on?", text: "Send us your model, year and a photo of the dashboard. We will tell you what to check first." };
