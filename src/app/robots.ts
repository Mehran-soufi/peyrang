
import type { MetadataRoute } from "next";

const SITE_URL = "https://peyrangbook.ir";

const siteUrl = new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL,
);

const isProductionSite = siteUrl.origin === SITE_URL;

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },

        ...(isProductionSite
            ? {
                sitemap: `${SITE_URL}/sitemap.xml`,
                host: SITE_URL,
            }
            : {}),
    };
}
