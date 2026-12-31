import type { Metadata } from "next";
import Link from "next/link";
import { SiteIcon } from "@/components/site/SiteIcon";
import { brandTagline } from "@/lib/site-data";

const description =
  "AVERO is an independent AI Growth & Intelligence Platform. Read about our mission, vision, growth philosophy, technology and long-term direction.";

export const metadata: Metadata = {
  title: "About Us · AVERO",
  description,
  openGraph: {
    title: "About Us · AVERO",
    description,
    siteName: "AVERO",
    type: "website"
  }
};

const glance = [
  ["What it is", "AI Growth & Intelligence Platform"],
  ["Who it serves", "Ambitious businesses and the teams behind them"],
  ["Independence", "A standalone platform, not tied to one business or industry"],
  ["Pilot workspace", "MoonZee — the first pilot shaping the platform"],
  ["Current stage", "Working prototype with clearly labelled demo data"]
];

const philosophy = [
  {
    icon: "growth",
    title: "Organic first",
    text: "Durable growth is built on channels you own: search, content, community and brand. Paid reach can support a strategy; it should never replace one."
  },
  {
    icon: "research",
    title: "Evidence over noise",
    text: "Decisions should trace back to sources, context and clearly labelled data — not hunches dressed up as insight."
  },
  {
    icon: "shield",
    title: "Human oversight",
    text: "As AI takes on more preparation work, people keep the judgment, approval and accountability for meaningful actions."
  },
  {
    icon: "refresh",
    title: "Compounding over shortcuts",
    text: "We favour small, repeatable improvements that accumulate over time — not hacks that fade quickly or erode trust."
  },
  {
    icon: "compass",
    title: "Clarity over complexity",
    text: "Powerful tools should feel calm. Every module earns its place by helping a team see what to do next."
  },
  {
    icon: "info",
    title: "Honest by default",
    text: "Demo data is labelled, limitations are stated and results are never guaranteed. Trust is part of the product."
  }
];

const technology = [
  {
    icon: "assistant",
    title: "Provider-flexible AI",
    text: "Designed to work with local models through Ollama or an owner-approved OpenAI-compatible provider. External AI is only used with explicit approval."
  },
  {
    icon: "layers",
    title: "Workspace-first architecture",
    text: "Next.js and React on the front end, with server-side API routes for research, drafts and assistant state."
  },
  {
    icon: "overview",
    title: "Adaptable storage",
    text: "File-based, Redis-backed or ephemeral storage modes let the prototype fit different deployment environments."
  },
  {
    icon: "shield",
    title: "Security is still evolving",
    text: "Production authentication, access control and data-processing terms are not yet implemented. The prototype uses illustrative data only."
  }
];

const stackTags = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "App Router",
  "Ollama · OpenAI-compatible",
  "File · Redis · Ephemeral storage",
  "15 workspace modules"
];

const guardrails = [
  {
    icon: "shield",
    title: "Human approval gates",
    text: "Agents prepare work and pause. Meaningful actions always wait for a person to approve."
  },
  {
    icon: "research",
    title: "Sources stay traceable",
    text: "Research keeps links and timestamps attached so claims can be checked before they are trusted."
  },
  {
    icon: "lock",
    title: "No silent publishing",
    text: "Nothing goes live, sends outreach or spends money without explicit owner consent."
  },
  {
    icon: "eye",
    title: "Clear limits & oversight",
    text: "Each agent has a defined scope and a visible activity log, so autonomy never feels like a black box."
  }
];

const approachSteps = [
  {
    num: "01",
    title: "Understand deeply",
    text: "Start with the market, audience and business context — not assumptions."
  },
  {
    num: "02",
    title: "Find leverage",
    text: "Look for the few opportunities where focused effort can produce durable movement."
  },
  {
    num: "03",
    title: "Create real value",
    text: "Make content and experiences that answer real questions and deserve attention."
  },
  {
    num: "04",
    title: "Distribute with intent",
    text: "Meet audiences where they already are, in formats native to each channel."
  },
  {
    num: "05",
    title: "Learn and compound",
    text: "Measure honestly, keep what works, refine what does not, and repeat."
  }
];

const roadmap = [
  {
    icon: "research",
    title: "Deeper research & market intelligence",
    text: "Expand research workflows into structured market, competitor and audience intelligence."
  },
  {
    icon: "link",
    title: "Live, verified data connectors",
    text: "Connect search, social and analytics sources with clear provenance and consent."
  },
  {
    icon: "workflow",
    title: "Autonomous workflows with approval gates",
    text: "Agents that prepare research, content and reports — pausing for human approval before action."
  },
  {
    icon: "globe",
    title: "Global market intelligence",
    text: "Localized understanding of demand, search behaviour and culture across regions."
  },
  {
    icon: "lock",
    title: "Secure accounts, teams & roles",
    text: "Production authentication, access control and team workspaces before any public sign-in."
  },
  {
    icon: "file",
    title: "Billing & plan management",
    text: "Transparent plans, usage allowances and billing once commercial terms are finalized."
  }
];

