import type { MetadataRoute } from "next";
import { posts, products } from "@/data/site";

const toIso = (date: string) => date.split("/").reverse().join("-");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://traduongnhan.shop";
  const staticRoutes = [
    "",
    "/tra-duong-nhan",
    "/review-tra-duong-nhan",
    "/routine-dep-da",
    "/thanh-loc-co-the",
    "/kien-thuc-duong-nhan",
    "/san-pham",
    "/bai-viet",
    "/ve-chung-toi",
    "/chinh-sach-affiliate",
    "/lien-he",
    "/dieu-khoan-su-dung"
  ];

  // Real content dates. Bump the matching one when a page's content changes.
  const unchangedSince: Record<string, string> = {
    "/ve-chung-toi": "2026-07-27",
    "/chinh-sach-affiliate": "2026-07-22",
    "/lien-he": "2026-07-22",
    "/dieu-khoan-su-dung": "2026-07-22"
  };
  const siteUpdated = "2026-12-30";

  const staticEntries = staticRoutes.map((path) => ({
    url: `${base}${path}/`,
    lastModified: unchangedSince[path] ?? siteUpdated,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7
  }));

  const postEntries = posts.map((post) => ({
    url: `${base}/bai-viet/${post.slug}/`,
    lastModified: toIso(post.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  const productEntries = products.map((product) => ({
    url: `${base}/san-pham/${product.id}/`,
    lastModified: toIso(product.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.75
  }));

  return [...staticEntries, ...postEntries, ...productEntries];
}

