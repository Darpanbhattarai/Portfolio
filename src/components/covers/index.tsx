import type { Project } from "@/content/projects";

/**
 * Drawn covers, one per project, each showing the project's own subject.
 * They are illustrations, and case studies label them that way.
 */
export function Cover({ kind }: { kind: Project["cover"] }) {
  const Art = art[kind];
  return <Art />;
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" className="size-full overflow-visible" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

const label = { fontSize: 20, fontFamily: "var(--font-inter)", fill: "#f5f5f5" } as const;

function WorkflowCover() {
  const node = (x: number, y: number, text: string, width = 152) => (
    <g key={text}>
      <rect x={x} y={y - 24} width={width} height={48} rx={10} fill="#1c1a19" stroke="#f5f5f5" strokeOpacity={0.22} />
      <text x={x + width / 2} y={y + 7} textAnchor="middle" {...label}>{text}</text>
    </g>
  );
  return (
    <Frame>
      <g stroke="#8f8a86" strokeWidth={1.5}>
        <path className="draw" pathLength={1} d="M172 200H202" />
        <path className="draw" pathLength={1} d="M362 200C392 200 372 110 402 110" />
        <path className="draw" pathLength={1} d="M362 200C392 200 372 290 402 290" />
      </g>
      <path className="draw" pathLength={1} d="M478 134V266" stroke="#3b82f6" strokeWidth={2} />
      {node(20, 200, "New enquiry")}
      {node(202, 200, "Sort by need", 160)}
      {node(402, 110, "Draft a reply")}
      <rect x={402} y={266} width={208} height={48} rx={10} fill="#3b82f6" />
      <text x={506} y={297} textAnchor="middle" {...label} fill="#0a0a0a" fontWeight={500}>A person approves</text>
    </Frame>
  );
}

function ParcelsCover() {
  const lots: [number, number, number, number][] = [
    [30, 30, 92, 130], [130, 30, 74, 130], [212, 30, 108, 130], [328, 30, 74, 130], [410, 30, 92, 130], [510, 30, 100, 130],
    [30, 240, 74, 130], [112, 240, 108, 130], [228, 240, 74, 130], [310, 240, 92, 130], [410, 240, 108, 130], [526, 240, 84, 130],
  ];
  return (
    <Frame>
      <path d="M-620 200H1260" stroke="#f5f5f5" strokeOpacity={0.3} strokeWidth={1.5} strokeDasharray="14 12" />
      {[-590, 590].flatMap((shift) => lots.map(([x, y, w, h]) => (
        <rect key={`${shift}${x}${y}`} x={x + shift} y={y} width={w} height={h} rx={3} fill="#1c1a19" stroke="#f5f5f5" strokeOpacity={0.16} strokeWidth={1.5} />
      )))}
      {lots.map(([x, y, w, h], i) => {
        const match = i === 2;
        const near = i === 7 || i === 9;
        const top = y < 200;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx={3} fill="#1c1a19" stroke={match ? "#3b82f6" : "#f5f5f5"} strokeOpacity={match ? 1 : near ? 0.55 : 0.16} strokeWidth={match ? 2 : 1.5} />
            <rect
              x={x + 14} y={top ? y + 44 : y + 24} width={w - 28} height={62} rx={2}
              fill={match ? "#3b82f6" : "#f5f5f5"} fillOpacity={match ? 1 : near ? 0.3 : 0.08}
              className="transition-[fill-opacity] duration-500 group-hover:[fill-opacity:var(--on)]"
              style={{ "--on": match ? 1 : near ? 0.6 : 0.05 } as React.CSSProperties}
            />
          </g>
        );
      })}
      <path className="draw" pathLength={1} d="M-620 186H266V136" stroke="#3b82f6" strokeWidth={2} />
    </Frame>
  );
}

function GrowthCover() {
  const bars = Array.from({ length: 18 }, (_, i) => ({ x: 68 + i * 29, start: 64, extra: Math.round(64 * (Math.pow(1.075, i) - 1)) }));
  return (
    <Frame>
      {bars.map((bar, i) => (
        <g key={bar.x}>
          <rect x={bar.x} y={340 - bar.start} width={18} height={bar.start} fill="#f5f5f5" fillOpacity={0.2} />
          <rect
            x={bar.x} y={340 - bar.start - bar.extra - 2} width={18} height={bar.extra}
            fill={i === bars.length - 1 ? "#3b82f6" : "#f5f5f5"}
            fillOpacity={i === bars.length - 1 ? 1 : 0.8}
          />
        </g>
      ))}
      <path d="M68 340.5H579" stroke="#f5f5f5" strokeOpacity={0.3} />
      <path className="draw" pathLength={1} stroke="#f5f5f5" strokeOpacity={0.5} strokeWidth={1.5}
        d={bars.map((bar, i) => `${i ? "L" : "M"}${bar.x + 9} ${(318 - bar.start - bar.extra * 1.0).toFixed(1)}`).join("")} />
    </Frame>
  );
}

