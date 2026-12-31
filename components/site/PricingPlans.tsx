"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { SiteIcon } from "@/components/site/SiteIcon";
import { pricingPlans, type BillingPeriod } from "@/lib/site-data";

export function PricingPlans() {
  const [billing, setBilling] = useState<BillingPeriod>("monthly");
  const yearly = billing === "yearly";

  return (
    <div className="av-plans">
      <div className="av-plans__toolbar" data-reveal>
        <div
          className={`av-toggle${yearly ? " is-yearly" : ""}`}
          role="group"
          aria-label="Billing period (design preview)"
        >
          <span className="av-toggle__thumb" aria-hidden="true"></span>
          <button
            type="button"
            className={!yearly ? "is-active" : ""}
            aria-pressed={!yearly}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </button>
          <button
            type="button"
            className={yearly ? "is-active" : ""}
            aria-pressed={yearly}
            onClick={() => setBilling("yearly")}
          >
            Yearly
          </button>
        </div>
        <span className="av-plans__toolbar-note">
          <SiteIcon name="info" size={14} />
          Design preview — the billing toggle is not connected to any payment system.
        </span>
      </div>

      <div className="av-plans__grid">
        {pricingPlans.map((plan, index) => {
          const note = yearly ? plan.yearlyNote : plan.monthlyNote;
          return (
            <article
              key={plan.id}
              className={`av-plan av-glass${plan.featured ? " av-plan--featured" : ""}`}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
            >
              <div className="av-plan__head">
                <div>
                  <h2 className="av-plan__name">{plan.name}</h2>
                  <p className="av-plan__audience">{plan.audience}</p>
                </div>
                <span className={`av-badge ${plan.featured ? "av-badge--lime" : "av-badge--soft"}`}>
                  <i className="av-badge__dot"></i>
                  {plan.badge}
                </span>
              </div>

              <p className="av-plan__summary">{plan.summary}</p>

              <div className="av-plan__price-row">
                <div className="av-plan__price" aria-live="polite">
                  <span className="av-plan__currency">$</span>
                  <strong>{plan.price}</strong>
                  <span className="av-plan__period">
                    / month{yearly && plan.id !== "free" ? ", billed yearly" : ""}
                  </span>
                </div>
                <span className="av-plan__placeholder">Placeholder</span>
              </div>
              <p className="av-plan__bill">{note}</p>

              <Link
                href={plan.ctaHref}
                className={`av-btn av-btn--full av-btn--lg ${plan.featured ? "av-btn--lime" : "av-btn--dark"}`}
              >
                {plan.ctaLabel}
                <SiteIcon name="arrow" size={15} />
              </Link>
              <p className="av-plan__cta-note">Design preview · no payment collected</p>

              <div className="av-plan__features-head">Proposed inclusions</div>
              <ul className="av-plan__features">
                {plan.features.map(feature => (
                  <li key={feature}>
                    <span className="av-plan__check">
                      <SiteIcon name="check" size={12} />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <p className="av-plans__footnote" data-reveal>
        <SiteIcon name="info" size={15} />
        <span>
          All plans, prices and limits are proposed placeholders for design review. Nothing on this page is an
          offer, and no checkout, payment provider or subscription system is connected.
        </span>
      </p>
    </div>
  );
}
