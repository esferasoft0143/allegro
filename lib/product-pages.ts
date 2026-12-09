// Product category page content. Only statements supported by Allegro's current site are used;
// fuller copy for each category should be reviewed by Allegro before launch.
import { products, productHref, type Product } from "@/lib/products";
import { site } from "@/lib/site";
import { arrowUpRight } from "@/lib/html/chrome";
import { ctaSection, innerHero, supportSection } from "@/lib/html/pages";

type Detail = {
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  applications?: [string, string][];
  faqs?: { q: string; a: string }[];
};

const details: Record<string, Detail> = {
  "space-grade-radiation-hardened-electronics": {
    seoTitle: "Space-Grade & Radiation-Hardened Electronics | Allegro",
    seoDescription:
      "Source space-grade and radiation-hardened electronics in India, including space-qualified parts from STMicroelectronics, with selection and qualification support.",
    intro: [
      "Components and solutions designed for demanding space and defence applications, including space-qualified active parts from STMicroelectronics.",
      "Electronics on satellites, launch vehicles and defence platforms must keep working under radiation, wide temperature swings and vibration — and in orbit they usually cannot be repaired. Space-grade and radiation-hardened components are designed and screened for these conditions, and are supplied with the qualification data and traceability that programme reviews require.",
      "Allegro Enterprises helps space and satellite teams in India source space-grade and radiation-hardened electronics and review qualification requirements, working with our technology partners from product selection through documentation and supply.",
    ],
    applications: [
      ["Space And Satellite Systems", "Electronics for satellites and spacecraft subsystems where radiation tolerance and qualification are essential."],
      ["Defence", "Components for defence programmes that need high reliability, traceability and documented evaluation."],
      ["Aerospace", "Parts for aerospace electronics operating in demanding environmental conditions."],
      ["Research And Development Institutions", "Support for research and test programmes evaluating space-qualified technologies."],
    ],
    faqs: [
      {
        q: "Do you supply space-qualified components in India?",
        a: "Yes. Allegro Enterprises works with established global technology manufacturers, including STMicroelectronics for space-qualified active parts, to bring space-grade and radiation-hardened electronics to customers across India.",
      },
      {
        q: "Can you help with testing, qualification and documentation?",
        a: "Yes. We coordinate product evaluation, testing, documentation and qualification with our technology partners, in line with applicable customer and industry requirements.",
      },
      {
        q: "How do I request a quote or a technical discussion?",
        a: `Share your requirement with our team at ${site.email} or call ${site.phone} (Monday to Friday, 10 AM to 6 PM). We will help identify suitable products for your application.`,
      },
    ],
  },
};

function fallbackDetail(p: Product): Detail {
  return {
    seoTitle: `${p.title} | Allegro Enterprises`,
    seoDescription: `${p.summary} Supplied in India by Allegro Enterprises for aerospace, defence and space applications.`.slice(0, 158),
    intro: [
      `${p.summary}${p.extra ? " " + p.extra : ""}`,
      `Allegro Enterprises works with established global technology manufacturers to help customers identify suitable products for demanding applications, with technical support from selection through supply.`,
    ],
  };
}

export const getDetail = (p: Product): Detail => details[p.slug] ?? fallbackDetail(p);

export function productPageHtml(p: Product): string {
  const d = getDetail(p);
  const intro = d.intro.map((t) => `<p>${t}</p>`).join("");
  const apps = d.applications
    ? `<section class="ae-section ae-applications"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">Applications</span><h2>Where These Products Are Used</h2></div><div class="ae-grid">${d.applications
        .map(([t, s]) => `<article class="ae-card"><h3>${t}</h3><p>${s}</p></article>`)
        .join("")}</div></div></section>`
    : "";
  const faq = d.faqs
    ? `<section class="ae-section ae-faq"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">FAQ</span><h2>Frequently Asked Questions</h2></div><div class="ae-faq-list">${d.faqs
        .map((f) => `<details><summary>${f.q}</summary><p>${f.a}</p></details>`)
        .join("")}</div></div></section>`
    : "";
  const related = products
    .filter((x) => x.slug !== p.slug)
    .slice(0, 3)
    .map(
      (x) =>
        `<article class="ae-card ae-product"><a class="ae-card-link" href="${productHref(x)}" aria-label="${x.title}"></a><div class="ae-graphic" aria-hidden="true"><img class="ae-product-photo" loading="lazy" decoding="async" src="/images/${x.image}-800.webp" alt=""></div><div class="ae-product-copy"><h3><a href="${productHref(x)}">${x.title}</a></h3><p>${x.summary}</p></div></article>`,
    )
    .join("");

  return `<main class="ae-home ae-product-page" id="main-content">${innerHero({
    image: p.image,
    kicker: "Products",
    title: p.title,
    description: p.summary,
    crumbs: [
      { name: "Products", href: "/products/" },
      { name: p.title, href: productHref(p) },
    ],
  })}
<section id="overview" class="ae-section"><div class="ae-wrap ae-extra-split"><div><div class="ae-heading"><span class="ae-kicker">Overview</span><h2>${p.title} For Mission-Critical Applications</h2></div>${intro}<a class="ae-button" href="/contact-us/">Discuss your requirement ${arrowUpRight}</a></div><figure class="ae-extra-photo"><img decoding="async" src="/images/${p.image}-800.webp" srcset="/images/${p.image}-800.webp 800w, /images/${p.image}.webp 1600w" sizes="(max-width: 900px) 100vw, 50vw" alt="${p.alt}"></figure></div></section>
${apps}
${supportSection({ image: "testing", kicker: "How We Support You", heading: "Beyond Product Supply", intro: "We work with established global technology manufacturers to help customers identify suitable products for demanding applications.", items: [["Application-Led Selection", "Identify components and measurement systems based on technical and operational requirements."], ["Testing &amp; Qualification", "Coordinate product evaluation, documentation and qualification with technology partners."], ["Supply &amp; Ongoing Support", "Support supply-chain coordination and after-sales requirements."]] })}
${faq}
<section class="ae-section ae-related"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">Explore More</span><h2>Related Product Categories</h2></div><div class="ae-grid ae-product-grid">${related}</div></div></section>
${ctaSection("Work With Allegro", "Find The Right Technology For Your Application", "Share your product requirements with our team for application-oriented technical assistance.")}
</main>`;
}
