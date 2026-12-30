import Icon from "./Icon";
import { WaBtn } from "./Links";
import WorkImg from "./WorkImg";
import { SITE, TEL, wa } from "@/lib/site";

export default function Locations() {
  const [karachi, ...sellers] = SITE.locations;
  return (
    <div className="loc">
      <article className="loc__main" data-reveal="">
        <div className="loc__pic"><WorkImg name="workshop-front-harrier-aqua" alt="Front of the Niaz Hybrid Battery Centre workshop on 14th Commercial Street, DHA Karachi" sizes="(min-width:900px) 40vw, 100vw" /></div>
        <div className="loc__body">
          <h3>Karachi workshop</h3>
          <ul className="meta">
            <li><Icon name="pin" />{karachi.address}</li>
            <li><Icon name="clock" />{SITE.hours}</li>
            <li><Icon name="phone" /><a href={TEL}>{SITE.phone}</a></li>
          </ul>
          <div className="row">
            <a className="btn btn--main" href={karachi.map} target="_blank" rel="noopener">Get directions<Icon name="out" /></a>
            <WaBtn icon={false} text="Hello, I would like to visit the Karachi workshop. My car is: ">WhatsApp</WaBtn>
          </div>
        </div>
      </article>
      <ul className="loc__net">{sellers.map((l) => (
        <li key={l.slug} data-reveal=""><h3>{l.city}</h3><p>Distributor or seller. We will share the nearest contact.</p>
          <a className="more" href={wa(`Hello, please share the seller contact in ${l.city}. My car is: `)} target="_blank" rel="noopener">Get the {l.city} contact<Icon name="arrow" /></a></li>
      ))}</ul>
    </div>
  );
}
