"use client";

const tabs = [
  {
    id: "about",
    label: "معرفی کتاب",
  },
  {
    id: "reviews",
    label: "نقد و بررسی‌ها",
  },
  {
    id: "similar",
    label: "کتاب‌های مشابه",
  },
  {
    id: "author",
    label: "درباره نویسنده",
  },
];

import { useNavigationVisibility } from "@/components/layout/navigation-visibility-provider";

type BookDetailTabsProps = {
  activeTab: string;
  onChange: (tab: string) => void;
};

export function BookDetailTabs({ activeTab, onChange }: BookDetailTabsProps) {
  const { isScrolled, isNavVisible } = useNavigationVisibility();

  const isNavigationShowing = isScrolled && isNavVisible;

  return (
    <nav
      aria-label="بخش‌های کتاب"
      className={`
        sticky z-30
        ${isNavigationShowing ? "top-14 sm:top-29" : "top-14 sm:top-18"}
        overflow-x-auto rounded-2xl border border-border/60 bg-background/90 p-1.5
        shadow-lg shadow-black/5 backdrop-blur-xl scrollbar-none
      `}
    >
      <div className="flex min-w-max items-center gap-1.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(tab.id)}
              className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                isActive
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
