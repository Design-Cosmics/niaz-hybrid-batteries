import Link from "next/link";
import { JsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export type Crumb = [name: string, url: string];

/** Visible breadcrumb plus its structured data. Pass everything after Home. */
export default function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [["Home", "/"], ...items];
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>{all.map(([name, url], i) => <li key={url}>{i === all.length - 1 ? <span aria-current="page">{name}</span> : <Link href={url}>{name}</Link>}</li>)}</ol>
      <JsonLd data={{ "@type": "BreadcrumbList", itemListElement: all.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + url })) }} />
    </nav>
  );
}
