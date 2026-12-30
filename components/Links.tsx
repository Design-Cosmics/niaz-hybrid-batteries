import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";
import { wa } from "@/lib/wa";

export function More({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="more" href={href}>{children}<Icon name="arrow" /></Link>;
}
export function WaBtn({ text, children, className = "btn btn--line", icon = true }: { text?: string; children: ReactNode; className?: string; icon?: boolean }) {
  return <a className={className} href={wa(text)} target="_blank" rel="noopener">{icon && <Icon name="whatsapp" />}{children}</a>;
}
export const QUOTE = "/contact-us/#quote";
