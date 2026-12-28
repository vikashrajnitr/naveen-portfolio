// Illustrated sodium-ion cell: hard-carbon anode | separator | layered cathode,
// with Na+ ions shuttling across (pure SVG + CSS animation, no JS).
export function BatteryCell() {
  const ions = [
    { y: 92, delay: "0s" },
    { y: 132, delay: "1.1s" },
    { y: 172, delay: "2.2s" },
    { y: 112, delay: "3.3s" },
    { y: 152, delay: "0.6s" },
  ];

  return (
    <figure className="glass float relative w-full max-w-md rounded-2xl p-5 shadow-2xl shadow-black/30">
      <div className="mb-3 flex items-center justify-between text-xs font-medium text-cream/70">
        <span className="inline-flex items-center gap-2">
          <span className="pulse-glow size-2 rounded-full bg-amber" aria-hidden /> Sodium-ion cell · charging
        </span>
        <span className="font-mono text-amber/90">Na⁺</span>
      </div>
      <svg viewBox="0 0 360 230" className="w-full" role="img" aria-label="Diagram of a sodium-ion battery cell with ions moving between a hard carbon anode and a layered cathode">
        <defs>
          <linearGradient id="anode" x1="0" x2="1">
            <stop offset="0" stopColor="#134e4a" />
            <stop offset="1" stopColor="#115e59" />
          </linearGradient>
          <linearGradient id="cathode" x1="0" x2="1">
            <stop offset="0" stopColor="#78350f" />
            <stop offset="1" stopColor="#92400e" />
          </linearGradient>
          <radialGradient id="ionGlow">
            <stop offset="0" stopColor="#fcd34d" stopOpacity="1" />
            <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* casing */}
        <rect x="6" y="40" width="348" height="180" rx="16" fill="none" stroke="rgba(250,248,243,0.25)" strokeWidth="2" />
        {/* terminals */}
        <rect x="60" y="22" width="40" height="18" rx="4" fill="rgba(250,248,243,0.25)" />
        <rect x="260" y="22" width="40" height="18" rx="4" fill="rgba(250,248,243,0.25)" />
        <text x="80" y="16" textAnchor="middle" fontSize="13" fill="rgba(250,248,243,0.7)">−</text>
        <text x="280" y="16" textAnchor="middle" fontSize="13" fill="rgba(250,248,243,0.7)">+</text>

        {/* anode: disordered hard-carbon layers */}
        <rect x="18" y="52" width="120" height="156" rx="10" fill="url(#anode)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M${28 + (i % 2) * 6} ${70 + i * 20} q 18 -6 34 0 t 34 0 t ${26 - (i % 3) * 4} 0`}
            stroke="rgba(204,251,241,0.45)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        ))}

        {/* separator */}
        <line x1="180" y1="56" x2="180" y2="204" stroke="rgba(250,248,243,0.45)" strokeWidth="2" strokeDasharray="5 6" />

        {/* cathode: layered oxide lattice */}
        <rect x="222" y="52" width="120" height="156" rx="10" fill="url(#cathode)" />
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 5 }).map((_, c) => (
            <circle key={`${r}-${c}`} cx={238 + c * 22 + (r % 2) * 11} cy={72 + r * 24} r="3.2" fill="rgba(254,243,199,0.55)" />
          )),
        )}

        {/* ions moving cathode -> anode (charging) */}
        {ions.map((ion, i) => (
          <g key={i} className="ion" style={{ animationDelay: ion.delay, ["--travel" as string]: "-150px" }}>
            <circle cx="255" cy={ion.y} r="11" fill="url(#ionGlow)" />
            <circle cx="255" cy={ion.y} r="4.5" fill="#fde68a" />
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 grid grid-cols-3 text-center text-[11px] font-medium uppercase tracking-wider text-cream/60">
        <span>Hard carbon anode</span>
        <span>Separator</span>
        <span>Cathode</span>
      </figcaption>
    </figure>
  );
}
