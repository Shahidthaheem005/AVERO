import Link from "next/link";
import { SiteLogo } from "@/components/site/SiteLogo";
import { brandDescription, brandTagline, growthCategories, siteNav } from "@/lib/site-data";

export function PublicFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="av-footer">
      <div className="av-footer__aura" aria-hidden="true">
        <span className="av-footer__ring av-footer__ring--one"></span>
        <span className="av-footer__ring av-footer__ring--two"></span>
      </div>
      <div className="av-wrap">
        <div className="av-footer__grid">
          <div className="av-footer__brand">
            <Link href="/" aria-label="AVERO — home" className="av-footer__logo">
              <SiteLogo tone="light" />
            </Link>
            <p className="av-footer__tagline">{brandTagline}</p>
            <p className="av-footer__desc">{brandDescription}</p>
          </div>

          <nav className="av-footer__col" aria-label="Explore AVERO">
            <h2 className="av-footer__title">Explore</h2>
            <ul>
              {siteNav.map(item => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/workspace">
                  Workspace preview
                  <span className="av-tag av-tag--prototype">Prototype</span>
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="av-footer__col" aria-label="Growth solutions">
            <h2 className="av-footer__title">Growth Solutions</h2>
            <ul>
              {growthCategories.map(category => (
                <li key={category.id}>
                  <Link href={`/growth#${category.id}`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="av-footer__col" aria-label="Account and legal">
            <h2 className="av-footer__title">Account</h2>
            <ul>
              <li>
                <Link href="/login">Log in</Link>
              </li>
              <li>
                <Link href="/register">Get Started</Link>
              </li>
            </ul>
            <h2 className="av-footer__title av-footer__title--second">Legal</h2>
            <ul>
              <li>
                <Link href="/terms">
                  Terms of Service
                  <span className="av-tag av-tag--pending" title="Pending — legal terms are not published yet">
                    Pending
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/privacy">
                  Privacy Policy
                  <span className="av-tag av-tag--pending" title="Pending — privacy policy is not published yet">
                    Pending
                  </span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="av-footer__bottom">
          <p>© {year} AVERO. All rights reserved.</p>
          <p className="av-footer__note">
            Independent AI Growth &amp; Intelligence Platform · Prototype previews use illustrative demo data.
          </p>
        </div>
      </div>
    </footer>
  );
}
