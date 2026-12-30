import type { BookEditorialArticle } from "@/lib/supabase/queries/editorial";

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\`[^\`]+\`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index} className="rounded bg-muted px-1.5 py-0.5 text-[.9em]">{part.slice(1, -1)}</code>;
    return part;
  });
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.replace(/\r/g, "").split("\n");
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];
  const flushList = () => {
    if (list.length) {
      blocks.push(<ul key={`list-${blocks.length}`} className="my-5 list-disc space-y-2 pe-6">{list.map((item, i) => <li key={i}>{renderInline(item)}</li>)}</ul>);
      list = [];
    }
  };
  lines.forEach((line, index) => {
    const value = line.trim();
    if (!value) { flushList(); return; }
    if (/^[-*] /.test(value)) { list.push(value.slice(2)); return; }
    flushList();
    const heading = value.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const Tag = heading[1].length === 1 ? "h2" : heading[1].length === 2 ? "h3" : "h4";
      blocks.push(<Tag key={index} className="mb-3 mt-8 text-xl font-black first:mt-0">{renderInline(heading[2])}</Tag>);
    } else if (value.startsWith("> ")) {
      blocks.push(<blockquote key={index} className="my-6 border-e-4 border-orange-500 pe-5 text-lg font-semibold leading-9 text-foreground/80">{renderInline(value.slice(2))}</blockquote>);
    } else if (/^!\[[^\]]*\]\(https?:\/\/[^)]+\)$/.test(value)) {
      const match = value.match(/^!\[([^\]]*)\]\((https?:\/\/[^)]+)\)$/);
      if (match) blocks.push(<figure key={index} className="my-7"><img src={match[2]} alt={match[1]} loading="lazy" className="mx-auto max-h-[560px] rounded-2xl object-contain" /></figure>);
    } else {
      blocks.push(<p key={index} className="my-4 text-justify text-[15px] leading-9 text-foreground/85">{renderInline(value)}</p>);
    }
  });
  flushList();
  return <div>{blocks}</div>;
}

export function BookEditorial({ articles }: { articles: BookEditorialArticle[] }) {
  if (!articles.length) return <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-muted-foreground">هنوز نقد تحریریه برای این کتاب منتشر نشده است.</div>;
  return <section className="space-y-8">
    {articles.map((article) => <article key={article.id} id={article.slug} className="overflow-hidden rounded-2xl border border-border/60 bg-card">
      {article.cover_image_url && <img src={article.cover_image_url} alt={article.title} className="max-h-[420px] w-full object-cover" />}
      <div className="mx-auto max-w-3xl p-5 sm:p-8">
        <header className="mb-8 border-b border-border/60 pb-6">
          <p className="text-xs font-bold text-orange-600">نقد و بررسی تحریریه پی‌رنگ</p>
          <h2 className="mt-3 text-2xl font-black leading-relaxed sm:text-3xl">{article.title}</h2>
          {article.excerpt && <p className="mt-3 leading-8 text-muted-foreground">{article.excerpt}</p>}
          <p className="mt-4 text-xs text-muted-foreground">زمان مطالعه: {article.reading_time_minutes.toLocaleString("fa-IR")} دقیقه</p>
        </header>
        <MarkdownContent content={article.content} />
      </div>
    </article>)}
  </section>;
}
