import site from "@/data/site.json";

export const wa = (text = "Hello Niaz Hybrid Battery, I need help with my hybrid car.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
