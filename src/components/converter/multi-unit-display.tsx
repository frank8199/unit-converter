"use client";

import { useMemo, useState, useCallback, useId } from "react";
import { Input } from "@/components/ui/input";
import { getMultiConversions } from "@/lib/multi-convert";
import { getAllPairs } from "@/lib/conversions/registry";
import { tUnitName } from "@/lib/translations";
import type { Locale } from "@/app/[lang]/dictionaries";

type DictionarySlice = Record<string, string>;

interface MultiUnitDisplayProps {
  sourceUnit: { name: string; symbol: string; system: "imperial" | "metric" };
  categoryId: string;
  initialValue: number;
  decimal: number;
  dict: {
    multi?: DictionarySlice;
    converter: DictionarySlice;
    common: DictionarySlice;
  };
  lang: Locale;
}

export default function MultiUnitDisplay({
  sourceUnit,
  categoryId,
  initialValue,
  decimal,
  dict,
  lang,
}: MultiUnitDisplayProps) {
  const [src, setSrc] = useState(sourceUnit);
  const [value, setValue] = useState(String(initialValue));
  const num = parseFloat(value);
  const valid = !isNaN(num) && value !== "";

  const allPairs = useMemo(() => getAllPairs().filter((p) => p.categoryId === categoryId), [categoryId]);

  const unitInfoMap = useMemo(() => {
    const map = new Map<string, { symbol: string; system: "imperial" | "metric" }>();
    for (const p of allPairs) {
      if (!map.has(p.from.name)) map.set(p.from.name, { symbol: p.from.symbol, system: p.from.system });
      if (!map.has(p.to.name)) map.set(p.to.name, { symbol: p.to.symbol, system: p.to.system });
    }
    return map;
  }, [allPairs]);

  const results = useMemo(() => {
    if (!valid) return [];
    return getMultiConversions(src, num, allPairs, decimal);
  }, [src, num, allPairs, decimal, valid]);

  const handleReverse = useCallback(
    (unitName: string) => {
      const info = unitInfoMap.get(unitName);
      if (info) setSrc({ name: unitName, ...info });
    },
    [unitInfoMap]
  );

  const imperial = results.filter((r) => r.system === "imperial");
  const metric = results.filter((r) => r.system === "metric");

  const impMax = useMemo(() => Math.max(...imperial.map((r) => r.value), 0), [imperial]);
  const metMax = useMemo(() => Math.max(...metric.map((r) => r.value), 0), [metric]);

  const inputId = useId();

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  }, []);

  function resultRows(items: typeof results, maxVal: number) {
    const barColor = src.system === "imperial" ? "bg-amber-500/25" : "bg-sky-500/25";
    return items.map((r) => (
      <button
        type="button"
        key={r.toName}
        onClick={() => handleReverse(r.toName)}
        className="relative w-full rounded-lg bg-muted/50 overflow-hidden text-left cursor-pointer hover:bg-muted/70 transition-colors"
      >
        <div
          className={`absolute inset-y-0 start-0 rounded-lg transition-all duration-500 ease-out ${barColor}`}
          style={{ width: `${maxVal > 0 ? (r.value / maxVal) * 100 : 0}%` }}
        />
        <div className="relative flex items-center justify-between px-3 py-2">
          <span className="text-sm">{tUnitName(r.toName, lang)}</span>
          <span className="text-sm font-semibold tabular-nums">
            {r.value} <span className="text-xs text-foreground/60">{r.toSymbol}</span>
          </span>
        </div>
      </button>
    ));
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label htmlFor={inputId} className="text-sm font-medium text-muted-foreground whitespace-nowrap">
          {tUnitName(src.name, lang)}
        </label>
        <Input
          id={inputId}
          type="number"
          inputMode="decimal"
          value={value}
          onChange={handleChange}
          className="h-10 w-40 text-base"
        />
        <span className="text-sm font-semibold text-muted-foreground">
          {src.symbol}
        </span>
      </div>

      {valid && results.length > 0 && (
        <>
          {dict.multi?.title && (
            <p className="text-sm font-semibold">
              {dict.multi.title.replace("{unit}", tUnitName(src.name, lang))}
            </p>
          )}
          {dict.multi?.description && (
            <p className="text-xs text-muted-foreground">
              {dict.multi.description.replace("{value}", String(num)).replace("{symbol}", src.symbol)}
            </p>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {imperial.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                {dict.converter.imperialLabel}
              </p>
              <div className="space-y-1.5">
                {resultRows(imperial, impMax)}
              </div>
            </div>
          )}
          {metric.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                {dict.converter.metricLabel}
              </p>
              <div className="space-y-1.5">
                {resultRows(metric, metMax)}
              </div>
            </div>
          )}
        </div>
        </>
      )}

      {valid && results.length === 0 && (
        <p className="text-sm text-muted-foreground">{dict.common.noResults || "No results found."}</p>
      )}
    </div>
  );
}
