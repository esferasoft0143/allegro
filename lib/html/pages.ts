// Inner page markup, ported from page-allegro-*.php with the current site's wording.
import { products, productHref } from "@/lib/products";
import { site } from "@/lib/site";
import { arrowRight, arrowUpRight } from "@/lib/html/chrome";

const pad = (n: number) => String(n).padStart(2, "0");
const svg = (d: string, w = "1.5") =>
  `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

export function innerHero(opts: { image: string; title: string; description: string; kicker?: string; crumbs?: { name: string; href: string }[] }) {
  const crumbs = opts.crumbs
    ? `<nav class="ae-breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${opts.crumbs
        .map((c, i, a) => (i === a.length - 1 ? `<li aria-current="page">${c.name}</li>` : `<li><a href="${c.href}">${c.name}</a></li>`))
        .join("")}</ol></nav>`
    : "";
  return `<div class="ae-inner-title ae-redesign-hero"><img class="ae-hero-photo" src="/images/${opts.image}.webp" alt="" decoding="async" fetchpriority="high"><div class="ae-wrap">${crumbs}<span class="ae-kicker">${opts.kicker ?? site.name}</span><h1>${opts.title}</h1><p class="ae-hero-description">${opts.description}</p></div></div>`;
}

export function ctaSection(kicker: string, heading: string, text: string) {
  return `<section class="ae-section ae-extra-cta"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">${kicker}</span><h2>${heading}</h2><p>${text}</p></div><a class="ae-button" href="/contact-us/">Contact our team ${arrowUpRight}</a></div></section>`;
}

export function supportSection(opts: { image: string; alt?: string; kicker: string; heading: string; intro: string; items: [string, string][] }) {
  const icons = [
    '<path d="M4 12h16M12 4v16"/><circle cx="12" cy="12" r="9"/>',
    '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="m8 12 3 3 5-6"/>',
    '<path d="M4 5h16v11H9l-5 4zM8 9h8M8 12h5"/>',
  ];
  const list = opts.items
    .map(([t, d], i) => `<article>${svg(icons[i % icons.length])}<div><h3>${t}</h3><p>${d}</p></div></article>`)
    .join("");
  return `<section class="ae-section ae-extra-support"><div class="ae-wrap ae-extra-split"><figure class="ae-extra-photo"><img loading="lazy" decoding="async" src="/images/${opts.image}-800.webp" srcset="/images/${opts.image}-800.webp 800w, /images/${opts.image}.webp 1600w" sizes="(max-width: 900px) 100vw, 50vw" alt="${opts.alt ?? ""}"></figure><div><div class="ae-heading"><span class="ae-kicker">${opts.kicker}</span><h2>${opts.heading}</h2><p>${opts.intro}</p></div><div class="ae-extra-list">${list}</div></div></div></section>`;
}

