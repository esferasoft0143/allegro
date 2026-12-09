import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, RawHtml } from "@/components/Html";
import { getDetail, productPageHtml } from "@/lib/product-pages";
import { products, productHref } from "@/lib/products";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const d = getDetail(p);
  return pageMetadata({ title: d.seoTitle, description: d.seoDescription, path: productHref(p) });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const d = getDetail(p);
  const ld: object[] = [
    breadcrumbLd([
      { name: "Products", path: "/products/" },
      { name: p.title, path: productHref(p) },
    ]),
  ];
  if (d.faqs) ld.push(faqLd(d.faqs));
  return (
    <>
      <RawHtml html={productPageHtml(p)} />
      <JsonLd data={ld} />
    </>
  );
}
