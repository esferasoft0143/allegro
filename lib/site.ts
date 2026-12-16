// Single source of truth for business details used in pages, metadata and structured data.
// Set INDEXABLE to true only at launch, once the site is live on allegro.org.in.
export const INDEXABLE = false;

export const site = {
  name: "Allegro Enterprises",
  url: "https://allegro.org.in",
  tagline: "Your trusted technology partner in Aerospace, Defence & Space.",
  description:
    "Allegro Enterprises supplies high-reliability electronic components, space-grade electronics, RF & microwave solutions, sensors and instrumentation to India's Aerospace, Defence and Space sectors.",
  founded: "2014",
  phone: "+91 8837665472",
  email: "mail@allegro.org.in",
  address: {
    street: "4th Floor, SCO 32-34, Idea Coworking, Sector 17 C",
    city: "Chandigarh",
    region: "Chandigarh",
    postalCode: "160017",
    country: "IN",
  },
  // Display order for postal addresses on the page (title case, PIN code after the city).
  addressLines: ["4th Floor, SCO 32-34", "Idea Coworking, Sector 17 C", "Chandigarh 160017"],
  hours: "Monday – Friday · 10 AM – 6 PM",
  locale: "en_IN",
} as const;
