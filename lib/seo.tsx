import type { Metadata } from "next";
import { SITE, SITE_URL } from "./site";

export const BUSINESS_ID = `${SITE_URL}/#organization`;

export function meta(o: { title: string; description: string; path: string; index?: boolean; image?: string }): Metadata {
  const title = `${o.title} | Niaz Hybrid Battery`;
  const image = o.image ?? "/img/site/og.jpg";
  return {
    title, description: o.description, alternates: { canonical: o.path },
    robots: o.index === false ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", siteName: SITE.name, locale: "en_US", title, description: o.description, url: o.path, images: [image] },
    twitter: { card: "summary_large_image", title, description: o.description, images: [image] },
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}

const loc = SITE.locations[0];
export const businessSchema = {
  "@type": "AutoRepair", "@id": BUSINESS_ID, name: SITE.name, url: `${SITE_URL}/`, telephone: SITE.phone_e164, email: SITE.email,
  image: `${SITE_URL}/img/work/workshop-front-prius-aqua-1200.webp`, logo: `${SITE_URL}/img/brand/logo.png`, openingHours: SITE.hours_schema, hasMap: loc.map,
  address: { "@type": "PostalAddress", streetAddress: "Shop 1, Building 1-C, 14th Commercial Street, DHA Phase II Extension", addressLocality: "Karachi", postalCode: "75500", addressCountry: "PK" },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng }, sameAs: [SITE.facebook],
};
export const websiteSchema = { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE.name, publisher: { "@id": BUSINESS_ID } };
export const serviceSchema = (o: { name: string; description?: string; url: string; minPrice?: number | null }) => ({
  "@type": "Service", name: o.name, description: o.description, url: SITE_URL + o.url, provider: { "@id": BUSINESS_ID }, areaServed: { "@type": "Country", name: "Pakistan" },
  ...(o.minPrice ? { offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: o.minPrice, priceCurrency: "PKR" } } } : {}),
});
