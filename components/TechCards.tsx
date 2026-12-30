const TECH: [string, string, string, string, string, number][] = [
  ["HEV", "Hybrid", "Toyota Aqua, Honda Vezel", "Small battery, usually around 1 to 2 kWh", "Braking and the engine", 1],
  ["PHEV", "Plug-in hybrid", "Haval H6 PHEV, BYD Shark 6", "Medium battery, usually around 10 to 40 kWh", "A plug, braking and the engine", 3],
  ["REEV", "Range extended", "Deepal S05, Changan Nevo Hunter", "Medium battery, usually around 20 to 40 kWh or more", "A plug, braking and an engine that works as a generator", 4],
  ["BEV", "Fully electric", "BYD Atto 3, Deepal L07", "Large battery, often 30 to 100 kWh", "A plug and braking only", 10],
];
export default function TechCards({ swipe }: { swipe?: boolean }) {
  return (
    <ul className={`tech${swipe ? " swipe" : ""}`} tabIndex={swipe ? 0 : undefined}>{TECH.map(([code, name, examples, size, charge, cells]) => (
      <li key={code} id={code.toLowerCase()} data-reveal="">
        <div className="tech__cells" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < cells ? "on" : undefined} />)}</div>
        <h3>{code} <span>{name}</span></h3>
        <dl><dt>Battery</dt><dd>{size}</dd><dt>Charged by</dt><dd>{charge}</dd><dt>Examples</dt><dd>{examples}</dd></dl>
      </li>
    ))}</ul>
  );
}
