"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { getAllPairs, getCategory } from "@/lib/conversions/registry";
import { tUnitName, tCategoryName } from "@/lib/translations";
import type { Locale } from "@/app/[lang]/dictionaries";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandItem,
} from "@/components/ui/command";
import type { Dictionary } from "@/app/[lang]/dictionaries";

interface CommandPaletteProps {
  lang: Locale;
  dict: Dictionary;
}

export default function CommandPalette({ lang, dict }: CommandPaletteProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const items = useMemo(() => {
    const pairs = getAllPairs();
    return pairs.map((pair) => {
      const fromName = tUnitName(pair.from.name, lang);
      const toName = tUnitName(pair.to.name, lang);
      const cat = getCategory(pair.categoryId);
      const catName = cat ? tCategoryName(cat.name, lang) : pair.categoryId;
      return {
        ...pair,
        catId: pair.categoryId,
        catName,
        fromName,
        toName,
      };
    });
  }, [lang]);

  const total = items.length;

  useEffect(() => {
    function down(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    }
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  useEffect(() => {
    function onSearchTrigger() {
      setOpen(true);
    }
    window.addEventListener("open-command-palette", onSearchTrigger);
    return () => window.removeEventListener("open-command-palette", onSearchTrigger);
  }, []);

  const select = useCallback(
    (catId: string, slug: string) => {
      setOpen(false);
      router.push(`/${lang}/${catId}/${slug}`);
    },
    [lang, router]
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg p-0 gap-0">
        <DialogTitle className="sr-only">{dict.common.search || "Search"}</DialogTitle>
        <Command>
          <CommandInput
            placeholder={dict.common.searchPlaceholder || `Search ${total} conversions...`}
          />
          <CommandList>
            <CommandEmpty>{dict.common.noResults || "No results found."}</CommandEmpty>
            {items.map((p) => (
              <CommandItem
                key={`${p.catId}/${p.id}`}
                value={`${p.fromName} ${p.toName} ${p.from.symbol} ${p.to.symbol} ${p.catName} ${p.id}`}
                onSelect={() => select(p.catId, p.id)}
              >
                <span className="font-medium">{p.fromName}</span>
                <span className="text-muted-foreground">→</span>
                <span className="font-medium">{p.toName}</span>
                <span className="ms-auto text-xs text-muted-foreground shrink-0">
                  {p.from.symbol} → {p.to.symbol}
                </span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

