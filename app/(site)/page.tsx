import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { GlobeVisual } from "@/components/site/GlobeVisual";
import { GrowthPulse } from "@/components/site/GrowthPulse";
import { SiteIcon } from "@/components/site/SiteIcon";
import {
  availabilityLabels,
  brandDescription,
  growthCapabilityCount,
  growthCategoryCount,
  intelligenceCards,
  workflowSteps
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "AVERO · Intelligence That Drives Growth",
  description: brandDescription,
  openGraph: {
    title: "AVERO · Intelligence That Drives Growth",
    description: brandDescription,
    siteName: "AVERO",
    type: "website"
  }
};

const revealDelay = (index: number, step = 70): CSSProperties =>
  ({ "--reveal-delay": `${index * step}ms` }) as CSSProperties;

const pillars = [
  {
    icon: "layers",
    title: "Connected intelligence",
    text: "Research, market context, audience insight and content planning live in one place — not across disconnected tools."
  },
  {
    icon: "growth",
    title: "Organic-first growth",
    text: "AVERO is designed around compounding channels: search, content, community and brand equity you actually own."
  },
  {
    icon: "workflow",
    title: "Built for execution",
    text: "Insight flows toward briefs, drafts and campaign plans that a team can review, refine and act on."
  },
  {
    icon: "shield",
    title: "Human oversight",
    text: "AI prepares the work; people make the decisions. Approval gates sit before anything meaningful happens."
  }
];

const opportunityAreas = [
  {
    icon: "search",
    title: "Untapped search demand",
    tag: "Search & visibility",
    text: "Questions your market is asking that your content does not answer yet — clear intent waiting for a useful page."
  },
  {
    icon: "content",
    title: "Content whitespace",
    tag: "Content & creative",
    text: "Themes competitors overlook, or formats where genuinely helpful information is missing from the conversation."
  },
  {
    icon: "users",
    title: "Under-served audiences",
    tag: "Audience growth",
    text: "Communities and segments whose needs are not being addressed well by anyone in your category today."
  },
  {
    icon: "target",
    title: "Conversion friction",
    tag: "Campaigns & conversion",
    text: "Steps where interested visitors hesitate — gaps in clarity, proof or trust between interest and action."
  },
  {
    icon: "globe",
    title: "New market openings",
    tag: "Global expansion",
    text: "Regions or language markets where demand is forming before competition follows, and localization matters."
  },
  {
    icon: "refresh",
    title: "Repeatable growth loops",
    tag: "Automation",
    text: "Manual routines — reporting, research, briefing — that could become reliable workflows owned by your team."
  }
];

const capabilityLayers = [
  {
    title: "Intelligence",
    icon: "research",
    span: "wide",
    text: "Understand the market, the audience and the moment before deciding what to do.",
    chips: ["Deep AI research", "Market intelligence", "Competitor analysis", "Trend discovery"]
  },
  {
    title: "Creation",
    icon: "creative",
    span: "wide",
    text: "Move from insight to content and creative concepts with context attached.",
    chips: ["AI content studio", "AI visual studio", "Content strategy", "Campaign briefs"]
  },
  {
    title: "Visibility",
    icon: "seo",
    span: "third",
    text: "Strengthen how your business is discovered and understood in organic search.",
    chips: ["SEO intelligence", "Keyword research", "Website optimization", "Search performance"]
  },
  {
    title: "Automation",
    icon: "workflow",
    span: "third",
    planned: true,
    text: "Planned workflows where routine research and reporting run with human approval.",
    chips: ["Growth automation", "AI agents", "Intelligent workflows", "Continuous optimization"]
  },
  {
    title: "Analytics",
    icon: "analytics",
    span: "third",
    text: "Keep measurement honest and close to the decisions it should inform.",
    chips: ["Growth analytics", "Performance monitoring", "Business intelligence", "Growth reports"]
  }
];