function ConversationCover() {
  return (
    <Frame>
      <rect x={212} y={44} width={368} height={52} rx={14} fill="#f5f5f5" />
      <text x={236} y={77} {...label} fill="#0a0a0a">Can I move my booking to Friday?</text>
      <rect x={60} y={116} width={400} height={52} rx={14} fill="#1c1a19" stroke="#f5f5f5" strokeOpacity={0.16} />
      <text x={84} y={149} {...label}>Yes. Friday at 10 am or 2 pm is free.</text>
      <rect x={226} y={188} width={354} height={52} rx={14} fill="#f5f5f5" />
      <text x={250} y={221} {...label} fill="#0a0a0a">I also need to dispute a charge.</text>
      <path className="draw" pathLength={1} d="M60 276H580" stroke="#3b82f6" strokeWidth={2} />
      <text x={60} y={314} {...label}>Handed to a team member</text>
      <text x={60} y={344} {...label} fontSize={18} fill="#8f8a86">They can see the whole conversation</text>
    </Frame>
  );
}

/** A serrated leaflet, generated so its veins meet its edge. */
const leaf = (() => {
  const length = 440;
  const half = (t: number) => 118 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.85) * (1 - 0.12 * t);
  const bend = (t: number) => -34 * Math.sin(Math.PI * t);
  const edge = (side: 1 | -1) =>
    Array.from({ length: 181 }, (_, i) => {
      const t = i / 180;
      // Each tooth swells slowly and falls back quickly, pointing to the tip.
      const phase = (t * 9) % 1;
      const tooth = phase < 0.78 ? Math.sin((phase / 0.78) * (Math.PI / 2)) : 1 - (phase - 0.78) / 0.22;
      return [t * length, bend(t) + side * half(t) * (0.84 + 0.16 * tooth)];
    });
  const points = [...edge(1), ...edge(-1).reverse()];
  const outline = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("") + "Z";
  const veins = [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.83].flatMap((t) =>
    ([1, -1] as const).map((side) => {
      const end = Math.min(t + 0.13, 0.97);
      return `M${(t * length).toFixed(1)} ${bend(t).toFixed(1)}Q${((t + 0.07) * length).toFixed(1)} ${(bend(t) + side * half(t) * 0.3).toFixed(1)} ${(end * length).toFixed(1)} ${(bend(end) + side * half(end) * 0.8).toFixed(1)}`;
    }),
  );
  const spine = Array.from({ length: 23 }, (_, i) => `${i ? "L" : "M"}${((i / 22) * length).toFixed(1)} ${bend(i / 22).toFixed(1)}`).join("");
  return { outline, veins, spine };
})();

function LeafCover() {
  const spots = [[150, -78, 13], [178, -60, 7], [138, -50, 5], [196, -88, 5], [286, 20, 9], [306, 32, 5]];
  return (
    <Frame>
      <g transform="translate(108 240) rotate(-11)">
        <path d={leaf.outline} fill="#29382a" stroke="#8fae88" strokeWidth={1.5} strokeLinejoin="round" />
        <path d={`M-70 26Q-30 4 0 0${leaf.spine.slice(1).replace(/^[^L]*/, "")}`} stroke="#8fae88" strokeWidth={3} strokeLinecap="round" />
        {leaf.veins.map((d) => <path key={d} d={d} stroke="#8fae88" strokeOpacity={0.6} strokeWidth={1.25} />)}
        {spots.map(([x, y, r]) => (
          <g key={`${x}`}>
            <circle cx={x} cy={y} r={r * 1.7} fill="#b8a24c" fillOpacity={0.45} />
            <circle cx={x} cy={y} r={r} fill="#4a3420" />
            <circle cx={x} cy={y} r={r * 0.5} stroke="#8a6a45" />
          </g>
        ))}
      </g>
      <g className="transition-transform duration-700 ease-out group-hover:translate-x-[147px] group-hover:translate-y-[66px] motion-reduce:transform-none" stroke="#3b82f6" strokeWidth={2.5}>
        <path d="M200 116v-18h18M288 98h18v18M306 160v18h-18M218 178h-18v-18" />
      </g>
    </Frame>
  );
}

const art: Record<Project["cover"], () => React.ReactNode> = {
  workflow: WorkflowCover,
  parcels: ParcelsCover,
  growth: GrowthCover,
  conversation: ConversationCover,
  leaf: LeafCover,
};
