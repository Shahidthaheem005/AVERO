import type { Metadata } from "next";
import Link from "next/link";
import { SiteIcon } from "@/components/site/SiteIcon";

const description =
  "AVERO Privacy Policy is pending and not yet published. This page is a clearly labelled placeholder.";

export const metadata: Metadata = {
  title: "Privacy Policy (Pending) · AVERO",
  description,
  robots: { index: false, follow: true },
  openGraph: {
    title: "Privacy Policy (Pending) · AVERO",
    description,
    siteName: "AVERO",
    type: "website"
  }
};

export default function PrivacyPage() {
  return (
    <>
      <section className="av-page-hero av-page-hero--center av-legal-hero">
        <div className="av-hero__aura av-hero__aura--page" aria-hidden="true">
          <span className="av-hero__ring av-hero__ring--one"></span>
          <span className="av-hero__glow av-hero__glow--lime"></span>
        </div>
        <div className="av-wrap">
          <div className="av-page-hero__center">
            <span className="av-pill" data-reveal>
              <span className="av-pill__dot"></span>
              Legal · Pending
            </span>
            <h1 data-reveal>Privacy Policy</h1>
            <p className="av-lead" data-reveal>
              This document has not been published yet. No privacy terms are in effect.
            </p>
          </div>
        </div>
      </section>

      <section className="av-section av-section--tight">
        <div className="av-wrap">
          <div className="av-legal av-glass" data-reveal>
            <div className="av-legal__head">
              <span className="av-icon-tile av-icon-tile--lg">
                <SiteIcon name="shield" size={22} />
              </span>
              <div>
                <h2>In preparation</h2>
                <span className="av-badge av-badge--pending">
                  <i className="av-badge__dot"></i>Pending review
                </span>
              </div>
            </div>
            <p>
              AVERO’s Privacy Policy is being prepared and has not been finalized or legally reviewed. This page
              exists only so that no link leads to a broken destination. It does not describe an active privacy
              commitment, and no terms are implied by this placeholder.
            </p>
            <p>
              When published, the Privacy Policy is expected to explain what data is collected, why it is
              processed, where it is stored, how long it is retained, which providers are involved and what
              choices and rights are available. The final document will be dated and versioned.
            </p>
            <p>
              Please note: the current workspace is a prototype using illustrative demo data. Production
              authentication and access control are not yet in place, so do not enter personal or sensitive
              information anywhere in the prototype.
            </p>
            <div className="av-legal__actions">
              <Link href="/" className="av-btn av-btn--dark">
                Back to home
                <SiteIcon name="arrow" size={15} />
              </Link>
              <Link href="/register" className="av-btn av-btn--glass">
                Create account (design preview)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
