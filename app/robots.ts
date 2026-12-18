import type { MetadataRoute } from "next";

// Draft site: keep it out of search until the owner signs off. Flip to allow + add a sitemap on launch.
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
