import type { BookDetail as BookDetailData } from "@/lib/supabase/queries/books";

type BookAboutProps = {
  book: BookDetailData;
};

export function BookAbout({ book }: BookAboutProps) {
  return (
    <section className="w-full min-w-0">
      <div className="rounded-2xl border border-border/60 bg-background/45 p-5 backdrop-blur-md sm:p-8">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-orange-500" />
          <div>
            <h2 className="text-xl font-black">درباره کتاب</h2>
            <p className="mt-1 text-xs text-muted-foreground">معرفی و خلاصهٔ اثر</p>
          </div>
        </div>

        {book.description ? (
          <p className="mt-5 max-w-4xl whitespace-pre-line text-sm leading-8 text-muted-foreground sm:text-base">
            {book.description}
          </p>
        ) : (
          <p className="mt-5 rounded-xl border border-dashed border-border bg-muted/30 p-4 text-sm leading-7 text-muted-foreground">
            معرفی این کتاب هنوز ثبت نشده است.
          </p>
        )}
      </div>
    </section>
  );
}
