/**
 * Isometric drawing of a typical hybrid battery pack, built from boxes.
 * Each part is a <g data-part> that slides out by --x/--y as --p goes from 0 (closed) to 1 (open).
 */
import type { CSSProperties, ReactNode } from "react";

export type PartId = "cover" | "modules" | "links" | "fan" | "ecu" | "plug";
type P3 = [x: number, y: number, z: number];

const r = (n: number) => Math.round(n * 10) / 10;
const iso = ([x, y, z]: P3) => `${r((x - y) * 0.866)},${r((x + y) * 0.5 - z)}`;
const poly = (...p: P3[]) => p.map(iso).join(" ");
/** Lets flat shapes be drawn directly on a face. */
const plane = {
  top: ([x, y, z]: P3) => `matrix(.866 .5 -.866 .5 ${r((x - y) * 0.866)} ${r((x + y) * 0.5 - z)})`,
  front: ([x, y, z]: P3) => `matrix(.866 .5 0 1 ${r((x - y) * 0.866)} ${r((x + y) * 0.5 - z)})`,
  end: ([x, y, z]: P3) => `matrix(-.866 .5 0 1 ${r((x - y) * 0.866)} ${r((x + y) * 0.5 - z)})`,
};

function Box({ at: [x, y, z], size: [w, d, h], tone }: { at: P3; size: P3; tone: string }) {
  const X = x + w, Y = y + d, Z = z + h;
  return (
    <g className={`bx-${tone}`}>
      <polygon className="t" points={poly([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} />
      <polygon className="f" points={poly([x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z])} />
      <polygon className="e" points={poly([X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z])} />
    </g>
  );
}

function Part({ id, x, y, active, children }: { id?: PartId; x: number; y: number; active: PartId | null; children: ReactNode }) {
  return <g className={`bx__part${id && id === active ? " is-on" : ""}`} data-part={id} style={{ "--x": `${x}px`, "--y": `${y}px` } as CSSProperties}>{children}</g>;
}

const N = 14, STEP = 29, LEN = N * STEP;
const slots = Array.from({ length: N }, (_, i) => i);

export default function BatteryArt({ active }: { active: PartId | null }) {
  return (
    <svg className={`bx__svg${active ? " has-active" : ""}`} viewBox="-300 -330 860 770" role="img" aria-label="Illustration of a hybrid battery pack opened up: cover, modules, connectors, cooling fan, control unit and safety plug">
      <defs>
        <linearGradient id="bx-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a9b9cb" /><stop offset=".45" stopColor="#6d8098" /><stop offset="1" stopColor="#44566d" /></linearGradient>
        <linearGradient id="bx-steel-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#50647d" /><stop offset="1" stopColor="#2a3a4e" /></linearGradient>
        <linearGradient id="bx-cell" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4db7ff" /><stop offset="1" stopColor="#1272bd" /></linearGradient>
        <linearGradient id="bx-cell-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b66a3" /><stop offset="1" stopColor="#0b3459" /></linearGradient>
        <radialGradient id="bx-floor"><stop offset="0" stopColor="#1b73b8" stopOpacity=".42" /><stop offset="1" stopColor="#1b73b8" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="120" cy="270" rx="410" ry="165" fill="url(#bx-floor)" />

      {/* Cooling fan and duct */}
      <Part id="fan" x={-62} y={-36} active={active}>
        <Box at={[-44, 42, 24]} size={[44, 72, 34]} tone="dark" />
        <Box at={[-128, 28, 12]} size={[86, 100, 58]} tone="dark" />
        <g transform={plane.top([-85, 78, 70])}>
          <circle r="39" className="bx-hole" /><circle r="39" className="bx-ring" />
          <g className="bx__blades">{Array.from({ length: 9 }, (_, i) => <path key={i} d="M0-9C9-15 14-25 9-36 1-33-6-22-5-10Z" transform={`rotate(${i * 40})`} />)}</g>
          <circle r="11" className="bx-hub" />
        </g>
      </Part>

      {/* Base tray */}
      <Part x={0} y={58} active={active}>
        <Box at={[-12, -10, 0]} size={[LEN + 24, 172, 10]} tone="steel" />
        <Box at={[-12, -10, 10]} size={[LEN + 24, 8, 9]} tone="steel" />
        <Box at={[-12, 154, 10]} size={[LEN + 24, 8, 9]} tone="steel" />
        {[20, 200, 380].map((x) => <circle key={x} r="3.4" className="bx-bolt" transform={plane.front([x, 162, 9])} />)}
      </Part>

      {/* Modules: spread apart slightly as the pack opens */}
      <Part id="modules" x={0} y={0} active={active}>
        {slots.map((i) => {
          const k = (i - (N - 1) / 2) * 3.4, x = i * STEP + 2;
          return (
            <g key={i} className="bx__part" style={{ "--x": `${r(k * 0.866)}px`, "--y": `${r(k * 0.5)}px` } as CSSProperties}>
              <Box at={[x, 0, 12]} size={[23, 150, 72]} tone="cell" />
              <g transform={plane.end([x + 23, 150, 84])}>{[14, 28, 42, 56].map((y) => <path key={y} d={`M-138 ${y}H-12`} className="bx-rib" />)}</g>
              {[14, 128].map((y) => <Box key={y} at={[x + 7, y, 84]} size={[9, 9, 5]} tone="copper" />)}
            </g>
          );
        })}
      </Part>

      {/* Connector strips and sensor wires */}
      <Part id="links" x={0} y={-86} active={active}>
        {[6, 120].map((y, row) => (
          <g key={y}>
            <Box at={[0, y, 90]} size={[LEN - 4, 25, 5]} tone="strip" />
            {slots.filter((i) => i % 2 === row && i < N - 1).map((i) => <Box key={i} at={[i * STEP + 6, y + 6, 95]} size={[STEP + 15, 13, 3]} tone="copper" />)}
            <polyline className="bx-wire" points={poly([8, y + 29, 97], [LEN - 20, y + 29, 97], [LEN + 6, y + 10, 97])} />
            {[1, 5, 9, 12].map((i) => <Box key={i} at={[i * STEP + 4, y + 25, 93]} size={[9, 7, 7]} tone="light" />)}
          </g>
        ))}
      </Part>

      {/* Battery control unit */}
      <Part id="ecu" x={62} y={36} active={active}>
        <Box at={[LEN + 22, 8, 10]} size={[66, 104, 66]} tone="steel" />
        <g transform={plane.top([LEN + 22, 8, 76])}>{[18, 28, 38, 48].map((x) => <path key={x} d={`M${x} 14V62`} className="bx-vent" />)}<rect x="12" y="74" width="42" height="18" rx="2" className="bx-label" /></g>
        <g transform={plane.end([LEN + 88, 112, 76])}><rect x="-92" y="16" width="34" height="22" rx="2" className="bx-port" /><rect x="-48" y="16" width="34" height="22" rx="2" className="bx-port" /><circle cx="-20" cy="54" r="3" className="bx-led" /></g>
      </Part>

      {/* Orange high-voltage safety plug */}
      <Part id="plug" x={26} y={116} active={active}>
        <path className="bx-hv" d={`M${iso([LEN + 52, 132, 30])}C${iso([LEN + 40, 178, 8])} ${iso([LEN - 20, 214, 4])} ${iso([LEN - 74, 214, 6])}`} />
        <Box at={[LEN + 30, 114, 18]} size={[44, 20, 30]} tone="orange" />
        <Box at={[LEN + 40, 134, 24]} size={[24, 14, 18]} tone="orange" />
      </Part>

      {/* Cover */}
      <Part id="cover" x={0} y={-190} active={active}>
        <Box at={[-8, -6, 12]} size={[LEN + 16, 164, 92]} tone="steel" />
        <g transform={plane.top([-8, -6, 104])}>
          {slots.slice(0, 13).map((i) => <rect key={i} x={24 + i * 30} y="18" width="9" height="92" rx="4.5" className="bx-press" />)}
          <path d="M392 148 402 130 412 148Z" className="bx-warn" /><path d="M402 136V142M402 145V145.5" className="bx-warn-i" />
        </g>
        <g transform={plane.front([-8, 158, 104])}>{Array.from({ length: 24 }, (_, i) => <rect key={i} x={26 + i * 16} y="24" width="6" height="44" rx="3" className="bx-slot" />)}</g>
      </Part>
    </svg>
  );
}
