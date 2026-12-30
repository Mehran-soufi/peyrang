import { createPublicClient } from "@/lib/supabase/public";

export type BookEditorialArticle = {
  id: string;
  book_id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  cover_image_url: string | null;
  content: string;
  reading_time_minutes: number;
  published_at: string | null;
};

export async function getPublishedBookEditorialArticles(bookId: string): Promise<BookEditorialArticle[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("book_editorial_articles")
    .select("id, book_id, slug, title, excerpt, cover_image_url, content, reading_time_minutes, published_at")
    .eq("book_id", bookId)
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (error) throw new Error(`Failed to fetch editorial articles: ${error.message}`);
  return (data ?? []) as BookEditorialArticle[];
}
