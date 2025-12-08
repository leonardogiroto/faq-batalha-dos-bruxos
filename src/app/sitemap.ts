import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://faq.batalhadosbruxos.com.br/",
      priority: 1,
    },
  ];
}
