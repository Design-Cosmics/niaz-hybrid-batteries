import Icon from "./Icon";
import type { Faq } from "@/lib/site";

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq">{items.map((f) => (
      <details className="faq__item" key={f.q}><summary><h3>{f.q}</h3><Icon name="plus" /></summary><div className="faq__a"><p>{f.a}</p></div></details>
    ))}</div>
  );
}
