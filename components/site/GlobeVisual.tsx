interface GlobeDot {
  cx: number;
  cy: number;
  r: number;
  o: number;
}

function buildGlobeDots(): GlobeDot[] {
  const dots: GlobeDot[] = [];
  const center = 160;
  const radius = 118;

  for (let lat = -60; lat <= 60; lat += 15) {
    const latRad = (lat * Math.PI) / 180;
    const cosLat = Math.cos(latRad);
    const count = Math.max(8, Math.round(26 * cosLat));
    const offset = ((lat + 60) / 15) % 2 === 0 ? 0 : 0.5;

    for (let i = 0; i < count; i += 1) {
      const lon = ((i + offset) / count) * Math.PI * 2;
      const x = cosLat * Math.sin(lon);
      const y = Math.sin(latRad);
      const z = cosLat * Math.cos(lon);
      if (z < 0.06) continue;
      dots.push({
        cx: Number((center + x * radius).toFixed(1)),
        cy: Number((center - y * radius).toFixed(1)),
        r: Number((1.05 + z * 1.5).toFixed(2)),
        o: Number((0.16 + z * 0.58).toFixed(2))
      });
    }
  }
  return dots;
}

export function GlobeVisual() {
  const dots = buildGlobeDots();

  return (
    <svg className="av-globe" viewBox="0 0 320 320" aria-hidden="true">
      <defs>
        <radialGradient id="globeGlow" cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".16" />
          <stop offset=".55" stopColor="#ffffff" stopOpacity=".03" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="160" cy="160" r="118" fill="url(#globeGlow)" stroke="rgba(255,255,255,.14)" strokeWidth="1" />

      <g className="av-globe__dots">
        {dots.map((dot, index) => (
          <circle key={index} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#eef2ef" opacity={dot.o} />
        ))}
      </g>

      <circle cx="160" cy="160" r="118" fill="none" stroke="rgba(163,217,46,.22)" strokeWidth="1" strokeDasharray="3 7" />

      <g className="av-globe__orbit">
        <ellipse cx="160" cy="160" rx="152" ry="48" fill="none" stroke="rgba(184,237,80,.55)" strokeWidth="1.3" transform="rotate(-22 160 160)" />
        <circle cx="296" cy="104" r="3.6" fill="#b8ed50" />
      </g>
      <g className="av-globe__orbit av-globe__orbit--slow">
        <ellipse cx="160" cy="160" rx="146" ry="40" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="1" transform="rotate(34 160 160)" />
      </g>

      <path d="M107 176 Q 168 84 221 190" fill="none" stroke="rgba(163,217,46,.6)" strokeWidth="1.2" strokeDasharray="2 6" />
      <path d="M107 176 Q 176 232 221 190" fill="none" stroke="rgba(157,180,255,.42)" strokeWidth="1.2" strokeDasharray="2 6" />

      <g>
        <circle cx="107" cy="176" r="9" fill="rgba(163,217,46,.16)" />
        <circle cx="107" cy="176" r="3.4" fill="#b8ed50" />
      </g>
      <g>
        <circle cx="221" cy="190" r="9" fill="rgba(157,180,255,.16)" />
        <circle cx="221" cy="190" r="3.4" fill="#9db4ff" />
      </g>
      <g>
        <circle cx="173" cy="106" r="8" fill="rgba(255,255,255,.1)" />
        <circle cx="173" cy="106" r="3" fill="#ffffff" />
      </g>
    </svg>
  );
}
