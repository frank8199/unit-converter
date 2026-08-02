"use client";

import { useState, useEffect } from "react";
import { getAll, isFavorited, toggle, type FavoriteEntry } from "@/lib/favorites";
import { toast } from "sonner";
import type { Dictionary } from "@/app/[lang]/dictionaries";

interface FavoriteToggleProps {
  entry: FavoriteEntry;
  dict: Dictionary;
}

export default function FavoriteToggle({ entry, dict }: FavoriteToggleProps) {
  const [faved, setFaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setFaved(isFavorited(entry.slug));
    setMounted(true);
  }, [entry.slug]);

  function handleClick() {
    const added = toggle(entry);
    setFaved(added);
    if (added) {
      toast(dict.common.favoritedToast, { duration: 1500 });
    } else {
      toast(dict.common.unfavoritedToast, { duration: 1500 });
    }
  }

  if (!mounted) return <span className="w-8 h-8" />;

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex items-center justify-center w-8 h-8 rounded-md border transition-colors shrink-0 ${
        faved
          ? "bg-yellow-100 border-yellow-400 text-yellow-600 dark:bg-yellow-900/30 dark:border-yellow-600 dark:text-yellow-400"
          : "bg-background hover:bg-muted"
      }`}
      aria-label={faved ? dict.common.unfavorite : dict.common.favorite}
      title={faved ? dict.common.unfavorite : dict.common.favorite}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={faved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
      </svg>
    </button>
  );
}
