"use client";

import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Clapperboard,
  Code2,
  Globe,
  LibraryBig,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

import { BackToTop } from "@/components/layout/back-to-top";

const navigationLinks = [
  {
    label: "کتاب‌ها",
    href: "/books",
    icon: BookOpen,
  },
  {
    label: "نویسندگان",
    href: "/authors",
    icon: LibraryBig,
  },
  {
    label: "اقتباس‌ها",
    href: "/adaptations",
    icon: Clapperboard,
  },
];

const accountLinks = [
  {
    label: "ورود و عضویت",
    href: "/login",
    icon: UserRound,
  },
  {
    label: "پروفایل کاربری",
    href: "/profile",
    icon: UserRound,
  },
  {
    label: "مشارکت و پیشنهاد محتوا",
    href: "/contribute",
    icon: BookOpen,
  },
];

const socialLinks = [
  {
    label: "اینستاگرام",
    icon: Globe,
    message: "به‌زودی در اینستاگرام همراه شما خواهیم بود.",
  },
  {
    label: "گیت‌هاب",
    icon: Code2,
    message: "به‌زودی صفحه گیت‌هاب پی‌رنگ را معرفی می‌کنیم.",
  },
  {
    label: "ارتباط با ما",
    icon: Mail,
    message: "راه‌های ارتباطی پی‌رنگ به‌زودی در دسترس خواهند بود.",
  },
];

export function Footer() {
  function handleSocialClick(message: string) {
    toast.info(message, {
      position: "top-center",
      duration: 3500,
    });
  }

  function handleNewsletterSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    toast.info("زیرساخت خبرنامه هنوز آماده نشده است؛ به‌زودی فعال خواهد شد.", {
      position: "top-center",
      duration: 4000,
    });
  }

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-orange-500/10 bg-muted/40 dark:bg-[oklch(0.15_0.015_45)]">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 inset-s-1/3 size-112 rounded-full bg-orange-500/10 blur-[120px] dark:bg-orange-500/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 inset-e-0 size-72 rounded-full bg-orange-500/5 blur-[100px]"
      />

      {/* Top border and back to top */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-start">
        <div className="h-px flex-1 bg-orange-500/20" />
        <BackToTop />
        <div className="h-px flex-1 bg-orange-500/20" />
      </div>

      <div className="relative mx-auto w-[95%] max-w-7xl px-4 pb-8 pt-16 sm:px-6 sm:pt-20">
        {/* Main footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr] lg:gap-10">
          {/* Brand and newsletter */}
          <section className="lg:pe-8">
            <Link
              href="/"
              aria-label="صفحه اصلی پی‌رنگ"
              className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <Image
                src="/assets/logo/logo.png"
                alt="پی‌رنگ"
                width={100}
                height={42}
                className="h-auto w-24 object-contain"
              />
              <Image
                src="/assets/icon/payrang-icon.png"
                alt=""
                width={30}
                height={30}
                aria-hidden="true"
                className="size-7 object-contain"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-8 text-muted-foreground">
              پی‌رنگ، جایی برای کشف کتاب‌ها، آشنایی با نویسندگان و دنبال کردن
              داستان‌هایی که از کتاب تا پرده جان می‌گیرند.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-3 py-1.5 text-xs font-medium text-orange-600 dark:text-orange-400">
              <Sparkles className="size-3.5" />
              <span>از کتاب تا پرده</span>
            </div>

            {/* Newsletter */}
            <div className="mt-9 max-w-md">
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-orange-500" />
                <h3 className="text-sm font-bold">همراه خبرهای پی‌رنگ باشید</h3>
              </div>

              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                از کتاب‌های تازه، نقدها و اتفاقات پی‌رنگ باخبر شوید.
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                className="mt-4 flex overflow-hidden rounded-xl border border-border/70 bg-background/70 p-1 shadow-sm transition-colors focus-within:border-orange-500/50 dark:bg-background/30"
              >
                <input
                  type="email"
                  required
                  placeholder="آدرس ایمیل شما"
                  aria-label="آدرس ایمیل برای عضویت در خبرنامه"
                  className="min-w-0 flex-1 bg-transparent px-3 text-xs text-foreground outline-none placeholder:text-muted-foreground/70"
                />

                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-orange-500 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 active:scale-95"
                >
                  عضویت
                </button>
              </form>

              <p className="mt-2 text-[11px] text-muted-foreground/70">
                سرویس خبرنامه به‌زودی فعال می‌شود.
              </p>
            </div>
          </section>

          {/* Navigation */}
          <section>
            <h3 className="text-sm font-extrabold">گشت‌وگذار در پی‌رنگ</h3>

            <ul className="mt-5 space-y-4">
              {navigationLinks.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-orange-500"
                  >
                    <Icon className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
                    <span>{label}</span>
                    <ArrowLeft className="size-3 opacity-0 transition-all duration-200 group-hover:-translate-x-0.5 group-hover:opacity-70" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Account and participation */}
          <section>
            <h3 className="text-sm font-extrabold">همراهی با پی‌رنگ</h3>

            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              با عضویت در پی‌رنگ، در دنیای کتاب‌ها و نقدها مشارکت کنید.
            </p>

            <ul className="mt-5 space-y-4">
              {accountLinks.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-orange-500"
                  >
                    <Icon className="size-4 transition-transform group-hover:-translate-x-1" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-orange-500/15 bg-orange-500/5 p-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-orange-600 dark:text-orange-400">
                <MessageCircle className="size-4" />
                <span>صدای شما مهم است</span>
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                پیشنهادها و دیدگاه‌های شما به بهتر شدن پی‌رنگ کمک می‌کنند.
              </p>
            </div>
          </section>

          {/* Social */}
          <section>
            <h3 className="text-sm font-extrabold">پی‌رنگ در کنار شما</h3>

            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              برای دنبال کردن فعالیت‌های پی‌رنگ، به‌زودی در شبکه‌های اجتماعی
              همراه شما خواهیم بود.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, icon: Icon, message }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  title={label}
                  onClick={() => handleSocialClick(message)}
                  className="group flex size-11 items-center justify-center rounded-xl border border-border/70 bg-background/60 text-muted-foreground shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-500 hover:shadow-md hover:shadow-orange-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:bg-background/30"
                >
                  <Icon className="size-4.5 transition-transform duration-200 group-hover:scale-110" />
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-orange-500" />
              <span>ساخته‌شده برای دوستداران کتاب</span>
            </div>
          </section>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© ۱۴۰۵ پی‌رنگ. تمامی حقوق محفوظ است.</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/privacy"
              className="transition-colors hover:text-orange-500"
            >
              حریم خصوصی
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-orange-500"
            >
              قوانین و مقررات
            </Link>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 font-medium text-orange-600 transition-colors hover:text-orange-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 dark:text-orange-400"
            >
              <ArrowUp className="size-3.5" />
              بازگشت به بالا
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
