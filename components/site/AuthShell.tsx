import type { ReactNode } from "react";
import Link from "next/link";
import { SiteIcon } from "@/components/site/SiteIcon";
import { SiteLogo } from "@/components/site/SiteLogo";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <section className="av-auth">
      <div className="av-auth__bg" aria-hidden="true">
        <span className="av-auth__orb av-auth__orb--lime"></span>
        <span className="av-auth__orb av-auth__orb--blue"></span>
        <span className="av-auth__orb av-auth__orb--white"></span>
        <span className="av-auth__ring av-auth__ring--one"></span>
        <span className="av-auth__ring av-auth__ring--two"></span>
        <span className="av-auth__dots"></span>
      </div>

      <div className="av-wrap av-auth__wrap">
        <div className="av-auth__panel" data-reveal>
          <aside className="av-auth__brand">
            <span className="av-auth__orbit" aria-hidden="true"></span>
            <Link href="/" className="av-auth__logo" aria-label="AVERO — home">
              <SiteLogo tone="light" />
            </Link>

            <div className="av-auth__brand-body">
              <span className="av-badge av-badge--lime">
                <i className="av-badge__dot"></i>Design preview
              </span>
              <h2>
                Intelligence That Drives <span>Growth.</span>
              </h2>
              <p>
                Research, market intelligence, organic growth strategy and automation — together in one
                considered workspace.
              </p>
              <ul className="av-auth__points">
                <li>
                  <span>
                    <SiteIcon name="research" size={15} />
                  </span>
                  Research &amp; market understanding
                </li>
                <li>
                  <span>
                    <SiteIcon name="growth" size={15} />
                  </span>
                  Organic growth planning
                </li>
                <li>
                  <span>
                    <SiteIcon name="shield" size={15} />
                  </span>
                  Human oversight by design
                </li>
              </ul>
            </div>

            <div className="av-auth__brand-foot">
              <SiteIcon name="info" size={15} />
              <p>
                Authentication is not connected yet. This screen is a design preview — nothing you type is sent
                or stored, and no account is created.
              </p>
            </div>
          </aside>

          <div className="av-auth__form">{children}</div>
        </div>

        <p className="av-auth__back">
          <Link href="/">
            <SiteIcon name="arrowLeft" size={14} />
            Back to home
          </Link>
        </p>
      </div>
    </section>
  );
}
