import Icon from "./Icon";
import WorkImg from "./WorkImg";

const WHY = [
  ["box", "Genuine imported batteries", "Packs come directly from Japan and Dubai. No aftermarket, repaired or locally used batteries."],
  ["tool", "Professional installation", "Fitted at the workshop or at your doorstep, with the fan, battery and terminals cleaned."],
  ["shield", "Warranty you can hold", "Up to 5 years on eligible batteries, recorded on an official warranty card."],
  ["scan", "Tested before replaced", "We scan and measure first, because not every warning light is a dead battery."],
  ["brake", "Hybrid and ABS together", "Technicians who work on hybrid batteries and electronic brakes every day."],
  ["wallet", "No advance payment", "We finish the work, you see the final scan, and then you pay."],
];
export default function Why() {
  return (
    <section className="sec why" aria-labelledby="why-h"><div className="wrap why__grid">
      <div className="why__pic" data-reveal=""><WorkImg name="workshop-front-lexus-crown" alt="Lexus RX and Toyota Crown outside the Niaz Hybrid Battery Centre workshop in Karachi" sizes="(min-width:900px) 45vw, 100vw" parallax /></div>
      <div>
        <h2 id="why-h">Why choose Niaz Hybrid Battery?</h2>
        <ul className="why__list">{WHY.map(([icon, t, d]) => <li key={t} data-reveal=""><Icon name={icon} /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ul>
      </div>
    </div></section>
  );
}
