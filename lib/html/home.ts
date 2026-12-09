// Homepage markup, ported from page-hesper.php + template-parts (home-industries, home-portfolio,
// home-partners, cinematic-prelude). Content is the current site's wording.
import { site } from "@/lib/site";
import { products, productHref } from "@/lib/products";
import { arrowRight, arrowUpRight } from "@/lib/html/chrome";

const pad = (n: number) => String(n).padStart(2, "0");

const beats = [
  { from: 5, to: 84, side: "", cap: "01 / About us", h: "Technical Expertise. Trusted Solutions." },
  { from: 86, to: 131, side: " right", cap: "02 / Products", h: "High Reliability. <br> Wide Capabilities." },
  { from: 134, to: 201, side: "", cap: "03 / Expertise", h: "Solutions For <br> Complex Needs." },
  { from: 204, to: 244, side: "", cap: "04 / Process", h: "From Planning <br> To Delivery." },
  { from: 247, to: 298, side: " right", cap: "05 / Quality", h: "Quality In <br> Every Delivery." },
];

const chapters = ["01 / About", "02 / Products", "03 / Expertise", "04 / Process", "05 / Quality"];

const industries = [
  {
    title: "Aerospace",
    desc: "Allegro helps aerospace teams select electronic components, precision sensors and bonding materials for their applications.",
    img: "services-industry-1",
    alt: "Commercial aircraft in an aerospace hangar",
  },
  {
    title: "Defence",
    desc: "We work with customers and manufacturers to coordinate technical evaluation, testing and documentation for defence projects.",
    img: "defence",
    alt: "Fighter aircraft above the clouds",
  },
  {
    title: "Space And Satellite Systems",
    desc: "We help space and satellite teams source space-grade and radiation-hardened electronics and review qualification requirements.",
    img: "services-industry-3",
    alt: "Satellite being assembled in a clean room",
  },
];

const strengths = [
  ["Industry Experience", "Since 2014, we have developed an understanding of the specialised requirements of the Aerospace and Defence sectors."],
  ["Global Technology Access", "Our associations with international OEMs provide access to advanced products, technologies and specialised engineering capabilities."],
  ["Technical Understanding", "We focus on understanding customer applications and technical requirements before recommending suitable products and solutions."],
  ["Application-Oriented Approach", "Our emphasis is on providing solutions that address actual engineering and operational requirements rather than merely supplying products."],
  ["Customer-Focused Service", "We believe in building long-term relationships through responsive communication, technical coordination and dependable support."],
  ["Commitment To Quality", "We recognise the importance of product reliability, traceability and compliance in mission-critical applications."],
];

const partners = [
  { name: "ISRO", img: "partner-isro" },
  { name: "CSIR", img: "partner-csir" },
  { name: "NTPC", img: "partner-ntpc" },
];

