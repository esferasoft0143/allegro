// Shared header and footer markup, ported 1:1 from the original WordPress theme
// (template-parts/header.php and footer.php) so the existing CSS and scripts apply unchanged.
import { site } from "@/lib/site";

const arrowUpRight =
  '<svg class="ae-home-arrow" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M7 6h11v11"/></svg>';
export const arrowRight =
  '<svg class="ae-home-arrow" aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
export { arrowUpRight };

export const nav = [
  { label: "About us", href: "/about-us/" },
  { label: "Products", href: "/products/" },
  { label: "Services", href: "/services/" },
];

export function headerHtml(): string {
  const desktop = nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join("");
  const mobile = [...nav, { label: "Contact us", href: "/contact-us/" }]
    .map(
      (n, i) =>
        `<a href="${n.href}"><small>${String(i + 1).padStart(2, "0")}</small>${n.label}<span aria-hidden="true">${arrowUpRight}</span></a>`,
    )
    .join("");
  return `<header class="top">
<button type="button" class="ae-menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="ae-mobile-nav"><span class="ae-menu-glyph" aria-hidden="true"><i></i><i></i></span></button>
<a class="mark" href="/" aria-label="${site.name} home"><img class="ae-brand-logo" src="/images/ae-header-footer-logo.webp" alt="${site.name} logo" width="397" height="375"/><span class="ae-header-wordmark" aria-hidden="true">ALLEGRO</span></a>
<nav class="l ae-desktop-nav" aria-label="Primary navigation">${desktop}</nav>
<div class="r"><a class="cta" href="/contact-us/">Contact us ${arrowUpRight}</a></div>
<nav id="ae-mobile-nav" class="ae-mobile-nav" aria-label="Primary navigation" inert aria-hidden="true" data-lenis-prevent>${mobile}</nav>
</header>`;
}

export function footerHtml(): string {
  const year = new Date().getFullYear();
  return `<footer class="ae-footer ae-footer-compact">
<div class="ae-wrap">
<div class="ae-footer-main">
<a class="ae-footer-brand" href="/"><img class="ae-footer-logo" src="/images/ae-header-footer-logo.webp" alt="${site.name}" width="397" height="375" loading="lazy"><span><span class="ae-footer-brand-name">${site.name}</span><small>Space · Defence · Avionics</small></span></a>
<nav class="ae-footer-nav" aria-label="Footer navigation"><a href="/about-us/">About us</a><a href="/services/">Services</a><a href="/products/">Products</a><a href="/contact-us/">Contact us</a></nav>
</div>
<div class="ae-bottom ae-footer-bottom">
<span>© ${year} ${site.name}</span>
<a class="ae-footer-back" href="#top">Back to top <svg class="ae-home-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20V5m-6 6 6-6 6 6"/></svg></a>
</div>
</div>
</footer>`;
}
