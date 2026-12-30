import type { ReactNode } from "react";
import { Badge, Icon, MiniBars } from "@/components/ui";
import { activityRows, workflowRows } from "@/lib/data";
import type { ActivityRow, AppState, ApprovalItem, ChartPeriod, ChartStyle, Tone } from "@/lib/types";

function DotChart({ period = "Today", style = "dots" }: { period?: ChartPeriod; style?: ChartStyle }) {
  const length = 50;
  const peak = period === "Today" ? 16 : period === "7 days" ? 19 : 21;
  const dots: ReactNode[] = [];
  for (let column = 0; column < length; column += 1) {
    const progress = column / (length - 1);
    const wave = Math.sin(progress * Math.PI * 2.7 - 0.9) * 0.16 + Math.sin(progress * Math.PI * 5.4) * 0.07;
    const envelope = Math.max(0, Math.sin(Math.PI * progress) + wave);
    const height = Math.round(envelope * peak + (column > 18 && column < 35 ? 4 : 1));
    for (let row = 0; row < height; row += 1) {
      const x = 28 + column * 17.8;
      const y = 206 - row * 7.1;
      const accent = (column > 15 && column < 22 && row === height - 1) || (column > 33 && column < 39 && row === height - 2);
      if (style === "bars" && row === height - 1) {
        dots.push(<line key={`${column}-${row}`} x1={x} y1={y} x2={x} y2="207" stroke={accent ? "#386bff" : "#b9bec0"} strokeWidth="2.4" strokeLinecap="round" />);
      } else {
        const opacity = 0.3 + Math.min(row / Math.max(height, 1), 0.6);
        dots.push(
          <circle
            key={`${column}-${row}`}
            cx={x}
            cy={y}
            r={accent ? 2.8 : 1.75}
            fill={accent ? "#386bff" : "#6f7776"}
            opacity={accent ? 1 : opacity.toFixed(2)}
          />
        );
      }
    }
  }
  return (
    <svg className="pulse-chart" viewBox="0 0 920 246" role="img" aria-label="Illustrative demo chart of growth activity">
      <defs>
        <linearGradient id="chartFade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".12" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M20 207H905" stroke="#e8eaeb" strokeWidth="1" />
      {[62, 110, 158].map(y => (
        <path key={y} d={`M20 ${y}H905`} stroke="#f0f1f1" strokeWidth="1" strokeDasharray="2 6" />
      ))}
      <path d="M350 26V209" stroke="#a9afb0" strokeWidth="1" strokeDasharray="3 5" />
      {dots}
      <rect x="325" y="8" width="55" height="22" rx="11" fill="#171a19" />
      <text x="352.5" y="23" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="Inter, sans-serif">
        10:15 AM
      </text>
      {["06", "09", "12", "15", "18", "21", "24"].map((label, index) => (
        <text key={label} x={32 + index * 143} y="232" fill="#a2a8aa" fontSize="9" fontFamily="Inter, sans-serif">
          {label}:00
        </text>
      ))}
    </svg>
  );
}

function WorkflowCard() {
  return (
    <section className="panel workflows-panel">
      <div className="panel__header">
        <div>
          <div className="section-title-row">
            <h2>Workflows</h2>
            <Badge label="DEMO" tone="demo" small />
          </div>
          <p>Activity across your workspace</p>
        </div>
        <button className="text-button" type="button" data-action="go" data-target="activity">
          View all <Icon name="arrow" size={14} />
        </button>
      </div>
      <div className="workflow-list">
        {workflowRows.map((row, index) => (
          <button key={row.title} className="workflow-row" type="button" data-action="workflow" data-index={index}>
            <span className={`workflow-row__state ${index === 0 ? "workflow-row__state--active" : ""}`}>
              <Icon name={index === 0 ? "spark" : "clock"} size={14} />
            </span>
            <span className="workflow-row__name">
              <strong>{row.title}</strong>
              <small>{row.type}</small>
            </span>
            <MiniBars values={row.bars} />
            <Badge label={row.status} tone={row.tone} small />
            <span className="row-arrow">
              <Icon name="chevron" size={15} />
            </span>
          </button>
        ))}
      </div>
      <div className="panel__foot">
        <span className="live-dot"></span>
        <span>Prototype activity · not connected to live services</span>
        <button className="icon-button icon-button--quiet" aria-label="More workflow options" type="button" data-action="not-ready">
          <Icon name="dots" size={16} />
        </button>
      </div>
    </section>
  );
}

