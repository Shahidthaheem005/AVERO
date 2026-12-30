"use client";

import { Badge, EmptyState, Icon, MetricCard } from "@/components/ui";
import { AssistantWorkbench, ContentWorkbench, ResearchWorkbench } from "@/components/screens/Phase2Workbenches";
import { modulePages } from "@/lib/data";
import type { AppState, DetailTab, ModulePage, ProviderInfo, RowTuple } from "@/lib/types";

function rowsTable(rows: RowTuple[], state: AppState) {
  const filters: Record<string, (row: RowTuple) => boolean> = {
    all: () => true,
    review: row => /review|draft|approval|waiting|needed|required/i.test(row.join(" ")),
    demo: row => /demo|sample|preview|illustrative/i.test(row.join(" ")),
    disconnected: row => /disconnected|not connected|no live|not checked/i.test(row.join(" "))
  };
  const visibleRows = rows.filter(filters[state.activeFilter] || filters.all);
  if (!visibleRows.length) {
    return <EmptyState title="No matching items" text="Try another filter to see more of this demo workspace." />;
  }
  return (
    <div className="data-table">
      {visibleRows.map(([title, detail, status, tone], index) => (
        <div key={`${title}-${index}`} className="data-table__row">
          <span className="data-table__icon">
            <Icon name="spark" size={15} />
          </span>
          <span className="data-table__copy">
            <strong>{title}</strong>
            <small>{detail}</small>
          </span>
          <Badge label={status} tone={tone} small />
          <button className="icon-button icon-button--quiet" type="button" aria-label={`Open ${title}`} data-action="not-ready">
            <Icon name="chevron" size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

function FilterMenu({ state }: { state: AppState }) {
  if (!state.filterOpen) return null;
  const options: [string, string][] = [
    ["all", "All items"],
    ["review", "Needs review"],
    ["demo", "Demo / sample"],
    ["disconnected", "Disconnected"]
  ];
  return (
    <div className="filter-menu" role="menu" aria-label="Filter workspace items">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          role="menuitemradio"
          aria-checked={state.activeFilter === id}
          className={state.activeFilter === id ? "is-selected" : ""}
          data-action="apply-filter"
          data-filter={id}
        >
          {label}
          {state.activeFilter === id ? <Icon name="check" size={14} /> : null}
        </button>
      ))}
      <small>Filters apply to this demo list</small>
    </div>
  );
}

function InlineFilterInput({ listId }: { listId: string }) {
  return (
    <input
      type="search"
      placeholder="Filter items"
      aria-label="Filter items"
      data-filter-list={listId}
      onChange={event => {
        const query = event.target.value.trim().toLowerCase();
        document.querySelectorAll<HTMLElement>(`#${listId} .data-table__row`).forEach(row => {
          row.hidden = !(row.textContent ?? "").toLowerCase().includes(query);
        });
      }}
    />
  );
}

function ProgressCard({ page, state, providerReady }: { page: ModulePage; state: AppState; providerReady: boolean }) {
  const provider: ProviderInfo | undefined = state.phase2Status?.provider;
  if (page.visual === "funnel") {
    const widths = [100, 79, 58, 42, 27];
    return (
      <section className="panel visual-panel">
        <div className="panel__header">
          <div>
            <h2>Presale funnel</h2>
            <p>Every stage is distinct · sample data only</p>
          </div>
          <Badge label="ILLUSTRATIVE" tone="demo" small />
        </div>
        <div className="funnel">
          {page.rows.map((row, index) => (
            <div key={row[0]} className="funnel__row">
              <span className="funnel__label">{row[0]}</span>
              <div className="funnel__track">
                <span style={{ width: `${widths[index]}%` }}></span>
              </div>
              <strong>{row[1].split(" ")[0]}</strong>
            </div>
          ))}
        </div>
        <div className="milestone">
          <span className="milestone__ring">
            <Icon name="growth" size={17} />
          </span>
          <div>
            <strong>50% presale-sales milestone</strong>
            <small>Owner-defined objective · not a forecast or guarantee</small>
          </div>
        </div>
      </section>
    );
  }
  if (page.visual === "assistant") {
    const providerLabel = providerReady
      ? `${provider?.provider} · ${provider?.model || "ready"}`
      : provider?.status === "approval-required"
        ? "External owner approval required"
        : "Provider unavailable";
    return (
      <section className="panel visual-panel assistant-preview">
        <div className="assistant-preview__head">
          <span className="assistant-orb">
            <Icon name="assistant" size={20} />
          </span>
          <div>
            <h2>Ask with context</h2>
            <p>Live status for the MoonZee assistant workspace</p>
          </div>
          <Badge label={providerLabel} tone={providerReady ? "green" : "amber"} small />
        </div>
        <div className="assistant-bubble">
          <span className="assistant-bubble__label">SUGGESTED PROMPT</span>
          <p>“What should MoonZee review before its next community update?”</p>
        </div>
        <div className="assistant-context">
          <span>
            <Icon name="overview" size={15} /> MoonZee business context
          </span>
          <span>
            <Icon name="content" size={15} /> {state.phase2Research.length} saved research reports
          </span>
        </div>
        <button className="button button--outline button--full" type="button" data-action="go" data-target="assistant">
          <Icon name="spark" size={14} /> Open live assistant
        </button>
      </section>
    );
  }
  return (
    <section className="panel visual-panel">
      <div className="panel__header">
        <div>
          <h2>{page.sideTitle}</h2>
          <p>Carefully scoped suggestions · demo</p>
        </div>
        <button className="icon-button" aria-label="More options" type="button" data-action="not-ready">
          <Icon name="dots" size={16} />
        </button>
      </div>
      <div className="insight-stack">
        {page.sideItems.map((item, index) => (
          <div key={item} className="insight-row">
            <span className="insight-row__number">{String(index + 1).padStart(2, "0")}</span>
            <span>{item}</span>
            {index === 0 ? (
              <span className="insight-row__spark">
                <Icon name="arrow" size={13} />
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="visual-panel__foot">
        <Badge label="Owner review" tone="neutral" small />
        <span>Prototype guidance only</span>
      </div>
    </section>
  );
}

export function ModuleScreen({ id, state }: { id: string; state: AppState }) {
  const page = modulePages[id] ?? modulePages.overview ?? modulePages.research;
  const pageMetrics = page.metrics.map((metric, index) => <MetricCard key={metric[1]} metric={metric} index={index} />);
  const detailRows =
    state.detailTab === "Recent"
      ? page.rows.slice(-3).reverse()
      : state.detailTab === "Saved"
        ? page.rows.filter(row => /saved|draft|sample|demo/i.test(row.join(" "))).slice(0, 3)
        : page.rows.slice(0, 3);
  const visibleDetailRows = detailRows.length ? detailRows : page.rows.slice(0, 3);
  const provider = state.phase2Status?.provider;
  const providerStatus =
    provider?.status === "available"
      ? `Local Ollama · ${provider.model || "model ready"}`
      : provider?.status === "configured"
        ? `External provider · ${provider.model || "configured"}`
        : provider?.status === "approval-required"
          ? "External provider · owner approval required"
          : provider?.status === "unavailable" || provider?.status === "model-unavailable" || provider?.status === "no-model"
            ? `Local Ollama · ${provider.status.replace(/-/g, " ")}`
            : "AI provider not configured";
  const providerReady = provider?.status === "available" || provider?.status === "configured";
  const tabs: DetailTab[] = ["Overview", "Recent", "Saved"];

  let phase2Workbench = null;
  if (id === "assistant") {
    phase2Workbench = <AssistantWorkbench state={state} providerStatus={providerStatus} providerReady={providerReady} />;
  } else if (id === "research") {
    phase2Workbench = <ResearchWorkbench state={state} />;
  } else if (id === "content") {
    phase2Workbench = <ContentWorkbench state={state} providerStatus={providerStatus} providerReady={providerReady} />;
  }

  return (
    <div className="screen screen--module" data-screen={id}>
      {phase2Workbench}
      <section className="module-intro panel">
        <div className="module-intro__copy">
          <div className="section-title-row">
            <span className="eyebrow">{page.eyebrow}</span>
            <Badge label="DEMO WORKSPACE" tone="demo" small />
          </div>
          <h2>{page.focusTitle}</h2>
          <p>{page.focusText}</p>
          <button className="button button--primary" type="button" data-action="not-ready">
            <Icon name="spark" size={14} /> {page.focusAction}
          </button>
        </div>
        <div className="module-intro__art">
          <div className="art-orbit art-orbit--one"></div>
          <div className="art-orbit art-orbit--two"></div>
          <div className="art-core">
            <Icon name={id === "assistant" ? "assistant" : id === "presale" ? "presale" : "growth"} size={24} />
          </div>
          <span className="art-dot art-dot--one"></span>
          <span className="art-dot art-dot--two"></span>
          <span className="art-dot art-dot--three"></span>
        </div>
      </section>
      <div className="module-metrics">{pageMetrics}</div>
      <div className="module-grid">
        <section className="panel module-table-panel">
          <div className="panel__header">
            <div>
              <h2>{page.rowsTitle}</h2>
              <p>{page.description}</p>
            </div>
            <div className="module-table-panel__tools">
              <label className="inline-search">
                <Icon name="search" size={14} />
                <InlineFilterInput listId="module-rows" />
              </label>
              <div className="filter-wrap">
                <button className="button button--outline button--small" type="button" data-action="filter" aria-expanded={state.filterOpen}>
                  <Icon name="filter" size={14} /> {state.activeFilter === "all" ? "Filters" : `Filter · ${state.activeFilter}`}
                </button>
                <FilterMenu state={state} />
              </div>
            </div>
          </div>
          <div id="module-rows">{rowsTable(page.rows, state)}</div>
          <div className="panel__foot">
            <span>Prototype preview · no external action</span>
            <button className="text-button" type="button" data-action="not-ready">
              View all <Icon name="arrow" size={13} />
            </button>
          </div>
        </section>
        <ProgressCard page={page} state={state} providerReady={providerReady} />
      </div>
      <section className="panel module-detail-panel">
        <div className="panel__header">
          <div>
            <h2>{id === "presale" ? "Journey stages" : "Workspace activity"}</h2>
            <p>{id === "presale" ? "Visitors and prospects are not completed sales." : "A calm overview of recent sample activity."}</p>
          </div>
          <div className="segmented-control segmented-control--small" role="group" aria-label="Activity view">
            {tabs.map(tab => (
              <button
                key={tab}
                className={state.detailTab === tab ? "is-active" : ""}
                type="button"
                aria-pressed={state.detailTab === tab}
                data-action="tab"
                data-tab={tab}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="detail-grid">
          {visibleDetailRows.map((row, index) => (
            <article key={`${row[0]}-${index}`} className="detail-item">
              <span className="detail-item__index">0{index + 1}</span>
              <div>
                <strong>{row[0]}</strong>
                <small>{row[1]}</small>
              </div>
              <Badge label={row[2]} tone={row[3]} small />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
