import { JsonLd, RawHtml } from "@/components/Html";
import { servicesHtml } from "@/lib/html/pages";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries We Serve | Aerospace, Defence & Space | Allegro",
  description:
    "Technology solutions and engineering support for aerospace, defence, space and satellite systems, industrial automation, R&D and semiconductor industries.",
  path: "/services/",
});

export default function Page() {
  return (
    <>
      <RawHtml html={servicesHtml()} />
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services/" }])} />
    </>
  );
}
