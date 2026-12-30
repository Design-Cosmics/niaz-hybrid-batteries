import sizes from "@/data/work-images.json";

type Size = { w: number; h: number; sw: number };

/** A photo from our own workshop, prepared at two widths in public/img/work. */
export default function WorkImg({ name, alt, sizes: s, eager, parallax }: { name: string; alt: string; sizes: string; eager?: boolean; parallax?: boolean }) {
  const d = (sizes as Record<string, Size>)[name];
  const base = `/img/work/${name}`;
  return (
    <img
      src={`${base}-640.webp`} srcSet={`${base}-640.webp ${d.sw}w, ${base}-1200.webp ${d.w}w`} sizes={s} alt={alt} width={d.w} height={d.h}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" data-parallax={parallax ? "" : undefined}
    />
  );
}
