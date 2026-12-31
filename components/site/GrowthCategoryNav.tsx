"use client";

import { useEffect, useState } from "react";
import { SiteIcon } from "@/components/site/SiteIcon";

export interface CategoryNavItem {
  id: string;
  label: string;
  icon: string;
}

export function GrowthCategoryNav({ items }: { items: CategoryNavItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map(item => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0, 0.08, 0.25, 0.5] }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="av-catnav">
      <div className="av-wrap">
        <nav className="av-catnav__track" aria-label="Growth solution categories">
          {items.map(item => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`av-catnav__link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActive(item.id)}
              >
                <SiteIcon name={item.icon} size={14} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
