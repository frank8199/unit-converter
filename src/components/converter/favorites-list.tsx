"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { getAll, toggle, type FavoriteEntry } from "@/lib/favorites";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/app/[lang]/dictionaries";

interface FavoritesListLabels {
  unfavoritedToast: string;
  removeFavorite: string;
  backToHome: string;
  emptyHeading: string;
  emptyDescription: string;
}

export default function FavoritesList({
  lang,
  labels,
}: {
  lang: Locale;
  labels: FavoritesListLabels;
}) {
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

  const handleRemove = useCallback(
    (entry: FavoriteEntry) => {
      toggle(entry);
      setItems(getAll());
      toast(labels.unfavoritedToast, {
        duration: 2000,
      });
    },
    [labels]
  );

  if (!mounted) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-16 animate-skeleton rounded-lg bg-muted/60" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-16 space-y-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mx-auto text-muted-foreground"
        >
          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
        </svg>
        <h2 className="text-xl font-semibold">{labels.emptyHeading}</h2>
        <p className="text-muted-foreground">{labels.emptyDescription}</p>
        <Link href={`/${lang}`}>
          <Button variant="outline" size="sm">
            {labels.backToHome}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((f) => (
        <div
          key={f.slug}
          className="flex items-center gap-4 rounded-lg border bg-card p-4 hover:bg-muted/30 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-yellow-500 shrink-0"
          >
            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
          </svg>

          <Link
            href={`/${lang}/${f.catId}/${f.slug}`}
            className="flex-1 min-w-0"
          >
            <div className="font-medium truncate">
              {f.fromLabel} <span className="text-muted-foreground">→</span>{" "}
              {f.toLabel}
            </div>
            <div className="text-xs text-muted-foreground">
              {f.fromSymbol} → {f.toSymbol}
            </div>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleRemove(f)}
            aria-label={labels.removeFavorite}
            title={labels.removeFavorite}
            className="shrink-0 text-muted-foreground hover:text-destructive"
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
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
          </Button>
        </div>
      ))}
    </div>
  );
}