const icon = (d: string) =>
  `<span class="ae-engineering-icon"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;

const engineering = [
  {
    icon: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
    title: "Electronic Components",
    desc: "Assistance in identifying and selecting suitable electronic components, semiconductors, power devices and specialised components for demanding applications.",
  },
  {
    icon: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    title: "Sensors & Instrumentation",
    desc: "Technical assistance in selecting precision sensors and measurement systems based on application-specific requirements.",
  },
  {
    icon: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM8 12l3 3 5-6"/>',
    title: "Testing & Qualification",
    desc: "Coordination and support for product evaluation, testing, documentation, and qualification in accordance with applicable customer and industry requirements.",
  },
  {
    icon: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    title: "Application Engineering",
    desc: "Working closely with customers and OEM partners to understand technical challenges and identify suitable product and technology solutions.",
  },
];

// Decorative star field + orbit rings behind the partner logos (simplified from the theme's SVG).
function oemSky(): string {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let stars = "";
  for (let i = 0; i < 140; i++) {
    stars += `<circle cx="${(rnd() * 106 - 3).toFixed(2)}" cy="${(rnd() * 106 - 3).toFixed(2)}" opacity="${(0.2 + rnd() * 0.58).toFixed(2)}" r="${(0.05 + rnd() * 0.13).toFixed(2)}"></circle>`;
  }
  return `<svg aria-hidden="true" class="oem-sky" viewBox="0 0 100 100"><g fill="#aee9ff">${stars}</g><g fill="none" stroke="#70c9ef" stroke-width=".16"><circle cx="50" cy="50" opacity="0.32" r="15"></circle><circle cx="50" cy="50" opacity="0.5" r="23" stroke-dasharray="0.2 1.3"></circle><circle cx="50" cy="50" opacity="0.56" r="34"></circle><circle cx="50" cy="50" opacity="0.52" r="42" stroke-dasharray="0.16 1.1"></circle><circle cx="50" cy="50" opacity="0.14" r="48"></circle><path d="M50 8A42 42 0 0 1 89 34M50 92A42 42 0 0 1 11 66" stroke-width=".28"></path></g><g fill="#8feaff"><circle cx="50" cy="8" r=".55"></circle><circle cx="50" cy="92" r=".55"></circle></g></svg>`;
}

export function homeHtml(): string {
  const beatHtml = beats
    .map(
      (b) =>
        `<div class="beat${b.side}" data-from="${b.from}" data-to="${b.to}"><span class="cap">${b.cap}</span><h2>${b.h}</h2><p></p></div>`,
    )
    .join("");

  const chapterHtml = chapters
    .map((c) => `<span><span class="bar chap-rail"><i></i></span><span class="chap-names"><span>${c}</span></span></span>`)
    .join("");

  const industryItems = industries
    .map(
      (it, i) =>
        `<div class="ae-i-item"><h3><button type="button" data-num="${pad(i + 1)}" aria-controls="ae-industry-detail-${i}" aria-expanded="true">${it.title}</button></h3><div class="ae-i-detail" id="ae-industry-detail-${i}"><p>${it.desc}</p></div><img class="ae-i-inline" src="/images/${it.img}-800.webp" alt="${it.alt}" width="800" height="400" loading="lazy" decoding="async"><i class="ae-i-tick" aria-hidden="true"></i></div>`,
    )
    .join("");
  const industryShots = industries
    .map(
      (it) =>
        `<figure class="ae-i-shot"><img src="/images/${it.img}.webp" srcset="/images/${it.img}-800.webp 800w, /images/${it.img}.webp 1600w" sizes="(max-width: 900px) 100vw, 55vw" alt="${it.alt}" width="1600" height="800" loading="lazy" decoding="async"></figure>`,
    )
    .join("");

  const pfNav = products
    .map((p, i) => `<button type="button" aria-label="Show ${p.title}"><span>${pad(i + 1)}</span>${p.label}</button>`)
    .join("");
  const pfFrames = products
    .map(
      (p, i) =>
        `<article class="pf-frame"><div class="pf-copy"><span class="pf-count">Product ${pad(i + 1)} / ${pad(products.length)}</span><h3><a href="${productHref(p)}">${p.title}</a></h3><p>${p.summary}</p></div><figure class="pf-art"><img class="pf-fallback" src="/images/${p.image}.webp" srcset="/images/${p.image}-800.webp 800w, /images/${p.image}.webp 1600w" sizes="(max-width: 900px) 100vw, 50vw" alt="${p.alt}" loading="lazy" decoding="async"><figcaption><span class="pf-photo-caption">${p.title}</span></figcaption></figure></article>`,
    )
    .join("");

  const strengthCards = strengths
    .map(([t, d]) => `<article class="ae-card"><h3>${t}</h3><p>${d}</p></article>`)
    .join("");

  const oemTraces = partners
    .map(() => '<line class="oem-spoke" stroke="#29b9f1" stroke-width=".22" x1="50" x2="50" y1="50" y2="50"/><circle class="oem-traveller" fill="#f3fbff" r=".65"/>')
    .join("");
  const oemBrands = partners
    .map((p, i) => {
      const a = Math.PI + (i * 2 * Math.PI) / partners.length;
      return `<button type="button" class="oem-brand" aria-label="Highlight ${p.name}" style="left:${(50 + Math.cos(a) * 34).toFixed(3)}%;top:${(50 + Math.sin(a) * 34).toFixed(3)}%"><img src="/images/${p.img}.webp" alt="${p.name}" width="400" height="385" loading="lazy"></button>`;
    })
    .join("");
  const oemControls = partners
    .map((p, i) => `<button type="button"><i aria-hidden="true"></i><b aria-hidden="true">${pad(i + 1)}</b>${p.name}</button>`)
    .join("");

  const engItems = engineering
    .map((e) => `<article>${icon(e.icon)}<div><h3>${e.title}</h3><p>${e.desc}</p></div></article>`)
    .join("");

  return `<a class="skip" href="#story">Skip to company information</a>
