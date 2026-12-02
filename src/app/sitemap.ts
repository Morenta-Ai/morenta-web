import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";

const staticPaths = ["/", "/services", "/work", "/about", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...services.map((service) => `/services/${service.slug}`),
    ...projects.map((project) => `/work/${project.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
