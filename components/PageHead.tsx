import type { ReactNode } from "react";
import Crumbs, { type Crumb } from "./Crumbs";
import WorkImg from "./WorkImg";

interface Props { title: string; lead?: string; crumbs: Crumb[]; img?: string; alt?: string; children?: ReactNode }

export default function PageHead({ title, lead, crumbs, img, alt = "", children }: Props) {
  return (
    <section className={`head${img ? " head--img" : ""}`}>
      <div className="wrap head__in">
        <div className="head__text">
          <Crumbs items={crumbs} />
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {children && <div className="row">{children}</div>}
        </div>
        {img && <div className="head__img"><WorkImg name={img} alt={alt} sizes="(min-width:900px) 44vw, 100vw" eager /></div>}
      </div>
    </section>
  );
}
