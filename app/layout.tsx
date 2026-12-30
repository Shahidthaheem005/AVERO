import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://avero.sperialhq.com").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AVERO · Growth intelligence",
  description: "AVERO is a local-first growth intelligence platform prototype for MoonZee.",
  applicationName: "AVERO",
  icons: {
    icon: [{ url: "/assets/favicon.png", type: "image/png" }]
  },
  openGraph: {
    title: "AVERO · Growth intelligence",
    description: "AVERO is a local-first growth intelligence platform prototype for MoonZee.",
    siteName: "AVERO",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e9ecef"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div id="app">{children}</div>
      </body>
    </html>
  );
}
