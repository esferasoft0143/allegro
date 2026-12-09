import { JsonLd, RawHtml } from "@/components/Html";
import { productsHtml } from "@/lib/html/pages";
import { products, productHref } from "@/lib/products";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Products | Space, Defence & Aerospace Components | Allegro",
  description:
    "Electronic components, sensors, RF & microwave, space-grade electronics, magnetics, industrial components, speciality materials and AI development kits.",
  path: "/products/",
});

const listLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Allegro Enterprises product categories",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.title,
    url: `${site.url}${productHref(p)}`,
  })),
};

export default function Page() {
  return (
    <>
      <RawHtml html={productsHtml()} />
      <JsonLd data={[listLd, breadcrumbLd([{ name: "Products", path: "/products/" }])]} />
    </>
  );
}
