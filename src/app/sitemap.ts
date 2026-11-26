import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/lib/company";
import { listServices } from "@/lib/store";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/ayurvedic-wellness",
    "/elderly-care",
    "/home-healthcare",
    "/doctor-consultation",
    "/emergency-assistance",
    "/pricing",
    "/book",
    "/bookings",
    "/login",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cancellation-refund-policy",
  ];

  const services = await listServices();
  const serviceRoutes = services.map((s) => `/services/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${COMPANY_INFO.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/pricing" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/book" || route === "/pricing" ? 0.9 : 0.7,
  }));
}

