import type { CSSProperties } from "react";
import type { MetricTuple, Tone } from "@/lib/types";

export const iconPaths: Record<string, string> = {
  overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="11" width="7" height="10" rx="1.5"/><rect x="3" y="13" width="7" height="8" rx="1.5"/>',
  research: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5M8.2 10.8h5.2M10.8 8.2v5.2"/>',
  viral: '<path d="M12 3.2 13.8 9l5.8 1.8-5.8 1.8-1.8 5.8-1.8-5.8-5.8-1.8L10.2 9 12 3.2Z"/><path d="m19 3 .6 2.4L22 6l-2.4.6L19 9l-.6-2.4L16 6l2.4-.6L19 3Z"/>',
  content: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10.5h8"/>',
  creative: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 3.2 2.5 3.2-3 4.6 4"/>',
  social: '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="m8.7 10.7 6.6-3.4M8.7 13.3l6.6 3.4"/>',
  campaigns: '<path d="m4 14 13-9v14L4 14Z"/><path d="M4 14v4a2 2 0 0 0 2 2h2l2-4M17 9h2a2 2 0 1 1 0 4h-2"/>',
  seo: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5M7.5 11l2 2 4-4"/>',
  growth: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/><path d="M16 6h4v4"/>',
  analytics: '<path d="M4 19V5M4 19h17"/><path d="m7 15 3-4 3 2 5-7"/><circle cx="7" cy="15" r="1"/><circle cx="10" cy="11" r="1"/><circle cx="13" cy="13" r="1"/><circle cx="18" cy="6" r="1"/>',
  leads: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20v-1.4a5.5 5.5 0 0 1 11 0V20M17 8h4M19 6v4"/>',
  presale: '<path d="m12 3 2.2 5.2L20 10l-5.8 1.8L12 17l-2.2-5.2L4 10l5.8-1.8L12 3Z"/><path d="M18 15v6M15 18h6"/>',
  assistant: '<path d="M12 3v2M5.6 5.6 7 7M3 12h2M19 12h2M17 7l1.4-1.4"/><rect x="5" y="9" width="14" height="11" rx="3"/><path d="M9 13h.01M15 13h.01M9 17h6"/>',
  activity: '<path d="M3 12h4l2.2-6 4.1 12 2.2-6H21"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1.8-1.2 2.1-1.3-.5a7.7 7.7 0 0 1-1.5.9l-.2 1.4h-2.5l-.2-1.4a7.7 7.7 0 0 1-1.5-.9l-1.3.5-1.2-2.1 1.1-.8a7.3 7.3 0 0 1 0-1.8l-1.1-.8 1.2-2.1 1.3.5a7.7 7.7 0 0 1 1.5-.9l.2-1.4h2.5l.2 1.4a7.7 7.7 0 0 1 1.5.9l1.3-.5 1.2 2.1-1.1.8a7.3 7.3 0 0 1 0 1.7Z"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
  bell: '<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
  chevron: '<path d="m8 10 4 4 4-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/>',
  dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>'
};

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: iconPaths[name] || iconPaths.spark }}
    />
  );
}

export function Badge({ label, tone = "neutral", small = false }: { label: string; tone?: Tone; small?: boolean }) {
  return (
    <span className={`badge badge--${tone}${small ? " badge--small" : ""}`}>
      <span className="badge__dot"></span>
      {label}
    </span>
  );
}

export function MetricCard({ metric: [value, label, detail], index = 0 }: { metric: MetricTuple; index?: number }) {
  const lowerDetail = detail.toLowerCase();
  const tone = lowerDetail.includes("demo") || lowerDetail.includes("sample") ? "demo" : "neutral";
  return (
    <article className={`metric-card ${index === 0 ? "metric-card--selected" : ""}`}>
      <div className="metric-card__top">
        <span>{label}</span>
        <button className="icon-button icon-button--quiet" type="button" aria-label={`More about ${label}`} data-action="metric-info">
          <Icon name="dots" size={16} />
        </button>
      </div>
      <div className="metric-card__value">{value}</div>
      <div className="metric-card__foot">
        <Badge label={detail} tone={tone} small />
      </div>
    </article>
  );
}

export function MiniBars({ values }: { values: number[] }) {
  return (
    <span className="mini-bars" aria-hidden="true">
      {values.map((height, index) => (
        <i key={index} style={{ "--bar": `${height}%`, "--bar-i": index } as CSSProperties}></i>
      ))}
    </span>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">
        <Icon name="spark" size={20} />
      </span>
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}
