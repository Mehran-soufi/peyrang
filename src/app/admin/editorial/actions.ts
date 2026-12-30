"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const PATH = "/admin/editorial";
const value = (form: FormData, key: string) => String(form.get(key) ?? "").trim();

export async function saveEditorialArticle(form: FormData) {
  const { user } = await requireAdmin();
  const id = value(form, "id");
  const bookId = value(form, "book_id");
  const title = value(form, "title");
  const slug = value(form, "slug").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  const content = value(form, "content_markdown");
  const status = value(form, "status") === "published" ? "published" : "draft";
  const minutes = Math.max(1, Math.min(120, Number(value(form, "reading_time_minutes")) || 1));
  if (!bookId || !title || !slug || !content) redirect(`${PATH}?error=missing-fields`);

  const supabase = await createClient();
  const payload = {
    book_id: bookId, title, slug,
    excerpt: value(form, "excerpt") || null,
    cover_image: value(form, "cover_image") || null,
    content_markdown: content,
    reading_time_minutes: minutes,
    status,
    created_by: user.id,
    ...(status === "published" ? { published_at: new Date().toISOString() } : {}),
  };
  const result = id
    ? await supabase.from("editorial_articles").update(payload).eq("id", id).select("id").single()
    : await supabase.from("editorial_articles").insert(payload).select("id").single();

  if (result.error) {
    if (result.error.code === "23505") redirect(`${PATH}?error=duplicate-slug`);
    throw new Error(`ذخیره مقاله ناموفق بود: ${result.error.message}`);
  }
  revalidatePath(PATH);
  revalidatePath("/books", "layout");
  redirect(`${PATH}/${result.data.id}?success=saved`);
}

export async function deleteEditorialArticle(form: FormData) {
  await requireAdmin();
  const id = value(form, "id");
  if (!id) redirect(PATH);
  const supabase = await createClient();
  const { error } = await supabase.from("editorial_articles").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(PATH);
  redirect(PATH);
}
