import { JsonLd, RawHtml } from "@/components/Html";
import { contactHtml } from "@/lib/html/pages";
import { breadcrumbLd, localBusinessLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Allegro Enterprises | Chandigarh Office",
  description:
    "Talk to Allegro Enterprises about aerospace, defence and space components. Call +91 8837665472 or email mail@allegro.org.in. Office in Sector 17 C, Chandigarh.",
  path: "/contact-us/",
});

export default function Page() {
  return (
    <>
      <RawHtml html={contactHtml()} />
      <JsonLd data={[localBusinessLd, breadcrumbLd([{ name: "Contact Us", path: "/contact-us/" }])]} />
    </>
  );
}
