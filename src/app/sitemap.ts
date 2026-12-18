import type { MetadataRoute } from "next";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const pages = ["", "/projects", "/workflows", "/about", "/resume", "/activities", "/mini-work"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({ url: `${profile.website}${path}` }));
}
