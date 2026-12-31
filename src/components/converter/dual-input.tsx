"use client";

import { useState, useCallback, useRef, useEffect, useId } from "react";
import { toast } from "sonner";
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
import { addRecent } from "./recent-conversions";
import ComparisonGauge from "./comparison-gauge";

/** Parse a display string (may contain thousand separators) into a number. */
function toNum(s: string): number {
  const t = s.replace(/,/g, "").trim();
  return t === "" ? NaN : Number(t);
}

function getUrlState(): { rawValue: string | null; decimal: number | null } {
  if (typeof window === "undefined") {
    return { rawValue: null, decimal: null };
  }

  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const searchParams = new URLSearchParams(window.location.search);
  const decimalRaw = hashParams.get("dec") ?? searchParams.get("dec");
  const parsedDecimal = decimalRaw === null ? NaN : Number(decimalRaw);

  return {
    rawValue: hashParams.get("value") ?? searchParams.get("value"),
    decimal:
      Number.isInteger(parsedDecimal) && parsedDecimal >= 0 && parsedDecimal <= 6
        ? parsedDecimal
        : null,
  };
}

function replaceCalculatorUrl(value: string, decimal: number, initialDecimal: number) {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams();
  if (value) params.set("value", value);
  if (decimal !== initialDecimal) params.set("dec", String(decimal));

  const searchParams = new URLSearchParams(window.location.search);
  searchParams.delete("value");
  searchParams.delete("dec");
  const remainingSearch = searchParams.toString();
  const hash = params.toString();
  const nextUrl =
    window.location.pathname +
    (remainingSearch ? `?${remainingSearch}` : "") +
    (hash ? `#${hash}` : "");

  window.history.replaceState(null, "", nextUrl);
}

interface DualInputLabels {
  copiedToast: string;
  shareTitle: string;
  linkCopied: string;
  enterValue: string;
  swapDirection: string;
  decimals: string;
  copy: string;
  share: string;
  quick: string;
}

interface DualInputProps {
  pair: ConversionPair;
  categoryId: string;
  initialValue?: number;
  initialDecimal?: number;
  labels: DualInputLabels;
  lang: string;
}

