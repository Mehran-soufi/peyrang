import Link from "next/link";
import { requireAdmin } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { EditorialForm } from "./editorial-form";

export default async function EditorialAdminPage() {
  await requireAdmin();
  const supabase = await createClient();
  const [{ data: books, error: booksError }, { data: articles, error }] = await Promise.all([
    supabase.from("books").select("id,title,slug").order("title"),
    supabase.from("editorial_articles").select("id,title,slug,status,created_at,book:books(title,slug)").order("updated_at", { ascending: false }),
  ]);
  if (booksError) throw new Error(booksError.message);
  if (error) throw new Error(error.message);
  return <main className="min-h-screen bg-background p-6 sm:p-10"><div className="mx-auto max-w-5xl space-y-8">
    <header className="space-y-3"><Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground">← بازگشت به داشبورد</Link><h1 className="text-3xl font-black">مدیریت نقدهای تحریریه</h1><p className="text-sm text-muted-foreground">مقاله‌های مستقل هر کتاب را ایجاد، ویرایش و منتشر کن.</p></header>
    <section className="space-y-4"><h2 className="text-xl font-bold">افزودن مقاله جدید</h2><EditorialForm books={books ?? []} /></section>
    <section className="space-y-4"><h2 className="text-xl font-bold">مقاله‌های ثبت‌شده ({articles?.length ?? 0})</h2>
      {!articles?.length ? <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">هنوز مقاله‌ای ثبت نشده است.</p> : <div className="space-y-3">{articles.map((article: any) => { const book = Array.isArray(article.book) ? article.book[0] : article.book; return <Link key={article.id} href={`/admin/editorial/${article.id}`} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4 hover:border-orange-500/50"><span><strong>{article.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{book?.title ?? "کتاب نامشخص"} · {article.slug}</span></span><span className="text-xs text-muted-foreground">{article.status === "published" ? "منتشرشده" : "پیش‌نویس"}</span></Link>; })}</div>}
    </section>
  </div></main>;
}
