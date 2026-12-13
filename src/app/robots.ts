import { siteOrigin } from "@/app/resources";

export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteOrigin}/sitemap.xml`,
  };
}