const globalPoints = [
  {
    icon: "globe",
    title: "Market & competitor landscape",
    text: "See how categories, rivals and substitutes differ from one region to the next."
  },
  {
    icon: "search",
    title: "Local demand & language",
    text: "Understand how search behaviour, questions and content preferences shift across cultures."
  },
  {
    icon: "compass",
    title: "Market-entry hypotheses",
    text: "Shape testable expansion plans instead of rolling out one-size-fits-all playbooks."
  }
];

const workflowConcepts = [
  {
    icon: "refresh",
    title: "Weekly growth review",
    text: "Every week, AVERO could gather the signals that changed, summarize what matters and prepare a short review with recommended next steps.",
    steps: ["Collect signals", "Summarize shifts", "Recommend next steps", "Owner review"]
  },
  {
    icon: "content",
    title: "Content intelligence loop",
    text: "Turn audience questions and trend signals into briefed drafts, ready for editing and approval — with sources attached and nothing published automatically.",
    steps: ["Discover themes", "Build brief", "Draft in studio", "Review & approve"]
  },
  {
    icon: "globe",
    title: "Market entry scan",
    text: "Explore a new region or language market: competitors, vocabulary, demand signals and cultural context, assembled into a structured entry brief.",
    steps: ["Define market", "Scan landscape", "Compare signals", "Strategy brief"]
  }
];

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-hero">
        <div className="av-hero__aura" aria-hidden="true">
          <span className="av-hero__ring av-hero__ring--one"></span>
          <span className="av-hero__ring av-hero__ring--two"></span>
          <span className="av-hero__ring av-hero__ring--three"></span>
          <span className="av-hero__glow av-hero__glow--lime"></span>
          <span className="av-hero__glow av-hero__glow--blue"></span>
        </div>

        <div className="av-wrap av-hero__grid">
          <div className="av-hero__copy">
            <span className="av-pill av-hero__pill" data-reveal>
              <span className="av-pill__dot"></span>
              Independent AI Growth &amp; Intelligence Platform
            </span>
            <h1 className="av-hero__title" data-reveal style={revealDelay(1)}>
              Intelligence That Drives <span className="av-hero__accent">Growth.</span>
            </h1>
            <p className="av-hero__lead" data-reveal style={revealDelay(2)}>
              {brandDescription}
            </p>
            <div className="av-hero__actions" data-reveal style={revealDelay(3)}>
              <Link href="/register" className="av-btn av-btn--dark av-btn--lg">
                <span className="av-btn__dot" aria-hidden="true"></span>
                Get Started
                <SiteIcon name="arrow" size={16} />
              </Link>
              <Link href="/growth" className="av-btn av-btn--glass av-btn--lg">
                Explore Growth
                <SiteIcon name="arrow" size={16} />
              </Link>
            </div>
            <ul className="av-hero__points" data-reveal style={revealDelay(4)}>
              <li>
                <SiteIcon name="check" size={14} />
                Research to execution in one workspace
              </li>
              <li>
                <SiteIcon name="check" size={14} />
                Organic-growth first
              </li>
              <li>
                <SiteIcon name="check" size={14} />
                Human oversight by design
              </li>
            </ul>
          </div>

          <div className="av-hero__visual" data-reveal style={revealDelay(2, 90)}>
            <GrowthPulse />
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Platform introduction                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-intro" id="platform">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">The platform</span>
            <h2>One intelligent platform for the whole growth journey.</h2>
            <p className="av-lead">
              Most businesses do not lack effort. They lack a connected view of what their market needs, what to
              do next and whether it worked. AVERO brings the pieces together — with AI doing the heavy lifting
              and people staying in control.
            </p>
          </div>

          <div className="av-pillars">
            {pillars.map((pillar, index) => (
              <article key={pillar.title} className="av-pillar av-glass" data-reveal style={revealDelay(index)}>
                <span className="av-icon-tile">
                  <SiteIcon name={pillar.icon} size={19} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* 8 Growth Intelligence cards                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-section--tight av-intelligence" id="growth-intelligence">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--split" data-reveal>
            <div>
              <span className="av-eyebrow">Growth Intelligence</span>
              <h2>Eight intelligence layers. One growth system.</h2>
            </div>
            <div className="av-section__aside">
              <p>
                Every layer answers a different growth question — and each one feeds the next. Explore how they
                connect across {growthCategoryCount} capability areas and {growthCapabilityCount} capabilities.
              </p>
              <Link href="/growth" className="av-link">
                View all growth solutions
                <SiteIcon name="arrow" size={15} />
              </Link>
            </div>
          </div>

          <div className="av-grid av-grid--4">
            {intelligenceCards.map((card, index) => (
              <Link
                key={card.title}
                href={card.href}
                className="av-icard av-glass"
                data-reveal
                style={revealDelay(index % 4)}
              >
                <div className="av-icard__top">
                  <span className="av-icon-tile">
                    <SiteIcon name={card.icon} size={19} />
                  </span>
                  {card.planned ? (
                    <span className="av-badge av-badge--soft">
                      <i className="av-badge__dot"></i>Planned
                    </span>
                  ) : null}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="av-icard__foot">
                  <span>{card.tag}</span>
                  <SiteIcon name="arrow" size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* How AVERO Works                                                  */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-how" id="how-it-works">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">How AVERO works</span>
            <h2>A continuous loop from question to compounding growth.</h2>
            <p className="av-lead">
              Six stages connect research to execution and back again. We are clear about what exists in the
              workspace today and what is still being designed.
            </p>
          </div>

          <ol className="av-flow">
            {workflowSteps.map((step, index) => (
              <li key={step.step} className="av-flow__step av-glass" data-reveal style={revealDelay(index % 3)}>
                <div className="av-flow__top">
                  <div className="av-flow__id">
                    <span className="av-flow__num">{step.step}</span>
                    <span className="av-flow__icon">
                      <SiteIcon name={step.icon} size={18} />
                    </span>
                  </div>
                  <span className={`av-status av-status--${step.status}`}>
                    <i></i>
                    {availabilityLabels[step.status]}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.summary}</p>
                <p className="av-flow__detail">{step.detail}</p>
              </li>
            ))}
          </ol>

          <div className="av-note" data-reveal>
            <span className="av-note__icon">
              <SiteIcon name="info" size={17} />
            </span>
            <p>
              <strong>Where things stand:</strong> the current workspace is a functioning prototype. Dashboards
              use clearly labelled illustrative data, AI workbenches require a configured model provider, and
              autonomous execution, live integrations and advanced intelligence modules are planned — not
              available today.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Authentic dashboard preview                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-preview" id="workspace-preview">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">Inside the workspace</span>
            <h2>The existing workspace, exactly as it is.</h2>
            <p className="av-lead">
              No invented mock-up: this is the preserved AVERO workspace that already runs at{" "}
              <code className="av-inline-code">/workspace</code>. The interface, modules and workbenches are the
              real prototype — with illustrative demo data clearly labelled inside.
            </p>
          </div>

          <div className="av-preview__window" data-reveal>
            <div className="av-preview__chrome">
              <span className="av-preview__lights" aria-hidden="true">
                <i></i>
                <i></i>
                <i></i>
              </span>
              <span className="av-preview__title">AVERO · Overview</span>
              <span className="av-preview__status">
                <i></i>
                Prototype · demo data
              </span>
            </div>
            <Link
              href="/workspace"
              className="av-preview__shot"
              aria-label="Open the existing AVERO workspace preview at /workspace"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- authentic full-resolution dashboard capture, static asset */}
              <img
                src="/assets/site/dashboard-preview.png"
                alt="Authentic screenshot of the existing AVERO workspace Overview screen showing the dot-matrix pulse chart, demo metrics, workflow list and approval queue."
                width={1480}
                height={960}
                loading="lazy"
              />
              <span className="av-preview__hover">
                <span className="av-btn av-btn--dark av-btn--sm">
                  Open workspace preview
                  <SiteIcon name="arrowUpRight" size={14} />
                </span>
              </span>
            </Link>
          </div>

          <div className="av-preview__meta">
            <article className="av-fact" data-reveal>
              <span className="av-icon-tile av-icon-tile--sm">
                <SiteIcon name="overview" size={17} />
              </span>
              <div>
                <h3>15 modules, one window</h3>
                <p>Overview, research, content, campaigns, SEO, growth, analytics, leads and more — all preserved.</p>
              </div>
            </article>
            <article className="av-fact" data-reveal style={revealDelay(1)}>
              <span className="av-icon-tile av-icon-tile--sm">
                <SiteIcon name="assistant" size={17} />
              </span>
              <div>
                <h3>Three AI workbenches</h3>
                <p>Research, content drafts and an assistant panel — generation needs a configured model provider.</p>
              </div>
            </article>
            <article className="av-fact" data-reveal style={revealDelay(2)}>
              <span className="av-icon-tile av-icon-tile--sm">
                <SiteIcon name="shield" size={17} />
              </span>
              <div>
                <h3>Prototype, clearly labelled</h3>
                <p>Sample data and owner approval gates throughout; no live integrations and no production auth yet.</p>
              </div>
            </article>
          </div>

          <div className="av-preview__actions" data-reveal>
            <Link href="/workspace" className="av-btn av-btn--dark av-btn--lg">
              Open workspace preview
              <SiteIcon name="arrowUpRight" size={16} />
            </Link>
            <span className="av-preview__hint">
              <SiteIcon name="info" size={14} />
              Accessible now for owner testing. Not yet protected by authentication — please do not enter sensitive data.
            </span>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Business growth opportunities                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-opportunities" id="opportunities">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--split" data-reveal>
            <div>
              <span className="av-eyebrow">Business growth opportunities</span>
              <h2>Growth hides in plain sight.</h2>
            </div>
            <div className="av-section__aside">
              <p>
                AVERO is designed to help you find it systematically — not by promising shortcuts, but by looking
                where opportunity usually sits, then turning it into a decision your team can act on.
              </p>
            </div>
          </div>

          <div className="av-grid av-grid--3">
            {opportunityAreas.map((area, index) => (
              <article key={area.title} className="av-ocard av-glass" data-reveal style={revealDelay(index % 3)}>
                <div className="av-ocard__top">
                  <span className="av-icon-tile">
                    <SiteIcon name={area.icon} size={19} />
                  </span>
                  <span className="av-ocard__tag">{area.tag}</span>
                </div>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <span className="av-ocard__foot">
                  <span className="av-live-dot"></span>
                  An opportunity to investigate
                </span>
              </article>
            ))}
          </div>

          <div className="av-disclaimer" data-reveal>
            <SiteIcon name="shield" size={17} />
            <p>
              Opportunity areas, not guarantees. AVERO does not guarantee traffic, followers, sales, conversions
              or viral results.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Global market intelligence                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-global" id="global-intelligence">
        <div className="av-wrap">
          <div className="av-global__panel" data-reveal>
            <div className="av-global__copy">
              <span className="av-badge av-badge--lime">
                <i className="av-badge__dot"></i>Planned direction
              </span>
              <h2>Think beyond your home market.</h2>
              <p>
                Opportunity rarely stops at a border. AVERO’s global market intelligence direction is about
                understanding how demand, search behaviour, competitors and culture differ from one market to the
                next — so expansion decisions rest on evidence, not assumption.
              </p>
              <ul className="av-global__list">
                {globalPoints.map(point => (
                  <li key={point.title}>
                    <span className="av-global__pt-icon">
                      <SiteIcon name={point.icon} size={17} />
                    </span>
                    <span>
                      <strong>{point.title}</strong>
                      <small>{point.text}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="av-global__foot">
                <Link href="/growth#organic-growth" className="av-link av-link--light">
                  Explore Global Market Expansion
                  <SiteIcon name="arrow" size={15} />
                </Link>
                <span className="av-global__note">Not available in the workspace today.</span>
              </div>
            </div>

            <div className="av-global__visual">
              <GlobeVisual />
              <span className="av-global__chip av-global__chip--a">Language</span>
              <span className="av-global__chip av-global__chip--b">Culture</span>
              <span className="av-global__chip av-global__chip--c">Search behaviour</span>
              <span className="av-global__chip av-global__chip--d">Competition</span>
              <p className="av-global__caption">Illustrative — global intelligence is on the roadmap.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Platform capabilities                                            */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-capabilities" id="capabilities">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">Platform capabilities</span>
            <h2>One connected surface for growth work.</h2>
            <p className="av-lead">
              Instead of stitching together disconnected tools, AVERO brings five capability layers into one
              workspace — designed to hand work from one stage to the next.
            </p>
          </div>

          <div className="av-bento">
            {capabilityLayers.map((layer, index) => (
              <article
                key={layer.title}
                className={`av-bcard av-glass av-bcard--${layer.span}`}
                data-reveal
                style={revealDelay(index % 3)}
              >
                <div className="av-bcard__top">
                  <span className="av-icon-tile">
                    <SiteIcon name={layer.icon} size={19} />
                  </span>
                  {layer.planned ? (
                    <span className="av-badge av-badge--soft">
                      <i className="av-badge__dot"></i>Planned
                    </span>
                  ) : null}
                </div>
                <h3>{layer.title}</h3>
                <p>{layer.text}</p>
                <ul className="av-chips">
                  {layer.chips.map(chip => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="av-note" data-reveal>
            <span className="av-note__icon">
              <SiteIcon name="info" size={17} />
            </span>
            <p>
              <strong>Available today:</strong> 15 workspace modules with illustrative data, plus research, content
              draft and assistant workbenches when an AI provider is configured. Live integrations, autonomous
              workflows and advanced intelligence modules are on the roadmap.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* AI workflow concepts                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-concepts" id="ai-workflows">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--split" data-reveal>
            <div>
              <span className="av-eyebrow">AI workflow concepts</span>
              <h2>Workflows we are designing toward.</h2>
            </div>
            <div className="av-section__aside">
              <p>
                Our autonomous intelligence vision is built around practical, reviewable workflows. AI prepares
                the work; a person decides what happens next.
              </p>
            </div>
          </div>

          <div className="av-grid av-grid--3">
            {workflowConcepts.map((concept, index) => (
              <article key={concept.title} className="av-ccard av-glass" data-reveal style={revealDelay(index)}>
                <div className="av-ccard__head">
                  <span className="av-icon-tile">
                    <SiteIcon name={concept.icon} size={19} />
                  </span>
                  <span className="av-badge av-badge--blue">
                    <i className="av-badge__dot"></i>Concept workflow
                  </span>
                </div>
                <h3>{concept.title}</h3>
                <p>{concept.text}</p>
                <ol className="av-ccard__steps">
                  {concept.steps.map((step, stepIndex) => (
                    <li key={step}>
                      <span className="av-ccard__n">{stepIndex + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="av-ccard__foot">Illustrative concept — not automated or available today.</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Final CTA                                                        */}
      {/* ---------------------------------------------------------------- */}
      <section className="av-section av-cta-section">
        <div className="av-wrap">
          <div className="av-cta" data-reveal>
            <span className="av-cta__orbit av-cta__orbit--one" aria-hidden="true"></span>
            <span className="av-cta__orbit av-cta__orbit--two" aria-hidden="true"></span>
            <div className="av-cta__glow" aria-hidden="true"></div>
            <span className="av-badge av-badge--lime">
              <i className="av-badge__dot"></i>Start with intelligence
            </span>
            <h2>Growth is a system. Let’s build yours.</h2>
            <p>
              Explore the platform, see where AVERO could fit your business, and help shape what comes next.
            </p>
            <div className="av-cta__actions">
              <Link href="/register" className="av-btn av-btn--lime av-btn--lg">
                Get Started
                <SiteIcon name="arrow" size={16} />
              </Link>
              <Link href="/growth" className="av-btn av-btn--ghost-dark av-btn--lg">
                Explore Growth
                <SiteIcon name="arrow" size={16} />
              </Link>
            </div>
            <p className="av-cta__fine">
              Proposed plans from Free to Business · pricing and commercial terms are placeholders pending final
              approval.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
