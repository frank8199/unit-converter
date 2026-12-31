"use client";

import { useState, useMemo } from "react";
import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import { tUnitName } from "@/lib/translations";
import type { ConversionPair } from "@/lib/conversions/types";
import type { Locale } from "@/app/[lang]/dictionaries";

interface BatchConversionProps {
  pair: ConversionPair;
  decimal: number;
  dict: {
    batch?: Record<string, string>;
  };
  lang: Locale;
}

export default function BatchConversion({
  pair,
  decimal,
  dict,
  lang,
}: BatchConversionProps) {
  const [raw, setRaw] = useState("");

  const results = useMemo(() => {
    if (!raw.trim()) return [];
    const lines = raw.split(/[\n,;]+/);
    const parsed: { input: string; value: number | null; result: string }[] = [];
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      const n = Number(trimmed);
      if (isNaN(n)) {
        parsed.push({ input: trimmed, value: null, result: "—" });
      } else {
        parsed.push({
          input: trimmed,
          value: n,
          result: formatNumber(doConvert(n, pair), decimal),
        });
      }
    }
    return parsed;
  }, [raw, pair, decimal]);

  const total = results.filter((r) => r.value !== null).length;

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">
          {dict.batch?.label
            ? dict.batch.label.replace("{from}", tUnitName(pair.from.name, lang)).replace("{to}", tUnitName(pair.to.name, lang))
            : `${tUnitName(pair.from.name, lang)} → ${tUnitName(pair.to.name, lang)}`}
        </label>
        <textarea
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          placeholder={dict.batch?.placeholder || `Enter values, one per line or separated by commas...\n1\n2\n5\n10\n100`}
          rows={5}
          className="w-full rounded-lg border bg-background px-3 py-2 text-sm font-mono resize-y min-h-[120px] focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {results.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {total} {dict.batch?.converted || "converted"}
            </span>
            {results.some((r) => r.value === null) && (
              <span className="text-xs text-destructive">
                {dict.batch?.invalid || "Skipped invalid entries"}
              </span>
            )}
          </div>
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="px-3 py-2 text-start font-medium text-muted-foreground">
                    {pair.from.symbol}
                  </th>
                  <th className="px-3 py-2 text-start font-medium text-muted-foreground">
                    {pair.to.symbol}
                  </th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-t">
                    <td className="px-3 py-1.5 font-mono tabular-nums">
                      {r.input}
                    </td>
                    <td className="px-3 py-1.5 font-mono tabular-nums font-semibold">
                      {r.result} {r.value !== null ? pair.to.symbol : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
