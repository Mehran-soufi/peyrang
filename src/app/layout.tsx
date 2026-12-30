import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "./globals.css";

import { ThemeProvider } from "@/components/theme/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://peyrangbook.ir",
);

const isProductionSite = siteUrl.origin === "https://peyrangbook.ir";

export const metadata: Metadata = {
  metadataBase: siteUrl,

  title: {
    default: "پی‌رنگ | دنیای کتاب و اقتباس",
    template: "%s | پی‌رنگ",
  },

  description:
    "پی‌رنگ؛ پلتفرمی برای کشف، معرفی و دنبال کردن کتاب‌ها و اقتباس‌های سینمایی و تلویزیونی.",

  robots: {
    index: isProductionSite,
    follow: isProductionSite,
    googleBot: {
      index: isProductionSite,
      follow: isProductionSite,
    },
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "پی‌رنگ",
    title: "پی‌رنگ | دنیای کتاب و اقتباس",
    description:
      "پی‌رنگ؛ پلتفرمی برای کشف، معرفی و دنبال کردن کتاب‌ها و اقتباس‌های سینمایی و تلویزیونی.",
    images: [
      {
        url: "/assets/images/hero/peyrang-hero.jpg",
        alt: "پی‌رنگ؛ دنیای کتاب و اقتباس",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "پی‌رنگ | دنیای کتاب و اقتباس",
    description:
      "پی‌رنگ؛ پلتفرمی برای کشف، معرفی و دنبال کردن کتاب‌ها و اقتباس‌های سینمایی و تلویزیونی.",
    images: ["/assets/images/hero/peyrang-hero.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl.origin}/#organization`,
      name: "پی‌رنگ",
      alternateName: "Peyrang",
      url: siteUrl.origin,
      description:
        "پی‌رنگ؛ پلتفرمی برای کشف، معرفی و دنبال کردن کتاب‌ها و اقتباس‌های سینمایی و تلویزیونی.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl.origin}/#website`,
      name: "پی‌رنگ",
      alternateName: "Peyrang",
      url: siteUrl.origin,
      inLanguage: "fa-IR",
      publisher: {
        "@id": `${siteUrl.origin}/#organization`,
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="min-h-full flex flex-col transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Toaster />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
