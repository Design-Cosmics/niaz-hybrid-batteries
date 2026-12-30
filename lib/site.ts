import site from "@/data/site.json";
import servicesJson from "@/data/services.json";
import faqsJson from "@/data/faqs.json";

export const SITE = site;
export const SITE_URL = "https://niazhybridbattery.com";

export interface Service {
  slug: string; url?: string; icon: string; image: string; title: string; short: string;
  seo_title: string; seo_desc: string; lead: string; when: string[]; steps: string[][]; included: string[];
}
export interface Faq { g: string; q: string; a: string; home?: boolean }

export const SERVICES = servicesJson as Service[];
export const FAQS = faqsJson as Faq[];
export const serviceUrl = (s: Service) => s.url ?? `/services/${s.slug}/`;
export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const TEL = `tel:${site.phone_e164}`;
export { wa } from "./wa";

export const NAV: [string, string][] = [
  ["Home", "/"],
  ["About Us", "/why-us/"],
  ["Services", "/services/"],
  ["Vehicles", "/vehicles/"],
  ["Battery Solutions", "/oem-grade-batteries/"],
  ["Locations", "/location/"],
  ["Contact", "/contact-us/"],
];
