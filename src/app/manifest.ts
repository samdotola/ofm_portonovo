import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: "Omega Fire Ministries Porto-Novo, Bénin",
    start_url: "/fr",
    lang: "fr",
    display: "standalone",
    background_color: "#08070b",
    theme_color: "#08070b",
    icons: [{ src: "/brand/ofm-logo.png", sizes: "500x500", type: "image/png" }],
  };
}
