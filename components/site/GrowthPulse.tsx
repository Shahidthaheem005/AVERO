import { SiteIcon } from "@/components/site/SiteIcon";

interface PulseDot {
  x: number;
  y: number;
  r: number;
  opacity: number;
  accent: boolean;
  delayClass: number;
}

/**
 * Animated growth visualization drawn in the dashboard's chart language:
 * a dot-matrix pulse, blue highlight points, a carbon tooltip pill and
 * fine dashed grid lines. Purely illustrative.
 */
function buildDots(): PulseDot[] {
  const columns = 40;
  const rows = 22;
  const dots: PulseDot[] = [];
  const accentCols = new Map<number, number>([
    [8, 1],
    [9, 2],
    [10, 1],
    [21, 2],
    [22, 2],
    [23, 1],
    [30, 2],
    [31, 2],
    [32, 1],
    [37, 1]
  ]);

  for (let col = 0; col < columns; col += 1) {
    const progress = col / (columns - 1);
    const wave =
      Math.sin(progress * Math.PI * 2.6 - 0.7) * 0.11 +
      Math.sin(progress * Math.PI * 5.2 + 0.3) * 0.045;
    const envelope = 0.13 + Math.pow(progress, 1.18) * 0.62 + wave * (0.45 + progress * 0.55);
    const height = Math.max(2, Math.round(Math.min(0.88, envelope) * rows));
    const x = 28 + col * 15.1;

    for (let row = 0; row < height; row += 1) {
      const y = 246 - row * 8.8;
      const accentCount = accentCols.get(col) ?? 0;
      const accent = row >= height - accentCount;
      const opacity = accent ? 1 : 0.28 + Math.min(row / Math.max(height, 1), 0.62);
      dots.push({
        x: Number(x.toFixed(1)),
        y: Number(y.toFixed(1)),
        r: accent ? 2.7 : 1.85,
        opacity: Number((accent ? 1 : opacity).toFixed(2)),
        accent,
        delayClass: col % 3
      });
    }
  }
  return dots;
}

export function GrowthPulse() {
  const dots = buildDots();

  return (
    <div className="av-pulse-wrap">
      <span className="av-pulse__orbit" aria-hidden="true"></span>
      <div className="av-pulse">
        <div className="av-pulse__head">
          <div>
            <span className="av-eyebrow">Growth intelligence pulse</span>
            <p className="av-pulse__title">Signals, shaped into direction.</p>
          </div>
          <span className="av-badge av-badge--lime">
            <i className="av-badge__dot"></i>Illustrative
          </span>
        </div>

        <div className="av-pulse__legend">
          <span className="av-legend-dot"></span>
          <span>Illustrative growth signal</span>
          <span className="av-pulse__divider"></span>
          <span className="av-muted">Not live data</span>
        </div>

        <svg className="av-pulse__chart" viewBox="0 0 640 290" aria-hidden="true">
          <defs>
            <linearGradient id="pulseFade" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#7d8682" stopOpacity=".55" />
              <stop offset="1" stopColor="#4d5652" stopOpacity=".95" />
            </linearGradient>
          </defs>

          <path d="M18 247H624" stroke="#dfe4e1" strokeWidth="1" />
          {[194, 140, 86].map(y => (
            <path key={y} d={`M18 ${y}H624`} stroke="#e2e7e4" strokeWidth="1" strokeDasharray="2 6" />
          ))}

          <path d="M360.2 42V248" stroke="#a9afb0" strokeWidth="1" strokeDasharray="3 5" />

          {dots.map((dot, index) =>
            dot.accent ? (
              <circle
                key={index}
                className={`av-pulse__dot av-pulse__dot--accent av-pulse__dot--d${dot.delayClass}`}
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill="#386bff"
              />
            ) : (
              <circle
                key={index}
                className="av-pulse__dot"
                cx={dot.x}
                cy={dot.y}
                r={dot.r}
                fill="url(#pulseFade)"
                opacity={dot.opacity}
              />
            )
          )}

          <circle className="av-pulse__ping" cx="360.2" cy="247" r="4.5" fill="none" stroke="#9fd91e" strokeWidth="2" />
          <circle cx="360.2" cy="247" r="3.2" fill="#a3d92e" stroke="#ffffff" strokeWidth="1.5" />

          <g className="av-pulse__signal">
            <rect x="329" y="8" width="62" height="24" rx="12" fill="#171a19" />
            <text x="360" y="24" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600" fontFamily="Inter, Segoe UI, sans-serif">
              Signal
            </text>
          </g>

          {[
            ["Discover", 28, "start"],
            ["Analyze", 178, "middle"],
            ["Prioritize", 360, "middle"],
            ["Execute", 500, "middle"],
            ["Optimize", 616, "end"]
          ].map(([label, x, anchor]) => (
            <text
              key={label}
              x={x}
              y="274"
              textAnchor={anchor as "start" | "middle" | "end"}
              fill="#8a938f"
              fontSize="10.5"
              fontFamily="Inter, Segoe UI, sans-serif"
            >
              {label}
            </text>
          ))}
        </svg>

        <div className="av-pulse__foot">
          <span className="av-live-dot"></span>
          <span>Research · Strategy · Execution · Optimization</span>
        </div>

        <div className="av-pulse__chip av-pulse__chip--a" aria-hidden="true">
          <span className="av-pulse__chip-icon">
            <SiteIcon name="research" size={16} />
          </span>
          <span>
            <small>Research</small>
            <strong>Signal to brief</strong>
          </span>
        </div>
        <div className="av-pulse__chip av-pulse__chip--b" aria-hidden="true">
          <span className="av-pulse__chip-icon av-pulse__chip-icon--lime">
            <SiteIcon name="compass" size={16} />
          </span>
          <span>
            <small>Strategy</small>
            <strong>Brief to next step</strong>
          </span>
        </div>

        <p className="av-sr-only">
          Illustrative dot-matrix chart rising from left to right with highlighted signal points and a
          marker labelled “Signal”. This is a conceptual visualization, not live performance data.
        </p>
      </div>
    </div>
  );
}
