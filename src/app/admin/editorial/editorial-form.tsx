import { BookSelector } from "@/app/admin/alternative-titles/book-selector";
import { SubmitButton } from "@/app/admin/alternative-titles/submit-button";
import { saveEditorialArticle } from "./actions";

type Book = { id: string; title: string; slug: string };
type Article = { id: string; book_id: string; title: string; slug: string; excerpt: string | null; cover_image: string | null; content_markdown: string; reading_time_minutes: number; status: string };

export function EditorialForm({ books, article }: { books: Book[]; article?: Article | null }) {
  const selected = books.find((book) => book.id === article?.book_id) ?? null;
  return <form action={saveEditorialArticle} className="space-y-5 rounded-2xl border bg-card p-5 sm:p-7">
    {article && <input type="hidden" name="id" value={article.id} />}
    <BookSelector books={books} initialBook={selected} />
    <Field name="title" label="عنوان مقاله" required defaultValue={article?.title ?? ""} />
    <Field name="slug" label="شناسه نشانی (انگلیسی)" required defaultValue={article?.slug ?? ""} />
    <Field name="excerpt" label="خلاصه کوتاه" defaultValue={article?.excerpt ?? ""} />
    <Field name="cover_image" label="نشانی تصویر اصلی" defaultValue={article?.cover_image ?? ""} />
    <Field name="reading_time_minutes" label="زمان مطالعه (دقیقه)" type="number" defaultValue={String(article?.reading_time_minutes ?? 5)} />
    <div className="space-y-2"><label className="text-sm font-semibold">متن مقاله (Markdown)</label><textarea name="content_markdown" required rows={22} defaultValue={article?.content_markdown ?? ""} placeholder={"## عنوان بخش\nمتن پاراگراف...\n\n> نقل‌قول برجسته\n\n- مورد اول\n- مورد دوم\n\n![توضیح تصویر](https://...)" } className="w-full rounded-xl border bg-background p-4 font-mono text-sm leading-7" /><p className="text-xs text-muted-foreground">از ## و ### برای تیتر، &gt; برای نقل‌قول، - برای فهرست و ![توضیح](URL) برای تصویر استفاده کن. HTML اجرا نمی‌شود.</p></div>
    <div className="space-y-2"><label className="text-sm font-semibold">وضعیت انتشار</label><select name="status" defaultValue={article?.status ?? "draft"} className="w-full rounded-lg border bg-background px-3 py-2"><option value="draft">پیش‌نویس</option><option value="published">منتشرشده</option></select></div>
    <SubmitButton />
  </form>;
}

function Field({ name, label, required, defaultValue, type = "text" }: { name: string; label: string; required?: boolean; defaultValue: string; type?: string }) {
  return <div className="space-y-2"><label htmlFor={name} className="text-sm font-semibold">{label}</label><input id={name} name={name} type={type} required={required} defaultValue={defaultValue} className="w-full rounded-lg border bg-background px-3 py-2" /></div>;
}
