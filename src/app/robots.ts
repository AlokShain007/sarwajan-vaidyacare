import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/lib/company";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${COMPANY_INFO.siteUrl}/sitemap.xml`,
  };
}

