"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteIcon } from "@/components/site/SiteIcon";
import { SiteLogo } from "@/components/site/SiteLogo";
import { siteNav } from "@/lib/site-data";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicNav() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <a className="av-skip" href="#main">
        Skip to content
      </a>
      <header className={`av-nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <div className="av-nav__bar">
          <Link href="/" className="av-nav__brand" aria-label="AVERO — home" onClick={closeMenu}>
            <SiteLogo />
          </Link>

          <nav className="av-nav__links" aria-label="Primary">
            {siteNav.map(item => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`av-nav__link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="av-nav__actions">
            <Link href="/login" className="av-nav__login">
              Log in
            </Link>
            <Link href="/register" className="av-btn av-btn--dark av-btn--sm av-nav__cta">
              <span className="av-btn__dot" aria-hidden="true"></span>
              Get Started
            </Link>
            <button
              type="button"
              className="av-nav__toggle"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              aria-controls="av-mobile-menu"
              onClick={() => setOpen(value => !value)}
            >
              <SiteIcon name={open ? "close" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="av-mobile-menu"
        className={`av-mobile${open ? " is-open" : ""}`}
        inert={!open}
        aria-hidden={!open}
        onClick={event => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
      >
        <div className="av-mobile__inner">
          <nav className="av-mobile__links" aria-label="Mobile primary">
            {siteNav.map((item, index) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`av-mobile__link${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                  style={{ transitionDelay: open ? `${60 + index * 35}ms` : "0ms" }}
                >
                  <span className="av-mobile__index">0{index + 1}</span>
                  <span>{item.label}</span>
                  <SiteIcon name="arrowUpRight" size={18} />
                </Link>
              );
            })}
          </nav>
          <div className="av-mobile__actions">
            <Link href="/login" className="av-btn av-btn--glass" onClick={closeMenu}>
              Log in
            </Link>
            <Link href="/register" className="av-btn av-btn--dark" onClick={closeMenu}>
              <span className="av-btn__dot" aria-hidden="true"></span>
              Get Started
            </Link>
          </div>
          <p className="av-mobile__note">Independent AI Growth &amp; Intelligence Platform</p>
        </div>
      </div>
    </>
  );
}
