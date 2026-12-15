import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${(process.env.SITE_URL || "https://duperopope.github.io/artisans-comores").replace(/\/$/, "")}/sitemap.xml`,
  };
}
