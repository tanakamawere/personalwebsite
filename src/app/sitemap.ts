import type { MetadataRoute } from "next";
import {
  getPosts,
  getProjects,
  getThoughts,
  writingPageCount,
  writingPageUrl,
} from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about",
    "/writing",
    "/thoughts",
    "/projects",
    "/music",
    "/zimsa",
    "/privacy-policy",
    "/app-privacy-policy",
  ];
  for (let page = 2; page <= writingPageCount(); page++)
    pages.push(writingPageUrl(page));
  return [
    ...pages.map((url) => ({ url: site.url + url })),
    ...[...getPosts(), ...getThoughts(), ...getProjects()].map((entry) => ({
      url: site.url + entry.url,
      lastModified: entry.date ? new Date(entry.date) : undefined,
    })),
  ];
}
