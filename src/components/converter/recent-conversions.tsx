"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export interface RecentEntry {
  slug: string;
  catId: string;
  fromLabel: string;
  toLabel: string;
  fromSymbol: string;
  toSymbol: string;
}

const STORAGE_KEY = "recent-conversions";
const MAX = 5;

function load(): RecentEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addRecent(entry: RecentEntry) {
  try {
    const list = load().filter((e) => e.slug !== entry.slug);
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX)));
  } catch {
    // ignore
  }
}

export default function RecentConversions({ lang, dict }: { lang: string; dict: Dictionary }) {
  const [items, setItems] = useState<RecentEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(load());
    setMounted(true);
    function onStorage() {
      setItems(load());
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (!mounted || items.length === 0) return null;

  return (
    <div className="mt-6 pt-6 border-t">
      <h3 className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">
        {dict.common.recentTitle}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((e) => (
          <Link
            key={e.slug}
            href={`/${lang}/${e.catId}/${e.slug}`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border text-xs hover:bg-muted transition-colors"
          >
            <span>{e.fromLabel}</span>
            <span className="text-muted-foreground">→</span>
            <span>{e.toLabel}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
