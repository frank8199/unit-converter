"use client";

import { useState } from "react";
import BatchConversion from "./batch-conversion";
import MultiUnitDisplay from "./multi-unit-display";
import type { ConversionPair } from "@/lib/conversions/types";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";

interface ConverterTabsProps {
  pair: ConversionPair;
  categoryId: string;
  decimal: number;
  dict: Dictionary;
  lang: Locale;
}

type Tab = "multi" | "batch";

export default function ConverterTabs({
  pair,
  categoryId,
  decimal,
  dict,
  lang,
}: ConverterTabsProps) {
  const [tab, setTab] = useState<Tab>("multi");

  return (
    <div className="space-y-4">
      <div className="flex border-b">
        <button
          type="button"
          onClick={() => setTab("multi")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            tab === "multi"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          {dict.multi?.tabLabel || "Multi"}
        </button>
        <button
          type="button"
          onClick={() => setTab("batch")}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            tab === "batch"
              ? "border-foreground text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          {dict.batch?.tabLabel || "Batch"}
        </button>
      </div>

      {tab === "multi" && (
        <MultiUnitDisplay
          sourceUnit={pair.from}
          categoryId={categoryId}
          initialValue={pair.quickPresets[0] || 1}
          decimal={decimal}
          dict={dict}
          lang={lang}
        />
      )}

      {tab === "batch" && (
        <BatchConversion
          pair={pair}
          decimal={decimal}
          dict={dict}
          lang={lang}
        />
      )}
    </div>
  );
}
