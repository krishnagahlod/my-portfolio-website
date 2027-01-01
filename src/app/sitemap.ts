import type { MetadataRoute } from "next";
import { projects, roles, writing } from "@/content";

const base = "https://krishna-gahlod.golash.in";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: base }, ...["/work", "/experience", "/writing", "/about", "/resume", "/contact"].map((p) => ({ url: base + p })), ...projects.map((p) => ({ url: base + "/work/" + p.slug })), ...roles.map((r) => ({ url: base + "/for/" + r.slug })), ...writing.map((w) => ({ url: base + "/writing/" + w.slug }))];
}
