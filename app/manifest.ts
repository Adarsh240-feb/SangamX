import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SangamX — Software Engineering Collective",
    short_name: "SangamX",
    description:
      "Developer collective building fast websites, web applications, mobile apps, and full-stack SaaS platforms in ₹ INR and globally.",
    start_url: "/",
    display: "standalone",
    background_color: "#120c07",
    theme_color: "#120c07",
    lang: "en",
    categories: ["business", "development", "design"],
    icons: [
      {
        src: "/sangam.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
    shortcuts: [
      {
        name: "Selected Work",
        url: "/#work",
      },
      {
        name: "Start a Project",
        url: "/contact",
      },
    ],
  };
}
