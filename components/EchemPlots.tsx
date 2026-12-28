// Illustrative (schematic) cyclic-voltammetry and charge–discharge curves.
// The lines "draw" themselves when the parent `.reveal` becomes visible (see .draw-path in globals.css).

function Axes({ x, y }: { x: string; y: string }) {
  return (
    <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" fill="none">
      <path d="M24 12 V164 H272" />
      <path d="M20 18 L24 12 L28 18 M266 160 L272 164 L266 168" />
      <g fill="currentColor" fillOpacity="0.6" stroke="none" fontSize="10" fontFamily="sans-serif">
        <text x="272" y="178" textAnchor="end">{x}</text>
        <text x="30" y="20">{y}</text>
      </g>
    </g>
  );
}

export function EchemPlots() {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <figure className="rounded-xl bg-surface-2/60 p-4 text-ink">
        <svg viewBox="0 0 280 184" role="img" aria-label="Schematic cyclic voltammogram" className="w-full">
          <Axes x="Potential (V)" y="Current" />
          <line x1="24" y1="104" x2="272" y2="104" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 4" />
          <path
            className="draw-path"
            pathLength={1}
            d="M36 104 C70 102 100 98 128 86 C146 78 154 40 170 42 C186 44 190 78 210 80 C232 82 250 76 262 68 C250 96 232 110 210 112 C190 114 180 148 164 146 C148 144 144 116 126 114 C96 112 60 108 36 104 Z"
            fill="none"
            stroke="#0f766e"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="170" cy="42" r="4" fill="#f59e0b" />
          <circle cx="164" cy="146" r="4" fill="#f59e0b" />
        </svg>
        <figcaption className="mt-2 text-xs text-muted">
          <span className="font-semibold text-fg/85">Cyclic voltammetry</span> · redox peaks reveal Na⁺ storage mechanisms
        </figcaption>
      </figure>
      <figure className="rounded-xl bg-surface-2/60 p-4 text-ink">
        <svg viewBox="0 0 280 184" role="img" aria-label="Schematic galvanostatic charge-discharge curves" className="w-full">
          <Axes x="Time" y="Voltage (V)" />
          <path
            className="draw-path"
            pathLength={1}
            d="M30 30 C46 95 56 132 72 140 L108 150 C113 140 118 138 128 132 C138 110 144 70 150 30 C166 95 176 132 192 140 L228 150 C233 140 238 138 248 132 C256 112 261 74 266 30"
            fill="none"
            stroke="#b45309"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <text x="86" y="164" fontSize="9" fill="currentColor" fillOpacity="0.55" fontFamily="sans-serif">
            low-voltage plateau
          </text>
        </svg>
        <figcaption className="mt-2 text-xs text-muted">
          <span className="font-semibold text-fg/85">Charge–discharge (GCD)</span> · capacity and cycling stability
        </figcaption>
      </figure>
    </div>
  );
}