function ApprovalCard({ approvals }: { approvals: ApprovalItem[] }) {
  return (
    <section className="panel approvals-panel">
      <div className="panel__header">
        <div>
          <div className="section-title-row">
            <h2>Needs you</h2>
            <Badge label={String(approvals.filter(item => !item.done && !item.deferred).length)} tone="green" small />
          </div>
          <p>Owner review before taking action</p>
        </div>
        <button className="text-button" type="button" data-action="go" data-target="activity">
          Open queue <Icon name="arrow" size={14} />
        </button>
      </div>
      <div className="approval-list">
        {approvals.map(item => (
          <article
            key={item.id}
            className={`approval-card ${item.done ? "approval-card--done" : ""} ${item.deferred ? "approval-card--deferred" : ""}`}
          >
            <div className="approval-card__top">
              <span className={`avatar avatar--${item.initials.toLowerCase()}`}>{item.initials}</span>
              <span className="approval-card__copy">
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
              </span>
              <span className="approval-card__time">{item.done ? "Done" : item.time}</span>
            </div>
            <div className="approval-card__bottom">
              <span className="approval-card__hint">
                {item.done ? (
                  <Badge label="Approved in demo" tone="green" small />
                ) : item.deferred ? (
                  <Badge label="Deferred in demo" tone="neutral" small />
                ) : (
                  "Demo approval · no external action"
                )}
              </span>
              <div className="approval-card__actions">
                {item.done || item.deferred ? null : (
                  <>
                    <button className="button button--primary button--tiny" type="button" data-action="approve" data-id={item.id}>
                      Approve
                    </button>
                    <button className="button button--ghost button--tiny" type="button" data-action="defer" data-id={item.id}>
                      Defer
                    </button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OverviewMetrics() {
  const metrics: [string, string, string][] = [
    ["18.4k", "Social audience", "Sample"],
    ["3.2k", "Website visits", "Sample"],
    ["184", "Lead prospects", "Sample"],
    ["24.6k", "Campaign reach", "Sample"],
    ["860", "Content interactions", "Sample"],
    ["—", "SEO visibility", "Disconnected"],
    ["09", "Verified purchases", "Sample"]
  ];
  return (
    <section className="overview-metrics" aria-label="Growth overview metrics">
      {metrics.map(([value, label, detail]) => (
        <article key={label} className="overview-stat">
          <div className="overview-stat__label">
            <span className="overview-stat__dot"></span>
            {label}
          </div>
          <strong>{value}</strong>
          <span className="overview-stat__detail">{detail === "Sample" ? "Sample data" : "No live source"}</span>
        </article>
      ))}
    </section>
  );
}

function ActivityCard() {
  return (
    <section className="panel activity-panel">
      <div className="panel__header">
        <div>
          <h2>Recent activity</h2>
          <p>A quiet pulse of your workspace</p>
        </div>
        <button className="icon-button" aria-label="Activity options" type="button" data-action="not-ready">
          <Icon name="dots" size={16} />
        </button>
      </div>
      <div className="activity-list">
        {activityRows.slice(0, 3).map(([title, source, time, tone]: ActivityRow) => (
          <div key={title} className="activity-row">
            <span className={`activity-row__marker activity-row__marker--${tone as Tone}`}></span>
            <span>
              <strong>{title}</strong>
              <small>
                {source} · {time}
              </small>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function OverviewScreen({ state }: { state: AppState }) {
  const value = state.period === "Today" ? "340" : state.period === "7 days" ? "2,486" : "10,924";
  const periods: ChartPeriod[] = ["Today", "7 days", "30 days"];
  return (
    <div className="screen screen--overview">
      <section className="hero-panel panel">
        <div className="hero-panel__top">
          <div>
            <div className="section-title-row">
              <span className="eyebrow">WORKSPACE PULSE</span>
              <Badge label="DEMO DATA" tone="demo" small />
            </div>
            <div className="hero-stat">
              <span className="hero-stat__label">Growth runs {state.period === "Today" ? "today" : `in ${state.period.toLowerCase()}`}</span>
              <strong>{value}</strong>
              <span className="hero-stat__change">
                <Icon name="spark" size={13} /> Sample activity
              </span>
            </div>
            <p className="hero-panel__caption">{"Illustrative workflow activity across MoonZee's growth workspace."}</p>
          </div>
          <div className="hero-panel__actions">
            <div className="segmented-control" role="group" aria-label="Chart date range">
              {periods.map(period => (
                <button
                  key={period}
                  type="button"
                  data-action="period"
                  data-period={period}
                  className={state.period === period ? "is-active" : ""}
                  aria-pressed={state.period === period}
                >
                  {period}
                </button>
              ))}
            </div>
            <button className="button button--primary" type="button" data-action="not-ready">
              <Icon name="plus" size={15} /> New workflow
            </button>
          </div>
        </div>
        <div className="chart-toolbar">
          <div className="chart-toolbar__legend">
            <span className="chart-legend-dot"></span>
            <span>Sample activity</span>
            <span className="chart-toolbar__divider"></span>
            <span className="muted">No live integrations</span>
          </div>
          <div className="chart-toolbar__actions">
            <div className="view-toggle" role="group" aria-label="Chart style">
              <button
                className={state.chartStyle === "dots" ? "is-active" : ""}
                type="button"
                data-action="chart-style"
                data-style="dots"
                aria-label="Dot chart"
                aria-pressed={state.chartStyle === "dots"}
              >
                <Icon name="analytics" size={15} />
              </button>
              <button
                className={state.chartStyle === "bars" ? "is-active" : ""}
                type="button"
                data-action="chart-style"
                data-style="bars"
                aria-label="Bar chart"
                aria-pressed={state.chartStyle === "bars"}
              >
                <Icon name="overview" size={15} />
              </button>
            </div>
            <button className="button button--outline button--small" type="button" data-action="go" data-target="activity">
              Open run log <Icon name="arrow" size={13} />
            </button>
          </div>
        </div>
        <DotChart period={state.period} style={state.chartStyle} />
        <div className="chart-footer">
          <span>Activity shown is illustrative sample data</span>
          <div className="chart-footer__actions">
            <button className="button button--dark-pill" type="button" data-action="pause">
              {state.paused ? (
                <>
                  <Icon name="check" size={13} /> Resume preview
                </>
              ) : (
                "Ⅱ\u00a0 Pause preview · 15 min"
              )}
            </button>
            <button className="button button--soft-pill" type="button" data-action="trace">
              Trace <Icon name="arrow" size={12} />
            </button>
          </div>
        </div>
      </section>
      <OverviewMetrics />
      <div className="dashboard-grid dashboard-grid--lower">
        <WorkflowCard />
        <ApprovalCard approvals={state.approvals} />
      </div>
      <div className="dashboard-grid dashboard-grid--bottom">
        <ActivityCard />
        <section className="panel mini-note">
          <div className="mini-note__icon">
            <Icon name="spark" size={17} />
          </div>
          <div>
            <h2>One considered next step</h2>
            <p>Review the audience brief before planning the next MoonZee community story.</p>
            <button className="text-button" type="button" data-action="go" data-target="growth">
              Open Growth Center <Icon name="arrow" size={14} />
            </button>
          </div>
          <span className="mini-note__orb"></span>
        </section>
      </div>
    </div>
  );
}
