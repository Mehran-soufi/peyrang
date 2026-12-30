import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookDetail } from "@/components/books/book-detail";
import { getBookBySlug, getPublishedEditorialArticles } from "@/lib/supabase/queries/books";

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
  const canonicalUrl = `https://peyrangbook.ir${canonical}`;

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
      url: canonicalUrl,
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
  const articles = await getPublishedEditorialArticles(book.id);

  const bookJsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `https://peyrangbook.ir/books/${book.slug}#book`,
    url: `https://peyrangbook.ir/books/${book.slug}`,
    name: book.title,
    ...(book.originalTitle ? { alternateName: book.originalTitle } : {}),
    ...(book.description
      ? { description: createMetaDescription(book.description, book.title) }
      : {}),
    ...(book.cover ? { image: book.cover } : {}),
    ...(book.author
      ? {
          author: {
            "@type": "Person",
            name: book.author.name,
            url: `https://peyrangbook.ir/authors/${book.author.slug}`,
          },
        }
      : {}),
    ...(book.publicationYear
      ? { datePublished: String(book.publicationYear) }
      : {}),
    ...(book.pageCount ? { numberOfPages: book.pageCount } : {}),
    ...(book.genres.length ? { genre: book.genres.map((genre) => genre.name) } : {}),
  };

  return (
    <main className="pt-24 md:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bookJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <BookDetail book={book} articles={articles} />
    </main>
  );
}