export default function DualInput({
  pair,
  categoryId,
  initialValue,
  initialDecimal = 4,
  labels,
}: DualInputProps) {
  const [leftValue, setLeftValue] = useState<string>(() =>
    initialValue !== undefined ? String(initialValue) : ""
  );
  const [rightValue, setRightValue] = useState<string>(() =>
    initialValue !== undefined
      ? formatNumber(doConvert(initialValue, pair), initialDecimal)
      : ""
  );

  const [decimal, setDecimal] = useState(initialDecimal);

  const leftRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number>(0);
  const leftId = useId();
  const rightId = useId();

  useEffect(() => {
    addRecent({
      slug: pair.id,
      catId: categoryId,
      fromLabel: pair.from.name,
      toLabel: pair.to.name,
      fromSymbol: pair.from.symbol,
      toSymbol: pair.to.symbol,
    });
  }, [pair.id, categoryId, pair.from.name, pair.to.name, pair.from.symbol, pair.to.symbol]);

  const applyUrlState = useCallback(() => {
    const { rawValue, decimal: urlDecimal } = getUrlState();
    const nextDecimal = urlDecimal ?? initialDecimal;
    setDecimal(nextDecimal);

    if (!rawValue) return;
    const num = toNum(rawValue);
    if (Number.isNaN(num)) return;

    setLeftValue(rawValue);
    setRightValue(formatNumber(doConvert(num, pair), nextDecimal));
  }, [initialDecimal, pair]);

  useEffect(() => {
    applyUrlState();
  }, [applyUrlState]);

  useEffect(() => {
    window.addEventListener("popstate", applyUrlState);
    window.addEventListener("hashchange", applyUrlState);
    return () => {
      window.removeEventListener("popstate", applyUrlState);
      window.removeEventListener("hashchange", applyUrlState);
    };
  }, [applyUrlState]);

  const updateLeft = useCallback(
    (value: string) => {
      setLeftValue(value);
      const num = toNum(value);
      if (isNaN(num)) {
        setRightValue("");
        replaceCalculatorUrl("", decimal, initialDecimal);
        return;
      }
      const result = doConvert(num, pair);
      setRightValue(formatNumber(result, decimal));
      replaceCalculatorUrl(String(num), decimal, initialDecimal);
    },
    [pair, decimal, initialDecimal]
  );

  const updateRight = useCallback(
    (value: string) => {
      setRightValue(value);
      const num = toNum(value);
      if (isNaN(num)) {
        setLeftValue("");
        replaceCalculatorUrl("", decimal, initialDecimal);
        return;
      }
      const result = doReverse(num, pair);
      setLeftValue(formatNumber(result, decimal));
      replaceCalculatorUrl(String(num), decimal, initialDecimal);
    },
    [pair, decimal, initialDecimal]
  );

  const handleDecimalChange = (val: string | null) => {
    if (val === null) return;
    const d = Number(val);
    setDecimal(d);
    const leftNum = toNum(leftValue);
    if (!isNaN(leftNum)) {
      setRightValue(formatNumber(doConvert(leftNum, pair), d));
      replaceCalculatorUrl(String(leftNum), d, initialDecimal);
    } else {
      replaceCalculatorUrl("", d, initialDecimal);
    }
  };

  const handleCopy = async () => {
    const text = `${
      leftValue ? `${leftValue} ${pair.from.symbol} = ` : ""
    }${rightValue} ${pair.to.symbol}`;
    const ok = await copyToClipboard(text);
    if (ok) {
      toast(labels.copiedToast, {
        duration: 2000,
      });
    }
  };

  const handleSwap = () => {
    const currentRight = rightValue;
    updateLeft(currentRight);
  };

  const handlePreset = (value: number) => {
    setLeftValue(String(value));
    setRightValue(formatNumber(doConvert(value, pair), decimal));
    replaceCalculatorUrl(String(value), decimal, initialDecimal);
  };

  const handleShare = async () => {
    const url = window.location.href;
    const text = `${pair.from.name} → ${pair.to.name}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: labels.shareTitle, text, url });
      } catch {
        // user cancelled
      }
    } else {
      const ok = await copyToClipboard(url);
      if (ok) toast(labels.linkCopied, { duration: 2000 });
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 60) {
      handleSwap();
    }
  };

  return (
    <div
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex-1 space-y-1.5">
          <label htmlFor={leftId} className="text-sm font-medium text-muted-foreground">
            {pair.from.name}
          </label>
          <div className="flex items-center gap-2">
            <Input
              id={leftId}
              ref={leftRef}
              type="text"
              inputMode="decimal"
              autoFocus
              placeholder={labels.enterValue.replace("{unit}", pair.from.name.toLowerCase())}
              value={leftValue}
              onChange={(e) => updateLeft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSwap();
                }
              }}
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
          aria-label={labels.swapDirection}
          title={labels.swapDirection}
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
          <label htmlFor={rightId} className="text-sm font-medium text-muted-foreground">
            {pair.to.name}
          </label>
          <div className="flex items-center gap-2">
            <Input
              id={rightId}
              type="text"
              inputMode="decimal"
              placeholder={labels.enterValue.replace("{unit}", pair.to.name.toLowerCase())}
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

      {!isNaN(toNum(leftValue)) && !isNaN(toNum(rightValue)) && (
        <ComparisonGauge
          leftValue={toNum(leftValue)}
          leftSymbol={pair.from.symbol}
          leftSystem={pair.from.system}
          rightValue={toNum(rightValue)}
          rightSymbol={pair.to.symbol}
          rightSystem={pair.to.system}
        />
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{labels.decimals}</span>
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
          {labels.copy}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleShare}
          className="h-8"
        >
          {labels.share}
        </Button>

        <span className="text-xs text-muted-foreground">
          {pair.formula}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted-foreground self-center me-1">
          {labels.quick}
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
