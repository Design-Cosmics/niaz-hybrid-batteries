import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found | Niaz Hybrid Battery" };
export default function NotFound() {
  return (
    <div className="padtop"><section className="wrap generic lost">
      <h1>This page is not here</h1><p className="lead">The link may be old. These should get you where you were going.</p>
      <div className="row"><Link className="btn btn--main" href="/vehicles/">Find your vehicle</Link><Link className="btn btn--line" href="/services/">Services</Link><Link className="btn btn--line" href="/">Home</Link></div>
    </section></div>
  );
}
