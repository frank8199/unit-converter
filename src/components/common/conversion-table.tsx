"use client";

import { useState } from "react";
import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import type { ConversionPair } from "@/lib/conversions/types";

interface ConversionTableLabels {
  title: string;
  colFrom: string;
  colTo: string;
  showMore: string;
  showLess: string;
}

interface ConversionTableProps {
  pair: ConversionPair;
  labels: ConversionTableLabels;
}

const INITIAL_ROW_COUNT = 20;
const TOTAL_ROW_COUNT = 100;

export default function ConversionTable({ pair, labels }: ConversionTableProps) {
  const [expanded, setExpanded] = useState(false);
  const rowCount = expanded ? TOTAL_ROW_COUNT : INITIAL_ROW_COUNT;
  const values = Array.from({ length: rowCount }, (_, i) => i + 1);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        {labels.title
          .replace("{from}", pair.from.name)
          .replace("{to}", pair.to.name)}
      </h2>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="px-4 py-2.5 text-start font-medium">
                {labels.colFrom
                  .replace("{from}", pair.from.name)
                  .replace("{fromSymbol}", pair.from.symbol)}
              </th>
              <th className="px-4 py-2.5 text-start font-medium">
                {labels.colTo
                  .replace("{to}", pair.to.name)
                  .replace("{toSymbol}", pair.to.symbol)}
              </th>
            </tr>
          </thead>
          <tbody>
            {values.map((val) => (
              <tr
                key={val}
                className="border-t hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-2">{val}</td>
                <td className="px-4 py-2 font-medium">
                  {formatNumber(doConvert(val, pair), 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        className="mt-3 inline-flex h-9 items-center justify-center rounded-md border bg-background px-4 text-sm font-medium transition-colors hover:bg-muted"
      >
        {expanded ? labels.showLess : labels.showMore}
      </button>
    </div>
  );
}
