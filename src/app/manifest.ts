import type { MetadataRoute } from "next";
import { assetPath } from "@/lib/assets";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarwajan VaidyaCare Health Private Limited",
    short_name: "VaidyaCare",
    description:
      "Home healthcare, doctor consultation, Ayurvedic wellness, and Vaidya 24 elderly & emergency coordination in Bihar.",
    start_url: process.env.NEXT_PUBLIC_BASE_PATH ? `${process.env.NEXT_PUBLIC_BASE_PATH}/` : "/",
    display: "standalone",
    background_color: "#F7FAF9",
    theme_color: "#0F6B4E",
    icons: [
      {
        src: assetPath("/images/vaidya24-logo-vertical.png"),
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}

