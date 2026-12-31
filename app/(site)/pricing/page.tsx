import type { Metadata } from "next";
import Link from "next/link";
import { PricingPlans } from "@/components/site/PricingPlans";
import { SiteIcon } from "@/components/site/SiteIcon";
import { comparisonGroups, pricingFaqs } from "@/lib/site-data";

const description =
  "Explore AVERO's proposed Free, Pro and Business plans. All prices, limits and commercial terms are clearly labelled placeholders pending final approval.";

export const metadata: Metadata = {
  title: "Pricing (Proposed) · AVERO",
  description,
  openGraph: {
    title: "Pricing (Proposed) · AVERO",
    description,
    siteName: "AVERO",
    type: "website"
  }
};

function FeatureCell({ value }: { value: string }) {
  const lowered = value.toLowerCase();

  if (lowered === "yes") {
    return (
      <span className="av-table__yes">
        <span className="av-table__check">
          <SiteIcon name="check" size={12} />
        </span>
        Included
      </span>
    );
  }
  if (lowered === "no") {
    return (
      <span className="av-table__no" aria-label="Not included">
        —
      </span>
    );
  }
  if (lowered === "roadmap") {
    return <span className="av-tag av-tag--roadmap">Roadmap</span>;
  }
  if (lowered === "planned") {
    return <span className="av-tag av-tag--pending">Planned</span>;
  }
  if (lowered === "tbd") {
    return <span className="av-tag av-tag--pending">TBD</span>;
  }
  return <span className="av-table__text">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <section className="av-page-hero av-page-hero--center">
        <div className="av-hero__aura av-hero__aura--page" aria-hidden="true">
          <span className="av-hero__ring av-hero__ring--one"></span>
          <span className="av-hero__ring av-hero__ring--two"></span>
          <span className="av-hero__glow av-hero__glow--lime"></span>
        </div>
        <div className="av-wrap">
          <div className="av-page-hero__center">
            <span className="av-pill" data-reveal>
              <span className="av-pill__dot"></span>
              Pricing · proposed
            </span>
            <h1 data-reveal>Simple plans, still taking shape.</h1>
            <p className="av-lead" data-reveal>
              AVERO’s commercial model is not final. Explore the proposed structure below — every price, limit and
              inclusion is a placeholder for owner review, and no payment or subscription is connected.
            </p>
            <div className="av-hero__points av-hero__points--center" data-reveal>
              <span>
                <SiteIcon name="check" size={14} />
                No checkout connected
              </span>
              <span>
                <SiteIcon name="check" size={14} />
                No card details requested
              </span>
              <span>
                <SiteIcon name="check" size={14} />
                Final terms pending approval
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="av-section av-section--plans">
        <div className="av-wrap">
          <PricingPlans />
        </div>
      </section>

      <section className="av-section av-compare" id="compare">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">Compare plans</span>
            <h2>Proposed feature comparison.</h2>
            <p className="av-lead">
              A side-by-side view of what each proposed plan could include. Cells marked TBD, Planned or Roadmap
              are placeholders, not commitments.
            </p>
          </div>

          <div className="av-table-wrap av-glass" data-reveal>
            <p className="av-table__scroll-hint">
              <SiteIcon name="info" size={13} />
              Swipe or scroll horizontally to compare all plans on smaller screens.
            </p>
            <div className="av-table-scroll" tabIndex={0} role="region" aria-label="Proposed plan comparison table">
              <table className="av-table">
                <caption className="av-sr-only">
                  Proposed feature comparison of the Free, Pro and Business plans
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Capability</th>
                    <th scope="col">
                      Free<small>Proposed</small>
                    </th>
                    <th scope="col" className="av-table__pro">
                      Pro<small>Proposed focus</small>
                    </th>
                    <th scope="col">
                      Business<small>Proposed</small>
                    </th>
                  </tr>
                </thead>
                {comparisonGroups.map(group => (
                  <tbody key={group.title}>
                    <tr className="av-table__group">
                      <th colSpan={4} scope="colgroup">
                        {group.title}
                      </th>
                    </tr>
                    {group.rows.map(row => (
                      <tr key={row.feature}>
                        <th scope="row">{row.feature}</th>
                        <td>
                          <FeatureCell value={row.free} />
                        </td>
                        <td className="av-table__pro">
                          <FeatureCell value={row.pro} />
                        </td>
                        <td>
                          <FeatureCell value={row.business} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </div>

          <p className="av-compare__note" data-reveal>
            <SiteIcon name="info" size={14} />
            “Overview &amp; core modules” refers to the existing prototype workspace, which currently uses
            illustrative demo data and has no live integrations. Human approval gates are a design principle, not
            a shipped billing feature.
          </p>
        </div>
      </section>

      <section className="av-section av-faq-section" id="faq">
        <div className="av-wrap">
          <div className="av-section__head av-section__head--center" data-reveal>
            <span className="av-eyebrow">Frequently asked questions</span>
            <h2>Questions about the proposed plans.</h2>
            <p className="av-lead">
              Straight answers about what exists today — and what is still undecided.
            </p>
          </div>

          <div className="av-faqs">
            {pricingFaqs.map((faq, index) => (
              <details key={faq.question} className="av-faq av-glass" data-reveal style={{ ["--reveal-delay" as string]: `${Math.min(index, 3) * 50}ms` }}>
                <summary>
                  <span className="av-faq__q">{faq.question}</span>
                  <span className="av-faq__icon" aria-hidden="true">
                    <SiteIcon name="plus" size={16} />
                  </span>
                </summary>
                <div className="av-faq__body">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="av-section av-cta-section">
        <div className="av-wrap">
          <div className="av-cta av-cta--light" data-reveal>
            <span className="av-badge av-badge--soft">
              <i className="av-badge__dot"></i>Explore first
            </span>
            <h2>Still deciding? Start by exploring.</h2>
            <p>
              The workspace preview is open today, and the growth solutions map shows what AVERO is building
              toward. Commercial plans will be announced only after they are finalized.
            </p>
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
