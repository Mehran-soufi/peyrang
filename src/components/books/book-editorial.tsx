"use client";

import { useMemo, useState } from "react";
import type { EditorialArticle } from "@/lib/supabase/queries/books";

function renderMarkdown(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  const blocks: Array<{ type: string; text: string }> = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length) {
      blocks.push({ type: "p", text: paragraph.join(" ") });
      paragraph = [];
    }
  };

  for (const line of lines) {
    const value = line.trim();
    if (!value) { flush(); continue; }
    const heading = value.match(/^(#{1,3})\s+(.+)$/);
    if (heading) { flush(); blocks.push({ type: `h${heading[1].length}`, text: heading[2] }); continue; }
    if (value.startsWith(">")) { flush(); blocks.push({ type: "quote", text: value.replace(/^>\s?/, "") }); continue; }
    if (/^[-*]\s+/.test(value)) { flush(); blocks.push({ type: "li", text: value.replace(/^[-*]\s+/, "") }); continue; }
    if (/^!\[.*\]\(https?:\/\/.+\)$/.test(value)) { flush(); blocks.push({ type: "image", text: value }); continue; }
    paragraph.push(value);
  }
  flush();

  return blocks.map((block, index) => {
    const key = `${block.type}-${index}`;
    if (block.type === "h1" || block.type === "h2" || block.type === "h3") {
      const Tag = block.type as "h1" | "h2" | "h3";
      return <Tag key={key} className="mt-9 mb-4 text-xl font-black leading-9">{block.text}</Tag>;
    }
    if (block.type === "quote") return <blockquote key={key} className="my-7 border-r-4 border-orange-500 pr-5 py-2 text-lg leading-9 text-muted-foreground">{block.text}</blockquote>;
    if (block.type === "li") return <li key={key} className="mr-6 list-disc leading-8">{block.text}</li>;
    if (block.type === "image") {
      const match = block.text.match(/^!\[(.*)\]\((https?:\/\/[^)]+)\)$/);
      if (!match) return null;
      return <figure key={key} className="my-8"><img src={match[2]} alt={match[1]} loading="lazy" className="w-full rounded-2xl object-cover" /><figcaption className="mt-2 text-center text-xs text-muted-foreground">{match[1]}</figcaption></figure>;
    }
    return <p key={key} className="mb-5 text-justify text-[15px] leading-9 text-foreground/90">{block.text}</p>;
  });
}

export function BookEditorial({ articles }: { articles: EditorialArticle[] }) {
  const [selectedId, setSelectedId] = useState(articles[0]?.id ?? "");
  const selected = useMemo(() => articles.find((item) => item.id === selectedId) ?? articles[0], [articles, selectedId]);

  if (!articles.length) return <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">هنوز نقد تحریریه‌ای برای این کتاب منتشر نشده است.</div>;

  return (
    <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
      <div className="min-w-0 rounded-2xl border border-border/60 bg-card p-5 sm:p-8">
        {selected?.cover_image && <img src={selected.cover_image} alt={selected.title} className="mb-7 max-h-[420px] w-full rounded-2xl object-cover" />}
        <div className="mb-6 border-b border-border/60 pb-5">
          <p className="text-xs font-bold text-orange-600">یادداشت تحریریه پی‌رنگ</p>
          <h2 className="mt-3 text-2xl font-black leading-relaxed">{selected?.title}</h2>
          {selected?.excerpt && <p className="mt-3 leading-8 text-muted-foreground">{selected.excerpt}</p>}
          <p className="mt-3 text-xs text-muted-foreground">زمان مطالعه: {selected?.reading_time_minutes} دقیقه</p>
        </div>
        <article className="prose prose-neutral max-w-none dark:prose-invert">{renderMarkdown(selected?.content_markdown ?? "")}</article>
      </div>
      <aside className="h-fit rounded-2xl border border-border/60 bg-card p-4 lg:sticky lg:top-36">
        <h3 className="mb-3 font-bold">نقدهای تحریریه</h3>
        <div className="space-y-2">
          {articles.map((article) => <button key={article.id} type="button" onClick={() => setSelectedId(article.id)} aria-pressed={selected?.id === article.id} className={`w-full rounded-xl p-3 text-right text-sm leading-7 transition ${selected?.id === article.id ? "bg-orange-500/10 text-orange-700 dark:text-orange-300" : "hover:bg-muted"}`}>{article.title}</button>)}
        </div>
      </aside>
    </section>
  );
}
