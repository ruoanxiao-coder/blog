import { validateSiteConfig } from "./lib/config.ts";

export const siteConfig = validateSiteConfig({
  siteUrl: "https://blog.artium-atrium.com",
  title: "Artium Atrium Blog",
  description:
  "Artium Atrium specializes in air freight capacity, custom protective packing, and import/export customs clearance across China, Malaysia, and Singapore for exhibitions, fine art, and special cargo.",
  author: {
    name: "Artium Atrium",
    role: "ARTIUM ATRIUM SDN BHD",
    bio: "Official journal and insights from Artium Atrium (artium-atrium.com).",
    email: "info@artium-atrium.com",
    location: "Kuala Lumpur, Malaysia",
   expertise: [
      "Air Freight Capacity",
      "Custom Protective Packing",
      "Customs Clearance",
      "Fine Art Logistics",
      "Exhibition Cargo",
      "Special Cargo Transport",
    ],
    credentials: [
      {
        role: "Air Freight Capacity",
        org: "China · Malaysia · Singapore",
        period: "Core Service",
        summary: "Dedicated air freight routing and capacity planning for exhibitions, fine art, and time-critical special cargo.",
      },
      {
        role: "Custom Protective Packing",
        org: "Fine Art & Special Cargo",
        period: "Core Service",
        summary: "Tailored crating and shock-absorbent protective packing engineered for fragile artworks and exhibition installations.",
      },
      {
        role: "Import & Export Customs Clearance",
        org: "Cross-Border Compliance",
        period: "Core Service",
        summary: "End-to-end documentation, temporary import/export permits, and customs clearance across China, Malaysia, and Singapore.",
      },
    ],
editorialPolicy:
      "Every article is based on practical logistics operations, cross-border customs regulations, and direct handling experience across China, Malaysia, and Singapore.",
  },
  locale: "en-US",
  language: "en",
  statusText: "Air Freight, Packing & Customs — China · Malaysia · Singapore",
  postsPerPage: 10,
  tagNoindexMinPosts: 1,
  repoUrl: "[https://artium-atrium.com](https://artium-atrium.com)",
  navLinks: [
    { label: "Home", href: "https://artium-atrium.com" },
    { label: "Writing", href: "/posts" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
  ],
 socialLinks: [],
  features: {
    enableGiscus: false,
    enableLightbox: true,
    enableRawMarkdown: true,
    enableLlmsTxt: true,
    enableHeadingAnchors: true,
    enableShareButtons: true,
  },
});
