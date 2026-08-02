"use client";

import { useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNumber, copyToClipboard } from "@/lib/utils";
import { doConvert, doReverse } from "@/lib/conversions/types";
import type { ConversionPair } from "@/lib/conversions/types";

interface DualInputProps {
  pair: ConversionPair;
  initialValue?: number;
  initialDecimal?: number;
}

export default function DualInput({
  pair,
  initialValue,
  initialDecimal = 4,
}: DualInputProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [leftValue, setLeftValue] = useState<string>(() => {
    if (initialValue !== undefined) return String(initialValue);
    const v = searchParams.get("value");
    return v || "";
  });
  const [rightValue, setRightValue] = useState<string>(() => {
    if (initialValue !== undefined)
      return formatNumber(doConvert(initialValue, pair), initialDecimal);
    const v = searchParams.get("value");
    if (v) return formatNumber(doConvert(Number(v), pair), initialDecimal);
    return "";
  });

  const [decimal, setDecimal] = useState(
    () => Number(searchParams.get("dec") ?? initialDecimal)
  );
  const [copied, setCopied] = useState(false);

  const buildUrl = useCallback(
    (value: string, dec: number) => {
      const params = new URLSearchParams();
      if (value) params.set("value", String(value));
      if (dec !== initialDecimal) params.set("dec", String(dec));
      const qs = params.toString();
      router.replace(qs ? `?${qs}` : "", { scroll: false });
    },
    [router, initialDecimal]
  );

  const updateLeft = useCallback(
    (value: string) => {
      setLeftValue(value);
      if (value === "" || isNaN(Number(value))) {
        setRightValue("");
        buildUrl("", decimal);
        return;
      }
      const result = doConvert(Number(value), pair);
      setRightValue(formatNumber(result, decimal));
      buildUrl(value, decimal);
    },
    [pair, decimal, buildUrl]
  );

  const updateRight = useCallback(
    (value: string) => {
      setRightValue(value);
      if (value === "" || isNaN(Number(value))) {
        setLeftValue("");
        buildUrl("", decimal);
        return;
      }
      const result = doReverse(Number(value), pair);
      setLeftValue(formatNumber(result, decimal));
      buildUrl(formatNumber(result, decimal), decimal);
    },
    [pair, decimal, buildUrl]
  );

  const handleDecimalChange = (val: string | null) => {
    if (val === null) return;
    const d = Number(val);
    setDecimal(d);
    if (leftValue && !isNaN(Number(leftValue))) {
      setRightValue(formatNumber(doConvert(Number(leftValue), pair), d));
    }
    const params = new URLSearchParams(searchParams.toString());
    params.set("dec", String(d));
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const handleCopy = async () => {
    const text = `${
      leftValue ? `${leftValue} ${pair.from.symbol} = ` : ""
    }${rightValue} ${pair.to.symbol}`;
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSwap = () => {
    const currentRight = rightValue;
    updateLeft(currentRight);
  };

  const handlePreset = (value: number) => {
    setLeftValue(String(value));
    setRightValue(formatNumber(doConvert(value, pair), decimal));
    buildUrl(String(value), decimal);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex-1 space-y-1.5">
          <label className="text-sm font-medium text-muted-foreground">
            {pair.from.name}
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              inputMode="decimal"
              placeholder={`Enter ${pair.from.name.toLowerCase()}`}
              value={leftValue}
              onChange={(e) => updateLeft(e.target.value)}
              className="text-lg h-12"
            />
            <span className="text-sm font-semibold text-muted-foreground whitespace-nowrap min-w-[3ch]">
              {pair.from.symbol}
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleSwap}
          className="self-end sm:self-end mt-0 rounded-full shrink-0"
          aria-label="Swap direction"
          title="Swap direction"
        >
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
            <path d="M7 16V4m0 0L3 8m4-4l4 4" />
            <path d="M17 8v12m0 0l4-4m-4 4l-4-4" />
          </svg>
        </Button>

        <div className="flex-1 space-y-1.5">
          <label className="text-sm font-medium text-muted-foreground">
            {pair.to.name}
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              inputMode="decimal"
              placeholder={`Enter ${pair.to.name.toLowerCase()}`}
              value={rightValue}
              onChange={(e) => updateRight(e.target.value)}
              className="text-lg h-12"
            />
            <span className="text-sm font-semibold text-muted-foreground whitespace-nowrap min-w-[3ch]">
              {pair.to.symbol}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Decimals:</span>
          <Select value={String(decimal)} onValueChange={handleDecimalChange}>
            <SelectTrigger className="w-[80px] h-8 text-sm" aria-label="Decimal places">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[0, 1, 2, 3, 4, 5, 6].map((d) => (
                <SelectItem key={d} value={String(d)}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="h-8"
        >
          {copied ? "Copied" : "Copy"}
        </Button>

        <span className="text-xs text-muted-foreground">
          {pair.formula}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted-foreground self-center mr-1">
          Quick:
        </span>
        {pair.quickPresets.map((val) => (
          <Button
            key={val}
            variant="secondary"
            size="sm"
            className="h-7 text-xs px-2.5"
            onClick={() => handlePreset(val)}
          >
            {val}
          </Button>
        ))}
      </div>
    </div>
  );
}
