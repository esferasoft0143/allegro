import type { Viewport } from "next";
import { Scripts, Stylesheets } from "@/components/Html";

export const viewport: Viewport = { themeColor: "#07152e", width: "device-width", initialScale: 1, viewportFit: "cover" };

// Homepage: cinematic scroll film + reference sections. Same stylesheet and script order as the original theme.
const css = ["hesper", "ae-home", "ae-cinematic", "ae-section-motion", "ae-theme-balance", "ae-reference-sections"];
const js = [
  "ae-carousel-wheel",
  "ae-home",
  "ae-section-motion",
  "ae-reference-gsap",
  "ae-reference-scrolltrigger",
  "ae-reference-sections",
  "lenis.min",
  "hesper-app",
  "hesper-engine",
];

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <Stylesheets files={css} />
        <link rel="preload" href="/frames/d/001.webp?v=1" as="image" media="(pointer: fine)" />
        <link rel="preload" href="/frames/m/001.webp?v=1" as="image" media="(pointer: coarse)" />
      </head>
      <body className="loading hesper-page">
        {children}
        <Scripts files={js} />
      </body>
    </html>
  );
}