<div id="loader"><div class="word"><img class="ae-loader-logo" src="/images/ae-header-footer-logo.webp" alt="" width="397" height="375"/></div><div class="loadtube"><span id="loadbar"></span></div><span class="label">Preparing the experience / <span id="loadnum">00</span>%</span></div>
__HEADER__
<div id="top"></div>
<div aria-hidden="true" id="track"></div>
<div aria-hidden="true" class="film"><canvas id="seq"></canvas></div>
<section aria-label="Allegro Enterprises introduction" class="hero-ui">
<div class="hello"><span class="cap">Aerospace · Defence · Space</span>
<h1>ALLEGRO<span class="ae-sr-only"> Enterprises – Aerospace, Defence &amp; Space Technology Partner</span></h1>
<p>Your trusted technology partner in Aerospace, Defence &amp; Space.</p>
</div><span class="hint">Scroll to explore / Visual experience</span>
<div class="beats">${beatHtml}</div>
<div aria-label="Visual readouts" class="telemetry">
<div><span class="label">Experience clock</span><b id="clock">T − 10</b><small>Visual simulation</small></div>
<div><span class="label">Altitude</span><b id="altitude">0.0 km</b><small>Illustrative</small></div>
<div><span class="label">Velocity</span><b id="velocity">0 m/s</b><small>Illustrative</small></div>
<div><span class="label">Experience phase</span><b id="phase">Studio</b><small>Allegro / 01</small></div>
</div>
<div aria-hidden="true" class="chapters">${chapterHtml}</div>
</section>
<div class="gate" id="launch-gate"><button id="launch">Explore with sound</button><button id="silent">Explore silently</button></div>
<main class="ae-home">
<section id="story" class="ae-section"><div class="ae-wrap"><div class="ae-about">
<div class="ae-story-text">
<div class="ae-heading"><span class="ae-kicker">About Us</span><h2>Your Trusted Technology Partner In Aerospace, Defence &amp; Space</h2></div>
<div class="ae-story-content"><p>Allegro Enterprises was established in 2014, initially as a consulting enterprise focused on serving the specialised requirements of the Aerospace and Defence industries. With a strong understanding of industry requirements, technical challenges and evolving technologies, the company set out to bridge the gap between advanced technology solutions and their practical implementation.</p><p>Today, Allegro Enterprises represents and works with established global technology manufacturers, bringing specialised products and innovative solutions to customers across India.</p></div>
<a class="ae-link" href="/about-us/">View More ${arrowRight}</a>
</div>
<figure class="ae-photo ae-story-satellite"><img loading="lazy" decoding="async" src="/images/about-satellite.webp" srcset="/images/about-satellite-800.webp 800w, /images/about-satellite.webp 1600w" sizes="(max-width: 900px) 100vw, 50vw" width="1600" height="900" alt="Satellite in orbit"></figure>
</div></div></section>

<section id="capabilities" class="ae-section ae-reference ae-i-reference" aria-labelledby="industry-title" style="--ae-i-count:${industries.length}">
<div class="ae-i-shell">
<div class="ae-i-header"><div><p class="ae-i-label">Services</p><h2 id="industry-title">Industries We Serve</h2><div class="ae-i-subtitle"><p>Our solutions cater to organisations operating in technology-intensive and mission-critical sectors, including:</p></div></div>
<a class="ae-i-link ae-button" href="/services/">View All Services ${arrowUpRight}</a></div>
<div class="ae-i-layout"><div class="ae-i-list">${industryItems}</div>
<div class="ae-i-gallery"><div class="ae-i-image">${industryShots}</div>
<div class="ae-i-bottom"><output aria-label="Current industry">01 / ${pad(industries.length)}</output><div class="ae-i-track"><i></i></div><div class="ae-i-buttons"><button aria-label="Previous industry" type="button">←</button><button aria-label="Next industry" type="button">→</button></div></div></div></div>
</div></section>

<section id="experience" class="ae-section ae-reference ae-pf-reference" aria-labelledby="pf-title" style="--ae-pf-count:${products.length}"><div class="pf-wrap">
<div class="pf-head"><div><span class="ae-kicker">Products</span><h2 id="pf-title">Our Product Portfolio</h2><p class="pf-description">Our portfolio encompasses a broad range of advanced electronic components, precision sensors, instrumentation and specialised engineering products, including:</p></div><a class="ae-button" href="/products/">View Products ${arrowUpRight}</a></div>
<div class="pf-body"><nav class="pf-nav" aria-label="Product categories">${pfNav}</nav><div class="pf-frames">${pfFrames}</div></div>
<div class="pf-foot"><span class="pf-help">Scroll to explore</span><div class="pf-controls"><button type="button" aria-label="Previous product">←</button><button type="button" aria-label="Next product">→</button></div><div class="pf-meter"><i></i></div></div>
</div></section>

