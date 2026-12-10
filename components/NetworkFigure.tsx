import Link from "next/link";

// Allan at the centre, the seven sections around him.
const C = { x: 270, y: 232 };
const R = 150;
const SECTIONS = [
  { name: "Tech", sub: "code & research", color: "var(--accent)", href: "/tech" },
  { name: "Health", sub: "gym & food", color: "var(--green)", href: "/health" },
  { name: "Music", sub: "guitar", color: "var(--plum)", href: "/music" },
  { name: "Lens", sub: "photo & video", color: "var(--lens)", href: "/lens" },
  { name: "Books", sub: "reads & reviews", color: "var(--books)", href: "/books" },
  { name: "Lifestyle", sub: "how I live", color: "var(--ochre)", href: "/lifestyle" },
  { name: "Signals", sub: "emerging issues", color: "var(--teal)", href: "/signals" },
] as const;

export default function NetworkFigure() {
  const nodes = SECTIONS.map((s, i) => {
    const a = ((-90 + (360 / SECTIONS.length) * i) * Math.PI) / 180;
    return { ...s, x: Math.round(C.x + R * Math.cos(a)), y: Math.round(C.y + R * Math.sin(a)) };
  });
  return (
    <figure>
      <svg viewBox="0 0 540 450" role="img" aria-label="Allan at the centre of seven sections: Tech, Health, Music, Lens, Books, Lifestyle and Signals" style={{ width: "100%", height: "auto", display: "block" }} fontFamily="var(--sans)">
        <polygon points={nodes.map((n) => `${n.x},${n.y}`).join(" ")} fill="none" stroke="var(--ink)" strokeDasharray="4 5" opacity="0.3" />
        {nodes.map((n) => <line key={n.name} x1={C.x} y1={C.y} x2={n.x} y2={n.y} stroke={n.color} strokeWidth="1.5" opacity="0.55" />)}
        <circle cx={C.x} cy={C.y} r="46" fill="none" stroke="var(--accent)" opacity="0.3" />
        <circle cx={C.x} cy={C.y} r="30" fill="var(--ink)" />
        <text x={C.x} y={C.y + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="var(--bg)">Allan</text>
        {nodes.map((n, i) => {
          const [lx, ly, anchor] = i === 0 ? [n.x + 36, n.y - 2, "start"] : Math.abs(n.x - C.x) < 70 && n.y > C.y ? [n.x, n.y + 48, "middle"] : n.x > C.x ? [n.x + 36, n.y - 2, "start"] : [n.x - 36, n.y - 2, "end"];
          return (
            <Link key={n.name} href={n.href} className="net-node" aria-label={`${n.name}: ${n.sub}`}>
              <circle cx={n.x} cy={n.y} r="27" fill="none" stroke={n.color} opacity="0.35" />
              <circle cx={n.x} cy={n.y} r="19" fill={n.color} />
              <text x={lx} y={ly} textAnchor={anchor as "start"} fontSize="16" fontWeight="600" fill={n.color}>{n.name}</text>
              <text x={lx} y={ly + 16} textAnchor={anchor as "start"} fontSize="11.5" fill="var(--muted2)">{n.sub}</text>
            </Link>
          );
        })}
      </svg>
      <figcaption className="caption">Fig. 1. Seven channels, one node. Tap a section to go there.</figcaption>
    </figure>
  );
}
