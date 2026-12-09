import { JsonLd, RawHtml } from "@/components/Html";
import { aboutHtml } from "@/lib/html/pages";
import { breadcrumbLd, organizationLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Allegro Enterprises | Technology Partner Since 2014",
  description:
    "Since 2014, Allegro Enterprises has connected India's aerospace, defence and space sectors with global technology manufacturers and engineering support.",
  path: "/about-us/",
});

export default function Page() {
  return (
    <>
      <RawHtml html={aboutHtml()} />
      <JsonLd data={[organizationLd, breadcrumbLd([{ name: "About Us", path: "/about-us/" }])]} />
    </>
  );
}
