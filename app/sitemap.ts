import type { MetadataRoute } from "next";
import { products, productHref } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const routes = ["/", "/about-us/", "/products/", ...products.map(productHref), "/services/", "/contact-us/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.split("/").length > 3 ? 0.7 : 0.8,
  }));
}
