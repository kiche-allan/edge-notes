import Link from "next/link";

// Allan at the centre, the five sections around him, a few satellites per section.
const C = { x: 270, y: 235 };
const R = 145;
const SECTIONS = [
  { name: "Tech", sub: "code & research", color: "var(--accent)", href: "/tech", sats: [["Lab", -24, "/lab"], ["Papers", 24, "/work"]], label: "right" },
  { name: "Health", sub: "gym & food", color: "var(--green)", href: "/health", sats: [["Gym log", -24, "/health"], ["Runs", 24, "/health"]], label: "right" },
  { name: "Music", sub: "guitar", color: "var(--plum)", href: "/music", sats: [["Practice", -28, "/music"]], label: "below" },
  { name: "Lifestyle", sub: "how I live", color: "var(--ochre)", href: "/lifestyle", sats: [["Nairobi", 28, "/lifestyle"]], label: "below" },
  { name: "Signals", sub: "emerging issues", color: "var(--teal)", href: "/signals", sats: [["AI", -24, "/signals"], ["Kenya", 24, "/signals"]], label: "left" },
] as const;

const pt = (deg: number, r: number) => ({ x: Math.round(C.x + r * Math.cos((deg * Math.PI) / 180)), y: Math.round(C.y + r * Math.sin((deg * Math.PI) / 180)) });

export default function NetworkFigure() {
  const nodes = SECTIONS.map((s, i) => ({ ...s, ...pt(-90 + 72 * i, R), deg: -90 + 72 * i }));
  return (
    <figure>
      <svg viewBox="0 0 540 440" role="img" aria-label="Allan at the centre of five sections: Tech, Health, Music, Lifestyle and Signals" style={{ width: "100%", height: "auto", display: "block" }} fontFamily="var(--sans)">
        <polygon points={nodes.map((n) => `${n.x},${n.y}`).join(" ")} fill="none" stroke="var(--ink)" strokeDasharray="4 5" opacity="0.3" />
        {nodes.map((n) => <line key={n.name} x1={C.x} y1={C.y} x2={n.x} y2={n.y} stroke={n.color} strokeWidth="1.5" opacity="0.55" />)}
        {nodes.flatMap((n) =>
          n.sats.map(([label, off, href]) => {
            const s = pt(n.deg + off, R + 64);
            return (
              <Link key={n.name + label} href={href}>
                <line x1={n.x} y1={n.y} x2={s.x} y2={s.y} stroke={n.color} strokeDasharray="3 4" opacity="0.6" />
                <circle cx={s.x} cy={s.y} r="5" fill="var(--bg)" stroke={n.color} strokeWidth="1.5" />
                <text x={s.x} y={s.y + (s.y >= C.y ? 19 : -10)} textAnchor="middle" fontSize="11" fill="var(--muted2)">{label}</text>
              </Link>
            );
          }),
        )}
        <circle cx={C.x} cy={C.y} r="46" fill="none" stroke="var(--accent)" opacity="0.3" />
        <circle cx={C.x} cy={C.y} r="30" fill="var(--ink)" />
        <text x={C.x} y={C.y + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--bg)">Allan</text>
        {nodes.map((n) => {
          const [lx, ly, anchor] = n.label === "right" ? [n.x + 34, n.y - 2, "start"] : n.label === "left" ? [n.x - 34, n.y - 2, "end"] : [n.x, n.y + 46, "middle"];
          return (
            <Link key={n.name} href={n.href} className="net-node" aria-label={`${n.name}: ${n.sub}`}>
              <circle cx={n.x} cy={n.y} r="25" fill="none" stroke={n.color} opacity="0.35" />
              <circle cx={n.x} cy={n.y} r="17" fill={n.color} />
              <text x={lx} y={ly} textAnchor={anchor as "start"} fontSize="15" fontWeight="600" fill={n.color}>{n.name}</text>
              <text x={lx} y={ly + 15} textAnchor={anchor as "start"} fontSize="11" fill="var(--muted2)">{n.sub}</text>
            </Link>
          );
        })}
      </svg>
      <figcaption className="caption">Fig. 1. Five channels, one node. Tap a section to go there.</figcaption>
    </figure>
  );
}
