import React from "react";
import { listCategories, listContentBlocks, listServices } from "@/lib/store";
import { HomeClientView } from "@/components/HomeClientView";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, services, contentBlocks] = await Promise.all([
    listCategories(),
    listServices(),
    listContentBlocks(),
  ]);

  const featuredServices = services.filter((s) => s.isFeatured).slice(0, 6);
  const launchNotice = contentBlocks.find((b) => b.key === "launch_notice");
  const coverageBlock = contentBlocks.find((b) => b.key === "coverage_area");

  return (
    <HomeClientView
      categoriesCount={categories.length}
      featuredServices={featuredServices}
      launchNotice={launchNotice}
      coverageBlock={coverageBlock}
    />
  );
}
