"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site-config";
import { getLocalizedSceneCategories } from "@/lib/translations";
import type { Locale, Dictionary } from "@/app/[lang]/dictionaries";
import LangSwitcher from "./lang-switcher";
import ThemeToggle from "./theme-toggle";

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export default function Header({ lang, dict }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const scenes = getLocalizedSceneCategories(lang);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 flex h-14 items-center justify-between">
        <Link href={`/${lang}`} className="flex items-center gap-2 font-bold text-lg shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-primary"
          >
            <path d="M7 16V4m0 0L3 8m4-4l4 4" />
            <path d="M17 8v12m0 0l4-4m-4 4l-4-4" />
          </svg>
          <span>{siteConfig.name}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <div className="flex items-center gap-1 overflow-x-auto">
            {scenes.map((scene) => (
              <Link key={scene.id} href={`/${lang}/${scene.id}`}>
                <Button variant="ghost" size="sm" className="text-sm whitespace-nowrap">
                  {scene.name}
                </Button>
              </Link>
            ))}
            <Link href={`/${lang}/articles`}>
              <Button variant="ghost" size="sm" className="text-sm whitespace-nowrap">
                {(dict.articles as Record<string, string>).articlesTitle ?? "Guides"}
              </Button>
            </Link>
            <Link href={`/${lang}/favorites`}>
              <Button
                variant="ghost"
                size="sm"
                className="text-sm"
                aria-label={dict.common.favoritesLink}
                title={dict.common.favoritesLink}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-yellow-500"
                >
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </Button>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="flex items-center justify-center w-8 h-8 rounded-md border bg-background hover:bg-muted transition-colors shrink-0"
            aria-label={dict.common.search || "Search"}
            title={`${dict.common.search || "Search"} (Ctrl+K)`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
          <LangSwitcher lang={lang} />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="flex items-center justify-center w-8 h-8 rounded-md border bg-background hover:bg-muted transition-colors shrink-0"
            aria-label={dict.common.search || "Search"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
          <ThemeToggle />
          <LangSwitcher lang={lang} />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="md:hidden"
              aria-label="Open navigation menu"
              render={
                <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                  </svg>
                </Button>
              }
            />
            <SheetContent side={lang === "ar" ? "right" : "left"} className="w-[280px] px-4 pt-12">
              <nav className="flex flex-col gap-2">
                <Link
                  href={`/${lang}`}
                  onClick={() => setOpen(false)}
                  className="py-2 text-sm font-medium hover:text-primary"
                >
                  {dict.common.home}
                </Link>
                {scenes.map((scene) => (
                  <Link
                    key={scene.id}
                    href={`/${lang}/${scene.id}`}
                    onClick={() => setOpen(false)}
                    className="py-2 text-sm font-medium hover:text-primary"
                  >
                    {scene.name}
                  </Link>
                ))}
                <Separator className="my-2" />
                <Link
                  href={`/${lang}/articles`}
                  onClick={() => setOpen(false)}
                  className="py-2 text-sm font-medium hover:text-primary"
                >
                  {(dict.articles as Record<string, string>).articlesTitle ?? "Guides"}
                </Link>
                <Link
                  href={`/${lang}/favorites`}
                  onClick={() => setOpen(false)}
                  className="py-2 text-sm font-medium hover:text-primary flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-yellow-500"
                  >
                    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                  </svg>
                  {dict.common.favoritesLink}
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
