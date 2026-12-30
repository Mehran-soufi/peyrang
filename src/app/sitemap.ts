
import type { MetadataRoute } from "next";

import {
    getSitemapAuthorSlugs,
    getSitemapBookSlugs,
} from "@/lib/supabase/queries/sitemap";

const SITE_URL = "https://peyrangbook.ir";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [bookSlugs, authorSlugs] = await Promise.all([
        getSitemapBookSlugs(),
        getSitemapAuthorSlugs(),
    ]);

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: SITE_URL,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${SITE_URL}/books`,
            changeFrequency: "daily",
            priority: 0.9,
        },
        {
            url: `${SITE_URL}/authors`,
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${SITE_URL}/adaptations`,
            changeFrequency: "weekly",
            priority: 0.8,
        },
        {
            url: `${SITE_URL}/privacy`,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${SITE_URL}/terms`,
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];

    const bookRoutes: MetadataRoute.Sitemap = bookSlugs.map((slug) => ({
        url: `${SITE_URL}/books/${encodeURIComponent(slug)}`,
        changeFrequency: "monthly",
        priority: 0.7,
    }));

    const authorRoutes: MetadataRoute.Sitemap = authorSlugs.map((slug) => ({
        url: `${SITE_URL}/authors/${encodeURIComponent(slug)}`,
        changeFrequency: "monthly",
        priority: 0.6,
    }));

    return [...staticRoutes, ...bookRoutes, ...authorRoutes];
}
