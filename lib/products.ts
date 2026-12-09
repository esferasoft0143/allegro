// Product categories. `summary` and `extra` are the exact wording from the current site.
export type Product = {
  slug: string;
  title: string;
  label: string; // short label used in the homepage carousel nav
  summary: string;
  extra?: string; // partner / brand sentence shown on the products page
  image: string; // file name in /public/images (without extension)
  alt: string;
};

export const products: Product[] = [
  {
    slug: "electronic-components-semiconductors",
    title: "Electronic Components & Semiconductors",
    label: "Electronics",
    summary:
      "Integrated circuits, power devices, discrete semiconductors and other specialised electronic components.",
    image: "analog",
    alt: "Precision electronic meters and components on a lab bench",
  },
  {
    slug: "sensors-instrumentation",
    title: "Sensors & Instrumentation",
    label: "Sensors",
    summary:
      "Precision displacement, pressure, temperature and other industrial measurement sensors and systems.",
    extra: "Proximity and displacement sensors from Micro-Epsilon.",
    image: "testing",
    alt: "Test and measurement instruments in an electronics lab",
  },
  {
    slug: "rf-microwave-solutions",
    title: "RF & Microwave Solutions",
    label: "RF & microwave",
    summary: "Specialised RF and microwave components and subsystems.",
    image: "connectors",
    alt: "RF and microwave connectors and cable assemblies",
  },
  {
    slug: "space-grade-radiation-hardened-electronics",
    title: "Space-Grade & Radiation-Hardened Electronics",
    label: "Space electronics",
    summary: "Components and solutions designed for demanding space and defence applications.",
    extra: "Including space-qualified active parts from STMicroelectronics.",
    image: "space-grade",
    alt: "Space-grade electronic hardware assembly",
  },
  {
    slug: "magnetics-power-solutions",
    title: "Magnetics & Power Solutions",
    label: "Magnetics",
    summary: "Specialised magnetic components and power electronic devices.",
    image: "industrial",
    alt: "Power electronics modules and magnetic components",
  },
  {
    slug: "industrial-components",
    title: "Industrial Components",
    label: "Industrial",
    summary: "Tube fittings, valves and associated instrumentation.",
    extra: "Specialised hand tools for the Defence and Space industry from DMC.",
    image: "instrumentation",
    alt: "Stainless steel tube fittings and valves",
  },
  {
    slug: "speciality-materials",
    title: "Speciality Materials",
    label: "Materials",
    summary:
      "Advanced adhesives, bonding materials and other specialised products for Aerospace and Defence applications.",
    extra: "Including DOWSIL adhesives and chemicals for Defence and Space use.",
    image: "metals",
    alt: "Speciality engineering materials",
  },
  {
    slug: "ai-development-kits",
    title: "AI Development Kits",
    label: "AI platforms",
    summary:
      "Development platforms for prototyping, testing and deploying AI applications, including edge computing, machine learning and embedded intelligent systems.",
    image: "ai-development-kit",
    alt: "AI edge computing development kit",
  },
];

export const productHref = (p: Product) => `/products/${p.slug}/`;
