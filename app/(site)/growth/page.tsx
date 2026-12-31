import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GrowthCategoryNav } from "@/components/site/GrowthCategoryNav";
import { SiteIcon } from "@/components/site/SiteIcon";
import {
  availabilityLabels,
  growthCapabilityCount,
  growthCategories,
  growthCategoryCount
} from "@/lib/site-data";

const description =
  "Explore AVERO's growth solutions across research, organic growth, content, search, campaigns, autonomous intelligence and analytics.";

export const metadata: Metadata = {
  title: "All Growth Solutions · AVERO",
  description,
  openGraph: {
    title: "All Growth Solutions · AVERO",
    description,
    siteName: "AVERO",
    type: "website"
  }
};

const revealDelay = (index: number, step = 60): CSSProperties =>
  ({ "--reveal-delay": `${index * step}ms` }) as CSSProperties;

const navItems = growthCategories.map(category => ({
  id: category.id,
  label: category.name,
  icon: category.icon
}));

const workspaceTotal = growthCategories.reduce(
  (total, category) => total + category.capabilities.filter(item => item.status === "workspace").length,
  0
);
const roadmapTotal = growthCapabilityCount - workspaceTotal;

export default function GrowthPage() {
  return (
    <>
      <section className="av-page-hero">
        <div className="av-hero__aura av-hero__aura--page" aria-hidden="true">
          <span className="av-hero__ring av-hero__ring--one"></span>
          <span className="av-hero__ring av-hero__ring--two"></span>
          <span className="av-hero__glow av-hero__glow--lime"></span>
        </div>
        <div className="av-wrap av-page-hero__grid">
          <div className="av-page-hero__copy">
            <span className="av-pill" data-reveal>
              <span className="av-pill__dot"></span>
              All Growth Solutions
            </span>
            <h1 data-reveal style={revealDelay(1)}>
              Every capability growth demands, in one intelligence layer.
            </h1>
            <p className="av-lead" data-reveal style={revealDelay(2)}>
              From the first research question to continuous optimization — explore the {growthCategoryCount}{" "}
              capability areas and {growthCapabilityCount} capabilities AVERO is built around.
            </p>
            <div className="av-legend" data-reveal style={revealDelay(3)}>
              <span className="av-legend__item">
                <i className="av-status__dot av-status__dot--workspace"></i>
                In workspace today
              </span>
              <span className="av-legend__item">
                <i className="av-status__dot av-status__dot--roadmap"></i>
                On the roadmap
              </span>
            </div>
          </div>

          <aside className="av-coverage av-glass" data-reveal style={revealDelay(2, 90)}>
            <div className="av-coverage__head">
              <span className="av-eyebrow">Coverage at a glance</span>
              <span className="av-badge av-badge--soft">
                <i className="av-badge__dot"></i>Honest status
              </span>
            </div>
            <div className="av-coverage__grid">
              <div className="av-coverage__stat">
                <strong>{String(growthCategoryCount).padStart(2, "0")}</strong>
                <span>Capability areas</span>
              </div>
              <div className="av-coverage__stat">
                <strong>{growthCapabilityCount}</strong>
                <span>Growth capabilities</span>
              </div>
              <div className="av-coverage__stat av-coverage__stat--lime">
                <strong>{workspaceTotal}</strong>
                <span>In workspace today</span>
              </div>
              <div className="av-coverage__stat">
                <strong>{roadmapTotal}</strong>
                <span>On the roadmap</span>
              </div>
            </div>
            <p className="av-coverage__foot">
              Counts reflect this capability map and the current prototype — not market performance.
            </p>
          </aside>
        </div>
      </section>

      <GrowthCategoryNav items={navItems} />

      <div className="av-wrap">
        <div className="av-notice" data-reveal>
          <span className="av-note__icon">
            <SiteIcon name="info" size={17} />
          </span>
          <p>
            <strong>How to read this page:</strong> “In workspace today” means a related module or workbench
            exists in the current prototype — most views use illustrative data and live services are not
            connected. “On the roadmap” means planned and not yet built. No AVERO capability guarantees traffic,
            followers, sales, conversions or viral results.
          </p>
        </div>
      </div>

      <div className="av-cats">
        {growthCategories.map(category => {
          const inWorkspace = category.capabilities.filter(item => item.status === "workspace").length;
          const onRoadmap = category.capabilities.length - inWorkspace;
          return (
            <section key={category.id} id={category.id} className="av-cat av-section">
              <div className="av-wrap">
                <div className="av-cat__head" data-reveal>
                  <div className="av-cat__title">
                    <span className="av-cat__index">{category.index}</span>
                    <span className="av-icon-tile av-icon-tile--lg">
                      <SiteIcon name={category.icon} size={22} />
                    </span>
                    <div>
                      <h2>{category.name}</h2>
                      <p className="av-cat__tagline">{category.tagline}</p>
                    </div>
                  </div>
                  <div className="av-cat__meta">
                    <p>{category.description}</p>
                    <div className="av-cat__counts">
                      <span>{category.capabilities.length} capabilities</span>
                      <span className="av-cat__dot"></span>
                      <span>{inWorkspace} in workspace</span>
                      <span className="av-cat__dot"></span>
                      <span>{onRoadmap} on roadmap</span>
                    </div>
                  </div>
                </div>

                {category.statusNote ? (
                  <div className="av-cat__statusnote" data-reveal>
                    <SiteIcon name="info" size={15} />
                    <span>{category.statusNote}</span>
                  </div>
                ) : null}

                <div className="av-grid av-grid--3 av-cat__grid">
                  {category.capabilities.map((capability, index) => (
                    <article
                      key={capability.name}
                      className={`av-cap av-glass av-cap--${capability.status}`}
                      data-reveal
                      style={revealDelay(index % 3)}
                    >
                      <div className="av-cap__top">
                        <span className="av-icon-tile">
                          <SiteIcon name={capability.icon} size={18} />
                        </span>
                        <span className={`av-status av-status--${capability.status}`}>
                          <i></i>
                          {availabilityLabels[capability.status]}
                        </span>
                      </div>
                      <h3>{capability.name}</h3>
                      <p>{capability.description}</p>
                      {capability.note ? (
                        <p className="av-cap__note">
                          <SiteIcon name="info" size={13} />
                          <span>{capability.note}</span>
                        </p>
                      ) : null}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="av-section av-cta-section">
        <div className="av-wrap">
          <div className="av-cta" data-reveal>
            <span className="av-cta__orbit av-cta__orbit--one" aria-hidden="true"></span>
            <span className="av-cta__orbit av-cta__orbit--two" aria-hidden="true"></span>
            <div className="av-cta__glow" aria-hidden="true"></div>
            <span className="av-badge av-badge--lime">
              <i className="av-badge__dot"></i>See it in context
            </span>
            <h2>See how the capabilities come together.</h2>
            <p>
              Open the existing prototype workspace to see today’s modules and workbenches — or start shaping
              your account for what comes next.
            </p>
            <div className="av-cta__actions">
              <Link href="/workspace" className="av-btn av-btn--lime av-btn--lg">
                Open workspace preview
                <SiteIcon name="arrowUpRight" size={16} />
              </Link>
              <Link href="/register" className="av-btn av-btn--ghost-dark av-btn--lg">
                Get Started
                <SiteIcon name="arrow" size={16} />
              </Link>
            </div>
            <p className="av-cta__fine">
              Workspace preview uses illustrative demo data and is not yet protected by production authentication.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
