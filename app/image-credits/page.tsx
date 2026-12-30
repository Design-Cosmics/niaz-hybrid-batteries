import PageHead from "@/components/PageHead";
import { meta } from "@/lib/seo";
import { CREDITS } from "@/lib/vehicles";

export const metadata = meta({ path: "/image-credits/", index: false, title: "Image Credits", description: "Sources and licences for vehicle photographs used in the Niaz Hybrid Battery directory." });

export default function Credits() {
  return (
    <>
      <PageHead title="Image credits" crumbs={[["Image Credits", "/image-credits/"]]} lead="Vehicle photos in the directory that were not taken by us, with their authors and licences. We removed the backgrounds, resized the photos and added a shadow. Each edited photo stays under the licence shown. Workshop photos are our own." />
      <section className="sec sec--tight"><div className="wrap"><div className="tbl" tabIndex={0} role="region" aria-label="Image credits"><table><thead><tr><th scope="col">Vehicle</th><th scope="col">Author</th><th scope="col">Licence</th></tr></thead><tbody>
        {CREDITS.map((c, i) => <tr key={i}><th scope="row"><a href={c.source} target="_blank" rel="noopener">{c.title}</a></th><td>{c.author}</td><td>{c.license_url ? <a href={c.license_url} target="_blank" rel="noopener">{c.license}</a> : c.license}</td></tr>)}
      </tbody></table></div></div></section>
    </>
  );
}
