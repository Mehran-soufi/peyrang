"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const BASE = "/admin/editorial";
function read(form: FormData, key: string) { return String(form.get(key) ?? "").trim(); }
function payload(form: FormData) {
  const title = read(form, "title");
  const slug = read(form, "slug").toLowerCase();
  const bookId = read(form, "book_id");
  const content = read(form, "content");
  const status = read(form, "status") === "published" ? "published" : "draft";
  if (title.length < 3 || title.length > 240 || !bookId || !content || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) redirect(`${BASE}?error=invalid`);
  return {
    title, slug, book_id: bookId, content,
    excerpt: read(form, "excerpt") || null,
    cover_image_url: read(form, "cover_image_url") || null,
    reading_time_minutes: Math.max(1, Math.min(240, Number(read(form, "reading_time_minutes")) || 1)),
    status,
    published_at: status === "published" ? new Date().toISOString() : null,
  };
}
export async function createEditorialArticle(form: FormData) {
  const { user } = await requireAdmin();
  const supabase = await createClient();
  const values = payload(form);
  const { error } = await supabase.from("book_editorial_articles").insert({ ...values, created_by: user.id });
  if (error) redirect(`${BASE}/new?error=${encodeURIComponent(error.message)}`);
  revalidatePath(BASE);
  revalidatePath("/books", "layout");
  redirect(`${BASE}?success=created`);
}
export async function updateEditorialArticle(form: FormData) {
  await requireAdmin();
  const id = read(form, "id");
  if (!id) redirect(`${BASE}?error=missing-id`);
  const supabase = await createClient();
  const values = payload(form);
  const { error } = await supabase.from("book_editorial_articles").update(values).eq("id", id);
  if (error) redirect(`${BASE}/${id}?error=${encodeURIComponent(error.message)}`);
  revalidatePath(BASE);
  revalidatePath("/books", "layout");
  redirect(`${BASE}?success=updated`);
}
export async function deleteEditorialArticle(form: FormData) {
  await requireAdmin();
  const id = read(form, "id");
  const supabase = await createClient();
  const { error } = await supabase.from("book_editorial_articles").delete().eq("id", id);
  if (error) throw new Error(`Failed to delete editorial article: ${error.message}`);
  revalidatePath(BASE);
  redirect(BASE);
}
