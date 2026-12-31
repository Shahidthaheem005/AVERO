import type { ReactNode } from "react";
import "../site.css";
import { PublicFooter } from "@/components/site/PublicFooter";
import { PublicNav } from "@/components/site/PublicNav";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="av-site">
      <PublicNav />
      <RevealOnScroll />
      <main id="main" className="av-main">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
