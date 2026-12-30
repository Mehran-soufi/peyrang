import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { EditorialForm } from "../editorial-form";
import { deleteEditorialArticle } from "../actions";

export default async function EditEditorialPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: article, error }, { data: books, error: booksError }] = await Promise.all([
    supabase.from("editorial_articles").select("*").eq("id", id).maybeSingle(),
    supabase.from("books").select("id,title,slug").order("title"),
  ]);
  if (error || booksError) throw new Error(error?.message ?? booksError?.message);
  if (!article) notFound();
  return <main className="min-h-screen bg-background p-6 sm:p-10"><div className="mx-auto max-w-4xl space-y-6"><Link href="/admin/editorial" className="text-sm text-muted-foreground">← بازگشت به مقاله‌ها</Link><h1 className="text-2xl font-black">ویرایش مقاله</h1><EditorialForm books={books ?? []} article={article} /><form action={deleteEditorialArticle}><input type="hidden" name="id" value={id} /><button className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-600" type="submit">حذف مقاله</button></form></div></main>;
}
