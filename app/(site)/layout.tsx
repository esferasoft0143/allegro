import type { Viewport } from "next";
import { RawHtml, Scripts, Stylesheets } from "@/components/Html";

export const viewport: Viewport = { themeColor: "#07152e", width: "device-width", initialScale: 1, viewportFit: "cover" };

// Inner pages: same stylesheet set as the original theme's inner templates
// (catalog + contact rules are small and scoped, so they load on every inner page).
const css = ["hesper", "ae-home", "ae-inner", "ae-catalog", "ae-contact", "ae-theme-balance", "ae-pages"];

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <Stylesheets files={css} />
      </head>
      <body className="hesper-page ae-inner-page">
        <RawHtml html={'<div id="top"></div>__HEADER__'} />
        {children}
        <RawHtml html="__FOOTER__" />
        <Scripts files={["ae-home"]} />
      </body>
    </html>
  );
}
