import { RawHtml } from "@/components/Html";
import { innerHero } from "@/lib/html/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Page not found | Allegro Enterprises",
  description: "The page you were looking for could not be found.",
  path: "/page-not-found/",
  noindex: true,
});

export default function Page() {
  return (
    <RawHtml
      html={`<main class="ae-home" id="main-content">${innerHero({ image: "contact-starfield", kicker: "Error 404", title: "Lost In Orbit", description: "The page you were looking for doesn’t exist. Try one of these instead." })}<section class="ae-section ae-extra-cta"><div class="ae-wrap"><div class="ae-heading"><h2>Continue Exploring</h2></div><p class="ae-404-links"><a class="ae-button" href="/">Home</a> <a class="ae-button" href="/products/">Products</a> <a class="ae-button" href="/contact-us/">Contact us</a></p></div></section></main>`}
    />
  );
}
