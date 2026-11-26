import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sarwajan VaidyaCare Health Private Limited",
    short_name: "VaidyaCare",
    description:
      "Home healthcare, doctor consultation, Ayurvedic wellness, and Vaidya 24 elderly & emergency coordination in Bihar.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7FAF9",
    theme_color: "#0F6B4E",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

