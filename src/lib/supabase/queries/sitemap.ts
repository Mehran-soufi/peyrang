
import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";

const PAGE_SIZE = 500;

async function fetchBookSlugs(): Promise<string[]> {
    const supabase = createPublicClient();
    const slugs: string[] = [];

    for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await supabase
            .from("books")
            .select("slug")
            .order("slug", { ascending: true })
            .range(from, from + PAGE_SIZE - 1);

        if (error) {
            throw new Error(`Failed to fetch book slugs for sitemap: ${error.message}`);
        }

        const page = data ?? [];
        slugs.push(...page.map((book) => book.slug));

        if (page.length < PAGE_SIZE) {
            break;
        }
    }

    return slugs;
}

async function fetchAuthorSlugs(): Promise<string[]> {
    const supabase = createPublicClient();
    const slugs: string[] = [];

    for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await supabase
            .from("authors")
            .select("slug")
            .order("slug", { ascending: true })
            .range(from, from + PAGE_SIZE - 1);

        if (error) {
            throw new Error(`Failed to fetch author slugs for sitemap: ${error.message}`);
        }

        const page = data ?? [];
        slugs.push(...page.map((author) => author.slug));

        if (page.length < PAGE_SIZE) {
            break;
        }
    }

    return slugs;
}

export const getSitemapBookSlugs = unstable_cache(
    fetchBookSlugs,
    ["sitemap-book-slugs"],
    { revalidate: 3600 },
);

export const getSitemapAuthorSlugs = unstable_cache(
    fetchAuthorSlugs,
    ["sitemap-author-slugs"],
    { revalidate: 3600 },
);
