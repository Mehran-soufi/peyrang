import Image from "next/image";
import Link from "next/link";
import { BookOpen, CalendarDays, FileText, Globe2, Star } from "lucide-react";

import { BookActions } from "@/components/books/book-actions";

import type { BookDetail as BookDetailData } from "@/lib/supabase/queries/books";
import { FavoriteButton } from "./favorite-button";
import { ShareBookButton } from "./share-book-button";

type BookHeroProps = {
  book: BookDetailData;
};

const languageLabels: Record<string, string> = {
  fa: "فارسی",
  en: "انگلیسی",
  ar: "عربی",
  fr: "فرانسوی",
  de: "آلمانی",
  es: "اسپانیایی",
  it: "ایتالیایی",
  ru: "روسی",
  tr: "ترکی",
};

export function BookHero({ book }: BookHeroProps) {
  const metadataItems = [
    book.publicationYear
      ? {
          label: "سال انتشار",
          value: book.publicationYear.toLocaleString("fa-IR"),
          icon: CalendarDays,
        }
      : null,
    book.pageCount
      ? {
          label: "تعداد صفحات",
          value: `${book.pageCount.toLocaleString("fa-IR")} صفحه`,
          icon: FileText,
        }
      : null,
    book.language
      ? {
          label: "زبان",
          value: languageLabels[book.language] ?? book.language,
          icon: Globe2,
        }
      : null,
  ].filter((item) => item !== null);

  return (
    <section className="relative isolate w-full overflow-hidden border-y border-border/50">
      {book.cover ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <Image
            src={book.cover}
            alt=""
            fill
            sizes="100vw"
            className="scale-110 object-cover opacity-15 blur-3xl"
          />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-2xl" />
          <div className="absolute inset-0 bg-linear-to-b from-background/30 via-background/80 to-background" />
        </div>
      ) : null}

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(250px,0.8fr)] lg:items-center lg:gap-10">
          <div className="flex flex-col items-center gap-7 sm:flex-row sm:items-start sm:gap-8">
            <div className="relative aspect-[2/3] w-48 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-2xl shadow-black/30 sm:w-52 md:w-60">
              {book.cover ? (
                <Image
                  src={book.cover}
                  alt={`جلد کتاب ${book.title}`}
                  fill
                  sizes="(max-width: 640px) 192px, (max-width: 768px) 208px, 240px"
                  priority
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <BookOpen className="size-12 text-muted-foreground" aria-hidden="true" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 self-stretch py-1 text-center sm:py-2 sm:text-right">
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <FavoriteButton bookId={book.id} />
                <ShareBookButton title={book.title} />
              </div>

              <p className="mt-6 text-xs font-bold tracking-wide text-orange-500 sm:mt-8">
                معرفی کتاب
              </p>
              <h1 className="mt-2 text-3xl leading-tight font-black tracking-tight sm:text-4xl md:text-5xl">
                {book.title}
              </h1>

              {book.originalTitle ? (
                <p dir="auto" className="mt-2 text-sm text-muted-foreground sm:text-base">
                  {book.originalTitle}
                </p>
              ) : null}

              {book.author ? (
                <Link
                  href={`/authors/${book.author.slug}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3.5 py-2 text-sm font-bold text-orange-500 transition-colors hover:border-orange-500/40 hover:bg-orange-500/15"
                >
                  <span className="text-muted-foreground">نوشتهٔ</span>
                  {book.author.name}
                </Link>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-3 py-1.5">
                  <Star className="size-4 fill-orange-500 text-orange-500" aria-hidden="true" />
                  <span className="text-sm font-extrabold tabular-nums">
                    {book.ratingAverage !== null
                      ? book.ratingAverage.toLocaleString("fa-IR", {
                          minimumFractionDigits: 1,
                          maximumFractionDigits: 1,
                        })
                      : "امتیاز ثبت نشده"}
                  </span>
                </div>
                {book.ratingCount > 0 ? (
                  <span className="text-xs text-muted-foreground">
                    {book.ratingCount.toLocaleString("fa-IR")} رأی ثبت‌شده
                  </span>
                ) : null}
              </div>

              {book.genres.length > 0 ? (
                <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {book.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="rounded-full border border-border/70 bg-background/45 px-3 py-1.5 text-xs font-medium text-muted-foreground"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="mt-6 flex justify-center sm:justify-start">
                <BookActions />
              </div>
            </div>
          </div>

          <aside className="min-w-0 rounded-2xl border border-border/60 bg-background/55 p-4 shadow-lg shadow-black/5 backdrop-blur-md sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-extrabold">مشخصات کتاب</h2>
              <BookOpen className="size-5 text-orange-500" aria-hidden="true" />
            </div>

            {metadataItems.length > 0 ? (
              <dl className="mt-4 grid grid-cols-2 gap-3">
                {metadataItems.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-border/50 bg-background/55 p-3"
                  >
                    <Icon className="size-4 text-orange-500" aria-hidden="true" />
                    <dt className="mt-3 text-[11px] text-muted-foreground">{label}</dt>
                    <dd className="mt-1 text-sm font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-4 rounded-xl bg-muted/50 p-3 text-xs leading-6 text-muted-foreground">
                اطلاعات تکمیلی این کتاب هنوز ثبت نشده است.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
