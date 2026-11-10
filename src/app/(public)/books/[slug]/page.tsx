import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookDetail } from "@/components/books/book-detail";
import { getBookBySlug } from "@/lib/supabase/queries/books";

type BookPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function createMetaDescription(description: string | null, title: string) {
  const cleanDescription = description
    ?.replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const fallback = `معرفی کتاب ${title}، بررسی مشخصات، نویسنده و اطلاعات بیشتر در پی‌رنگ.`;

  const text = cleanDescription || fallback;

  return text.length > 160 ? `${text.slice(0, 157).trim()}...` : text;
}

export async function generateMetadata({
  params,
}: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);

  if (!book) {
    return {
      title: "کتاب پیدا نشد",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = book.author?.name
    ? `${book.title}؛ معرفی کتاب اثر ${book.author.name}`
    : `${book.title}؛ معرفی و مشخصات کتاب`;

  const description = createMetaDescription(book.description, book.title);

  const canonical = `/books/${book.slug}`;

  return {
    title,
    description,

    alternates: {
      canonical,
    },

    openGraph: {
      type: "website",
      locale: "fa_IR",
      title,
      description,
      url: canonical,
      siteName: "پی‌رنگ",
      images: book.cover
        ? [
            {
              url: book.cover,
              alt: `جلد کتاب ${book.title}`,
            },
          ]
        : undefined,
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: book.cover ? [book.cover] : undefined,
    },
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);

  if (!book) {
    notFound();
  }

  return (
    <main className="pt-24 md:pt-28">
      <BookDetail book={book} />
    </main>
  );
}