<section id="why-allegro" class="ae-section"><div class="ae-wrap">
<div><div class="ae-heading"><span class="ae-kicker">Our Strengths</span><h2>Why Allegro Enterprises</h2></div>
<p>Choosing the right technology partner is critical in industries where reliability, performance and quality are of paramount importance.</p>
<p>At Allegro Enterprises, we combine industry experience, technical understanding and access to specialised global technologies to deliver value to our customers.</p>
<p>Our objective is to be more than a product supplier – we aspire to be a dependable technology partner, supporting our customers from product identification and selection through technical evaluation and supply.</p></div>
<div class="ae-grid"><h3 class="ae-strength-title">Our Key Strengths Include</h3>${strengthCards}</div>
</div></section>

<section id="oem-partners" class="ae-section ae-reference ae-oem-reference" aria-labelledby="oem-heading" style="--ae-oem-count:${partners.length}"><div class="oem-stage"><div class="oem-wrap"><div class="oem-main"><div class="oem-copy"><p class="oem-kicker">Partners</p><h2 id="oem-heading">Our OEM <span>Partners</span></h2><div class="oem-text"><p>We believe that access to advanced technologies and reliable products is essential to meeting the evolving requirements of the Aerospace and Defence industries. Over the years, Allegro Enterprises has developed business associations with established international manufacturers, technology companies and specialised OEMs. Through these associations, we facilitate access to globally developed technologies, specialised electronic components, precision sensors, advanced materials and application-specific products. Our objective is to build long-term relationships with both our OEM partners and customers, ensuring that the right technologies and products are made available to meet specific application and performance requirements.</p></div><a class="oem-link ae-button" href="/contact-us/">Become a partner ${arrowUpRight}</a></div>
<div class="oem-space" role="group" aria-label="Our trusted partners">${oemSky()}
<svg class="oem-traces" viewBox="0 0 100 100" aria-hidden="true">${oemTraces}</svg>
<div class="oem-centre"><img alt="${site.name}" src="/images/ae-header-footer-logo.webp" width="397" height="375" loading="lazy"></div>${oemBrands}</div></div>
<div class="oem-controls" role="group" aria-label="Select a partner">${oemControls}<span class="oem-help">Scroll to explore</span></div></div></div></section>

<section id="engineering-support" class="ae-section"><div class="ae-wrap">
<div class="ae-engineering-intro"><div class="ae-heading"><h2>Engineering &amp; Technical Support</h2></div>
<p>At Allegro Enterprises, we understand that specialised industries such as Aerospace, Defence and Space demand more than just product availability. They require technical understanding, engineering support and close coordination between customers and technology providers.</p>
<p>Our engineering and technical support activities encompass:</p>
<p class="ae-statement">We aim to bridge the gap between customer requirements and global technology capabilities through effective technical coordination and application-oriented support.</p></div>
<div class="ae-engineering-list">${engItems}</div>
</div></section>

<section id="book" class="ae-section" aria-labelledby="ae-home-contact-title"><div class="ae-wrap"><div class="ae-contact-sky" aria-hidden="true"></div><div class="ae-contact-frame">
<div class="ae-heading"><span class="ae-kicker">Contact Us</span><h2 id="ae-home-contact-title">Connect With Our Team</h2><p>Talk with Allegro about a product requirement, technical application, or partnership opportunity.</p><a class="ae-button" href="/contact-us/">Contact Us <svg class="ae-home-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 18 18 6M7 6h11v11"/></svg></a></div>
<div class="ae-contact ae-contact-details">
<div class="ae-contact-row"><span>Phone</span><a href="tel:${site.phone.replace(/[^0-9+]/g, "")}">${site.phone}</a></div>
<div class="ae-contact-row"><span>Email</span><a href="mailto:${site.email}">${site.email}</a></div>
<div class="ae-contact-row"><span>Office</span><address>${site.name}, 4th FLOOR, SCO 32-34, Idea Coworking, SECTOR 17 C, Chandigarh, 160017</address></div>
<div class="ae-contact-row"><span>Hours</span><p>${site.hours}</p></div>
</div></div></div></section>
</main>
__FOOTER__`;
}
