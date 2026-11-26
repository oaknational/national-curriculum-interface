import type { MetadataRoute } from "next";

import { siteTitle } from "@/config/cms";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The draft national curriculum in England",
    short_name: siteTitle,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1d70b8",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