export default function AboutPage() {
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
              About AVERO
            </span>
            <h1 data-reveal>Intelligence, with intention.</h1>
            <p className="av-lead" data-reveal>
              AVERO is an independent AI Growth &amp; Intelligence Platform. We are building a calmer, more
              rigorous way for businesses to understand their market and grow organically.
            </p>
            <p className="av-page-hero__tagline" data-reveal>
              <SiteIcon name="spark" size={15} />
              {brandTagline}
            </p>
          </div>

          <aside className="av-glance av-glass" data-reveal>
            <div className="av-coverage__head">
              <span className="av-eyebrow">At a glance</span>
              <span className="av-badge av-badge--soft">
                <i className="av-badge__dot"></i>Independent
              </span>
            </div>
            <dl className="av-glance__list">
              {glance.map(([label, value]) => (
                <div key={label} className="av-glance__row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Introduction */}
      <section className="av-section av-about-intro" id="introduction">
        <div className="av-wrap">
          <div className="av-about-intro__grid">
            <div data-reveal>
              <span className="av-eyebrow">Introduction</span>
              <h2>Why AVERO exists.</h2>
            </div>
            <div className="av-about-intro__copy" data-reveal>
              <p>
                Businesses today have more tools and more data than ever, yet many still struggle to turn
                information into confident growth decisions. Research lives in one place, content in another,
                analytics somewhere else — and the thread connecting them is often a person trying to hold it all
                together.
              </p>
              <p>
                AVERO was created as an independent, multi-business platform: one place where research, market
                intelligence, organic growth strategy and business automation meet. It is designed for any
                ambitious business — not a single industry, and not one company’s workflow.
              </p>
              <p>
                <strong>MoonZee</strong> is the initial pilot workspace used to shape and test the platform. AVERO
                is not a MoonZee product; it is an independent platform built to serve many businesses, with
                MoonZee as its first proving ground.
              </p>
              <blockquote className="av-quote av-glass">
                <SiteIcon name="spark" size={18} />
                <p>{brandTagline}</p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="av-section av-section--tight av-mv-section">
        <div className="av-wrap">
          <div className="av-mv">
            <article className="av-mv__card av-glass" data-reveal>
              <span className="av-icon-tile av-icon-tile--lg">
                <SiteIcon name="target" size={22} />
              </span>
              <span className="av-eyebrow">Mission</span>
              <h2>Make intelligent growth accessible.</h2>
              <p>
                To help businesses turn research, market understanding and creative execution into durable
                organic growth — with AI handling the heavy lifting and people staying in control.
              </p>
            </article>
            <article className="av-mv__card av-glass" data-reveal>
              <span className="av-icon-tile av-icon-tile--lg">
                <SiteIcon name="globe" size={22} />
              </span>
              <span className="av-eyebrow">Vision</span>
              <h2>Intelligence-grade growth for every ambitious business.</h2>
              <p>
                A world where every ambitious business — not only those with large growth teams — can access
                intelligence-grade research, strategy and execution, across markets and languages.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Growth philosophy */}
      <section className="av-section av-philosophy" id="philosophy">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">Growth philosophy</span>
            <h2>What we believe about growth.</h2>
            <p className="av-lead">
              Six principles shape every module we design and every decision we make about what AVERO will — and
              will not — do.
            </p>
          </div>

          <div className="av-grid av-grid--3">
            {philosophy.map((item, index) => (
              <article key={item.title} className="av-pcard av-glass" data-reveal style={{ ["--reveal-delay" as string]: `${(index % 3) * 70}ms` }}>
                <div className="av-pcard__top">
                  <span className="av-icon-tile">
                    <SiteIcon name={item.icon} size={19} />
                  </span>
                  <span className="av-pcard__num">0{index + 1}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="av-section av-tech" id="technology">
        <div className="av-wrap">
          <div className="av-tech__grid">
            <div className="av-tech__copy" data-reveal>
              <span className="av-eyebrow">Technology</span>
              <h2>A modern foundation, built for flexibility.</h2>
              <p className="av-lead av-lead--left">
                AVERO is built as a modern web application with AI as a configurable layer — not a black box
                bolted on. The architecture is designed to let owners choose where data lives and which model
                provider, if any, is approved.
              </p>
              <ul className="av-tech__list">
                {technology.map(item => (
                  <li key={item.title}>
                    <span className="av-tech__icon">
                      <SiteIcon name={item.icon} size={17} />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.text}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="av-stack av-glass" data-reveal>
              <div className="av-stack__head">
                <span className="av-eyebrow">Current prototype foundations</span>
                <span className="av-live-dot"></span>
              </div>
              <div className="av-stack__core">
                <span className="av-stack__core-icon">
                  <SiteIcon name="layers" size={22} />
                </span>
                <div>
                  <strong>One workspace, many businesses</strong>
                  <small>Designed as an independent, multi-business platform.</small>
                </div>
              </div>
              <ul className="av-stack__tags">
                {stackTags.map(tag => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <p className="av-stack__foot">
                <SiteIcon name="info" size={14} />
                Stack details describe the current prototype. Production hardening is still ahead.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Autonomous intelligence vision */}
      <section className="av-section av-vision-section" id="autonomous-vision">
        <div className="av-wrap">
          <div className="av-global__panel av-vision" data-reveal>
            <div className="av-global__copy">
              <span className="av-badge av-badge--lime">
                <i className="av-badge__dot"></i>Autonomous intelligence vision
              </span>
              <h2>Autonomy, with a hand on the wheel.</h2>
              <p>
                We believe autonomous AI should expand judgment, not replace it. Our direction is a system of
                specialised agents that research, analyse, draft and monitor — then pause for human approval
                before anything meaningful happens.
              </p>
              <div className="av-guardrails">
                {guardrails.map(item => (
                  <div key={item.title} className="av-guardrail">
                    <span className="av-guardrail__icon">
                      <SiteIcon name={item.icon} size={16} />
                    </span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.text}</small>
                    </span>
                  </div>
                ))}
              </div>
              <p className="av-vision__status">
                <SiteIcon name="info" size={15} />
                <span>
                  <strong>Vision, not available today.</strong> AVERO is not an autonomous system: no agents are
                  running, monitoring or taking actions in the current prototype.
                </span>
              </p>
            </div>

            <div className="av-vision__art" aria-hidden="true">
              <span className="av-vision__orbit av-vision__orbit--one"></span>
              <span className="av-vision__orbit av-vision__orbit--two"></span>
              <span className="av-vision__core">
                <SiteIcon name="spark" size={30} />
              </span>
              <span className="av-vision__dot av-vision__dot--one"></span>
              <span className="av-vision__dot av-vision__dot--two"></span>
              <span className="av-vision__dot av-vision__dot--three"></span>
              <span className="av-vision__label av-vision__label--a">Research</span>
              <span className="av-vision__label av-vision__label--b">Analysis</span>
              <span className="av-vision__label av-vision__label--c">Human review</span>
            </div>
          </div>
        </div>
      </section>

      {/* Organic growth approach */}
      <section className="av-section av-approach" id="organic-approach">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">Organic growth approach</span>
            <h2>Earn attention. Then keep earning it.</h2>
            <p className="av-lead">
              AVERO’s approach to growth is deliberate rather than loud: understand first, create real value,
              then compound what works.
            </p>
          </div>

          <ol className="av-approach__list">
            {approachSteps.map((step, index) => (
              <li key={step.num} className="av-approach__item av-glass" data-reveal style={{ ["--reveal-delay" as string]: `${index * 60}ms` }}>
                <span className="av-approach__num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="av-disclaimer" data-reveal>
            <SiteIcon name="shield" size={17} />
            <p>
              No guarantees. Organic growth depends on many factors outside any tool’s control. AVERO will never
              promise traffic, followers, sales, conversions or viral outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Future development direction */}
      <section className="av-section av-roadmap-section" id="direction">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--split" data-reveal>
            <div>
              <span className="av-eyebrow">Future development direction</span>
              <h2>Where AVERO goes next.</h2>
            </div>
            <div className="av-section__aside">
              <p>
                The roadmap focuses on turning today’s prototype into a dependable, secure and genuinely
                intelligent platform. These are directions — not dated commitments.
              </p>
            </div>
          </div>

          <div className="av-grid av-grid--3">
            {roadmap.map((item, index) => (
              <article key={item.title} className="av-rcard av-glass" data-reveal style={{ ["--reveal-delay" as string]: `${(index % 3) * 70}ms` }}>
                <div className="av-rcard__top">
                  <span className="av-icon-tile">
                    <SiteIcon name={item.icon} size={19} />
                  </span>
                  <span className="av-badge av-badge--soft">
                    <i className="av-badge__dot"></i>Direction
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="av-note" data-reveal>
            <span className="av-note__icon">
              <SiteIcon name="info" size={17} />
            </span>
            <p>
              <strong>This is a direction, not a commitment.</strong> Priorities and sequence will evolve with
              owner and pilot feedback. No launch dates are promised.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="av-section av-cta-section">
        <div className="av-wrap">
          <div className="av-cta av-cta--light" data-reveal>
            <span className="av-badge av-badge--soft">
              <i className="av-badge__dot"></i>Independent by design
            </span>
            <h2>Built independently. Shaped openly.</h2>
            <p>Learn where AVERO is going, or see what already exists in the prototype workspace today.</p>
            <div className="av-cta__actions">
              <Link href="/growth" className="av-btn av-btn--dark av-btn--lg">
                Explore Growth Solutions
                <SiteIcon name="arrow" size={16} />
              </Link>
              <Link href="/workspace" className="av-btn av-btn--glass av-btn--lg">
                Open workspace preview
                <SiteIcon name="arrowUpRight" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
