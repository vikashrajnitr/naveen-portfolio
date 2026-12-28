import type { Publication } from "@/lib/content";

// Small "graphical abstract" style thumbnails for each publication. Pure SVG, no images.

function Frame({ id, children, label }: { id: string; children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b3b37" />
          <stop offset="1" stopColor="#062824" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.8" cy="0.15" r="0.7">
          <stop offset="0" stopColor="#f59e0b" stopOpacity="0.35" />
          <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="160" height="120" fill={`url(#${id}-bg)`} />
      <rect width="160" height="120" fill={`url(#${id}-glow)`} />
      {children}
    </svg>
  );
}

function HardCarbon() {
  // Disordered, curved graphene-like sheets with Na⁺ stored between them.
  const sheets = [
    "M18 30 q14 -8 28 0 t28 0",
    "M70 22 q12 6 24 0 t24 2",
    "M26 52 q16 -10 32 -2 t30 4",
    "M96 46 q10 -6 22 0 t20 -4",
    "M14 78 q14 8 30 0 t28 -2",
    "M80 72 q14 -8 28 0 t30 4",
    "M34 100 q16 -6 30 2 t26 -2",
    "M100 96 q10 6 22 0 t22 0",
  ];
  const ions: [number, number][] = [[40, 40], [86, 34], [120, 58], [56, 66], [104, 84], [30, 90], [72, 88], [134, 104]];
  return (
    <Frame id="hc" label="Hard carbon layers storing sodium ions">
      {sheets.map((d) => (
        <path key={d} d={d} fill="none" stroke="#e7efe9" strokeOpacity="0.75" strokeWidth="2.2" strokeLinecap="round" />
      ))}
      {ions.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="6" fill="#f59e0b" fillOpacity="0.25" />
          <circle cx={x} cy={y} r="3" fill="#fbbf24" />
        </g>
      ))}
      <text x="148" y="16" textAnchor="end" fontSize="10" fontWeight="700" fill="#fbbf24" fontFamily="sans-serif">Na⁺</text>
    </Frame>
  );
}

function SolidState() {
  // Anode | solid electrolyte | cathode stack with ions crossing.
  return (
    <Frame id="ss" label="Solid-state battery: anode, solid electrolyte and cathode layers">
      <rect x="18" y="20" width="36" height="80" rx="4" fill="#94a3b8" fillOpacity="0.35" stroke="#cbd5e1" strokeOpacity="0.6" />
      <rect x="62" y="20" width="36" height="80" rx="4" fill="#f59e0b" fillOpacity="0.22" stroke="#fbbf24" strokeOpacity="0.7" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={68 + (i % 3) * 12} cy={30 + Math.floor(i / 3) * 20} r="3.2" fill="#fde68a" fillOpacity="0.55" />
      ))}
      <rect x="106" y="20" width="36" height="80" rx="4" fill="#14b8a6" fillOpacity="0.3" stroke="#5eead4" strokeOpacity="0.7" />
      {[44, 60, 76].map((y) => (
        <g key={y}>
          <line x1="40" y1={y} x2="120" y2={y} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 4" />
          <path d={`M116 ${y - 4} l6 4 l-6 4`} fill="none" stroke="#fbbf24" strokeWidth="1.5" />
        </g>
      ))}
      <g fontSize="8" fontFamily="sans-serif" fill="#e7efe9" fillOpacity="0.85" textAnchor="middle">
        <text x="36" y="112">Anode</text>
        <text x="80" y="112">SSE</text>
        <text x="124" y="112">Cathode</text>
      </g>
    </Frame>
  );
}

function Cathode() {
  // Layered oxide lattice: transition-metal/oxygen slabs with Li⁺ in between.
  const rows = [26, 58, 90];
  return (
    <Frame id="ca" label="Layered high-voltage cathode lattice with lithium ions">
      {rows.map((y) => (
        <g key={y}>
          <rect x="14" y={y - 7} width="132" height="14" rx="7" fill="#14b8a6" fillOpacity="0.18" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <circle cx={22 + i * 19.5} cy={y} r="5" fill="#5eead4" />
              {i < 6 && <circle cx={31.75 + i * 19.5} cy={y} r="2.6" fill="#e7efe9" fillOpacity="0.8" />}
            </g>
          ))}
        </g>
      ))}
      {[42, 74].map((y) =>
        Array.from({ length: 6 }, (_, i) => (
          <circle key={`${y}-${i}`} cx={31.75 + i * 19.5} cy={y} r="3.6" fill="#fbbf24" />
        )),
      )}
      <g transform="translate(124 100)">
        <rect x="-18" y="-9" width="40" height="16" rx="8" fill="#f59e0b" />
        <text x="2" y="2.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#062824" fontFamily="sans-serif">4.5 V</text>
      </g>
      <text x="16" y="113" fontSize="9" fontWeight="700" fill="#fbbf24" fontFamily="sans-serif">Li⁺</text>
    </Frame>
  );
}

export function PubArt({ art }: { art: Publication["art"] }) {
  if (art === "hard-carbon") return <HardCarbon />;
  if (art === "solid-state") return <SolidState />;
  return <Cathode />;
}
