import type { MetadataRoute } from "next";
import { SERVICES, serviceUrl, SITE_URL } from "@/lib/site";
import { VEHICLES } from "@/lib/vehicles";

const PAGES = ["/", "/why-us/", "/services/", "/vehicles/", "/oem-grade-batteries/", "/batteries-prices/", "/battery-warranty/", "/battery-guide/", "/abs-system/", "/work-proof/", "/location/", "/benefits/", "/contact-us/"];

/** Only pages we want indexed. Thin or international-only vehicles are left out and carry noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  const shown = VEHICLES.filter((v) => v.indexable);
  const urls = [...PAGES, ...SERVICES.map(serviceUrl), ...new Set(shown.map((v) => `/vehicles/${v.brandSlug}/`)), ...shown.map((v) => v.url)];
  return urls.map((u) => ({ url: SITE_URL + u }));
}