export function aboutHtml() {
  const steps: [string, string, string][] = [
    ['<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6m-3-3v6"/>', "Product Selection", "Product identification and selection based on application requirements."],
    ['<path d="M4 5h16v11H9l-5 4zM8 9h8m-8 3h5"/>', "Technical Consultation", "Technical consultations and design-in support."],
    ['<path d="m3 12 5-5 4 3 4-3 5 5-7 7-3-1-2-3-3-1zM12 10l-3 3 2 2 3-2"/>', "OEM Coordination", "Coordination with OEMs for engineering and application-specific requirements."],
    ['<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8"/>', "Testing &amp; Evaluation", "Assistance with product testing, evaluation and qualification."],
    ['<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 14l2 2 4-4"/>', "Technical Compliance", "Support for documentation and technical compliance."],
    ['<path d="M3 6h12v12H3zM15 10h4l3 4v4h-7M7 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6m12 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>', "Supply &amp; Support", "Supply-chain coordination and after-sales support."],
  ];
  const stepsHtml = steps
    .map(([d, t, p], i) => `<li><div class="ae-work-marker">${svg(d)}<span>${pad(i + 1)}</span></div><h3>${t}</h3><p>${p}</p></li>`)
    .join("");
  return `<main class="ae-home" id="main-content">${innerHero({ image: "about-space", title: "About Us", description: "Your trusted technology partner in Aerospace, Defence &amp; Space" })}
<section id="story" class="ae-section"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">About Us</span><h2>Your Trusted Technology Partner In Aerospace, Defence &amp; Space</h2></div><div class="ae-about"><div><p>Allegro Enterprises was established in 2014, initially as a consulting enterprise focused on serving the specialised requirements of the Aerospace and Defence industries. With a strong understanding of industry requirements, technical challenges and evolving technologies, the company set out to bridge the gap between advanced technology solutions and their practical implementation.</p><p>Building on our experience and understanding of the industry, we progressively expanded our business activities to include the sourcing, supply and representation of specialised products and technologies. This expansion enabled us to serve as a value-added technology partner, offering a wide range of products catering to the demanding requirements of Aerospace, Defence, Space, Industrial and Research sectors.</p><p>Today, Allegro Enterprises represents and works with established global technology manufacturers, bringing specialised products and innovative solutions to customers across India.</p><a class="ae-link" href="/contact-us/">Contact us ${arrowRight}</a></div><figure class="ae-photo"><img loading="lazy" decoding="async" src="/images/about-space.webp" srcset="/images/about-space-800.webp 800w, /images/about-space.webp 2000w" sizes="(max-width: 900px) 100vw, 50vw" alt="Illustrative satellite in space"><figcaption class="ae-since"><strong>2014</strong><span>Established</span></figcaption></figure></div></div></section>
<section id="process" class="ae-section"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">How We Work</span><h2>Our Approach</h2><p>At Allegro Enterprises, we believe that supplying a product is only one part of delivering a complete solution. Our approach goes beyond conventional distribution by providing technical assistance and application-oriented support throughout the customer engagement cycle.</p><p>We work closely with our customers and technology partners in areas such as:</p></div><ol class="ae-work-steps">${stepsHtml}</ol></div></section>
<section id="vision-mission" class="ae-section"><div class="ae-wrap"><div class="ae-heading"><h2>Our Vision &amp; Mission</h2></div><div class="ae-grid"><article class="ae-card"><svg class="ae-detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6"/></svg><h3>Our Vision</h3><p>To emerge as a trusted and recognised technology partner in India by bringing advanced global technologies, specialised products and innovative engineering solutions to the Aerospace, Defence, Space and Industrial sectors.</p></article><article class="ae-card"><svg class="ae-detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M12 2v4m0 12v4M2 12h4m12 0h4M12 5a7 7 0 1 0 0 14 7 7 0 1 0 0-14M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4"/></svg><h3>Our Mission</h3><p>To understand the evolving technological requirements of our customers and connect them with the right products, technologies and expertise. We are committed to building long-term relationships with our customers and OEM partners through technical competence, product reliability, responsive service and a strong commitment to quality.</p></article></div><p class="ae-statement">Allegro Enterprises – Connecting Global Technologies with Indian Engineering Excellence.</p></div></section>
</main>`;
}

export function productsHtml() {
  const cards = products
    .map(
      (p, i) =>
        `<article class="ae-card ae-product"><a class="ae-card-link" href="${productHref(p)}" aria-label="${p.title}"></a><div class="ae-graphic" aria-hidden="true"><img class="ae-product-photo" loading="lazy" decoding="async" src="/images/${p.image}-800.webp" alt=""></div><div class="ae-product-copy"><span class="ae-item-number" aria-hidden="true">${pad(i + 1)}</span><h3><a href="${productHref(p)}">${p.title}</a></h3><p>${p.summary}${p.extra ? " " + p.extra : ""}</p></div></article>`,
    )
    .join("");
  return `<main class="ae-home" id="main-content">${innerHero({ image: "industry-6", title: "Products", description: "Advanced electronic components, precision sensors and specialised engineering products" })}
<section id="experience" class="ae-section"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">Products</span><h2>Our Product Portfolio</h2><p>Our portfolio encompasses a broad range of advanced electronic components, precision sensors, instrumentation and specialised engineering products, including:</p></div><div class="ae-grid ae-product-grid">${cards}</div></div></section>
${supportSection({ image: "testing", kicker: "Technical Expertise", heading: "Beyond Product Supply", intro: "We work with established global technology manufacturers to help customers identify suitable products for demanding applications.", items: [["Application-Led Selection", "Identify components and measurement systems based on technical and operational requirements."], ["Testing &amp; Qualification", "Coordinate product evaluation, documentation and qualification with technology partners."], ["Supply &amp; Ongoing Support", "Support supply-chain coordination and after-sales requirements."]] })}
${ctaSection("Work With Allegro", "Find The Right Technology For Your Application", "Share your product requirements with our team for application-oriented technical assistance.")}
</main>`;
}

