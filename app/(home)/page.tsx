import { JsonLd, RawHtml } from "@/components/Html";
import { homeHtml } from "@/lib/html/home";
import { organizationLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Allegro Enterprises | Aerospace, Defence & Space Components",
  description:
    "Allegro Enterprises supplies space-grade electronics, RF & microwave, sensors and specialised components to India's aerospace, defence and space sectors.",
  path: "/",
});

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  publisher: { "@id": `${site.url}/#organization` },
  inLanguage: "en-IN",
};

export default function HomePage() {
  return (
    <>
      <RawHtml html={homeHtml()} />
      <JsonLd data={[organizationLd, websiteLd]} />
    </>
  );
}
