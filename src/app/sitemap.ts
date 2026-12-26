import type { MetadataRoute } from "next";
import { reviveFashion } from "@/content/revive-fashion";
import { site } from "@/content/site";

const paths = [
  "/",
  "/privacy",
  reviveFashion.privacyPath,
  reviveFashion.termsPath,
  reviveFashion.deleteAccountPath,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
