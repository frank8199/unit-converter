"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAll, type FavoriteEntry } from "@/lib/favorites";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export default function FavoriteConversions({ lang, dict }: { lang: string; dict: Dictionary }) {
  const [items, setItems] = useState<FavoriteEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(getAll());
    setMounted(true);
    function onStorage() {
      setItems(getAll());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (!mounted || items.length === 0) return null;

  return (
    <section className="mb-12 sm:mb-16">
      <h2 className="text-xl font-semibold mb-6">{dict.common.favorites}</h2>
      <div className="flex flex-wrap gap-2">
        {items.map((f) => (
          <Link key={f.slug} href={`/${lang}/${f.catId}/${f.slug}`}>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-sm hover:bg-muted transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-yellow-500 shrink-0"
              >
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
              </svg>
              <span>{f.fromLabel}</span>
              <span className="text-muted-foreground">→</span>
              <span>{f.toLabel}</span>
            </button>
          </Link>
        ))}
      </div>
    </section>
  );
}
