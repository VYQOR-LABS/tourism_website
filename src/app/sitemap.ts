import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/accommodation",
    "/blog",
    "/contact",
    "/destinations",
    "/experiences",
    "/faq",
    "/flights",
    "/gallery",
    "/privacy-policy",
    "/terms",
    "/tours",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "daily" : path === "/blog" || path === "/tours" || path === "/destinations" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/tours" || path === "/destinations" ? 0.9 : path.startsWith("/privacy") || path.startsWith("/terms") ? 0.3 : 0.7,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.date} UTC`).toISOString().slice(0, 10),
    changeFrequency: "monthly",
    priority: 0.65,
    images: [post.image.startsWith("http") ? post.image.split("?")[0] : `${SITE_URL}${post.image}`],
  }));

  const destinationRoutes: MetadataRoute.Sitemap = destinations.map((destination) => ({
    url: `${SITE_URL}/destinations/${destination.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [destination.image.startsWith("http") ? destination.image : `${SITE_URL}${destination.image}`],
  }));

  const tourRoutes: MetadataRoute.Sitemap = tours.map((tour) => ({
    url: `${SITE_URL}/tours/${tour.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [tour.image.startsWith("http") ? tour.image : `${SITE_URL}${tour.image}`],
  }));

  return [...staticRoutes, ...blogRoutes, ...destinationRoutes, ...tourRoutes];
}
