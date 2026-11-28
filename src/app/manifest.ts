import type { MetadataRoute } from "next";
import { assetPath } from "@/lib/assets";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vaidya24",
    short_name: "Vaidya24",
    description:
      "Immediate home nursing, bedside care, elder care, and emergency response coordination in Bihar.",
    start_url: process.env.NEXT_PUBLIC_BASE_PATH ? `${process.env.NEXT_PUBLIC_BASE_PATH}/` : "/",
    display: "standalone",
    background_color: "#F7FAF9",
    theme_color: "#0F6B4E",
    icons: [
      {
        src: assetPath("/images/vaidya24-icon.png"),
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}