export const industriesFull: [string, string, string][] = [
  ["Aerospace", "services-industry-1", "Aerospace"],
  ["Defence", "services-defence", "Defence"],
  ["Space And Satellite Systems", "services-industry-3", "Space and Satellite Systems"],
  ["Industrial Automation", "services-industry-4", "Industrial Automation"],
  ["Research And Development Institutions", "services-industry-5", "Research and Development Institutions"],
  ["Electronics And Semiconductor Industries", "services-industry-6", "Electronics and Semiconductor Industries"],
];

export function servicesHtml() {
  const cards = industriesFull
    .map(([t, img, alt], i) => `<article class="ae-card ae-domain"><span class="ae-item-number" aria-hidden="true">${pad(i + 1)}</span><img class="ae-domain-photo" loading="lazy" decoding="async" src="/images/${img}-800.webp" alt="${alt}"><h3>${t}</h3></article>`)
    .join("");
  return `<main class="ae-home" id="main-content">${innerHero({ image: "industry-1", title: "Services", description: "Technology solutions for mission-critical industries" })}
<section id="capabilities" class="ae-section"><div class="ae-wrap"><div class="ae-heading"><span class="ae-kicker">Services</span><h2>Industries We Serve</h2><p>Our solutions cater to organisations operating in technology-intensive and mission-critical sectors, including:</p></div><div class="ae-grid">${cards}</div></div></section>
${supportSection({ image: "industry-5", kicker: "Technical Expertise", heading: "Engineering Support Across Industries", intro: "Our approach goes beyond conventional distribution, connecting customer requirements with global technology capabilities.", items: [["Technical Consultation", "Understand application requirements and assist with product selection and design-in support."], ["OEM Coordination", "Work with technology partners on engineering and application-specific requirements."], ["Evaluation &amp; Compliance", "Assist with testing, qualification, documentation and technical compliance."]] })}
${ctaSection("Work With Allegro", "Let’s Discuss Your Requirements", "Connect with our team to explore suitable technology solutions for your industry.")}
</main>`;
}

export function contactHtml() {
  const tel = site.phone.replace(/[^0-9+]/g, "");
  return `<main class="ae-home ae-contact-page" id="main-content">
<div class="ae-inner-title ae-redesign-hero ae-contact-hero"><img class="ae-hero-photo" src="/images/avionics.webp" alt="" decoding="async" fetchpriority="high"><div class="ae-wrap"><span class="ae-kicker">${site.name}</span><h1>Contact Us</h1><p class="ae-hero-description">Connect with our team to discuss your product, technology and engineering requirements.</p></div></div>
<section class="ae-section ae-contact-office" id="book"><div class="ae-wrap ae-contact-layout">
<div class="ae-contact-copy"><div class="ae-heading"><span class="ae-kicker">Get In Touch</span><h2>Let's Discuss Your Requirements</h2><p>Whether you are exploring specialised products or seeking technical support, connect with our team to identify the right technology for your application.</p></div>
<div class="ae-contact-methods">
<a href="mailto:${site.email}" class="ae-contact-method">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}<span><small>Email Us</small><strong>${site.email}</strong></span><svg class="ae-contact-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></a>
<a href="tel:${tel}" class="ae-contact-method">${svg('<path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"/>')}<span><small>Call Us</small><strong>${site.phone}</strong></span><svg class="ae-contact-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></a>
</div></div>
<article class="ae-contact-location"><div class="ae-contact-location-top">${svg('<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>', "1.4")}<span class="ae-kicker">Our Office</span></div><h3>Chandigarh</h3><address><strong>${site.name}</strong><br>4th FLOOR, SCO 32-34,<br>Idea Coworking, SECTOR 17 C,<br>Chandigarh, 160017</address><a class="ae-button" href="https://www.google.com/maps/search/?api=1&amp;query=Idea+Coworking+SCO+32-34+Sector+17C+Chandigarh+160017" target="_blank" rel="noopener noreferrer">Get Directions <svg class="ae-home-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg></a></article>
</div></section>
</main>`;
}
