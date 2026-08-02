"use client";

import { useState, useCallback, useRef, useEffect, useId } from "react";
import { useSearchParams, useRouter } from "next/navigation";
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
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { addRecent } from "./recent-conversions";
import ComparisonGauge from "./comparison-gauge";

interface DualInputProps {
  pair: ConversionPair;
  categoryId: string;
  initialValue?: number;
  initialDecimal?: number;
  dict: Dictionary;
  lang: string;
}

export default function DualInput({
  pair,
  categoryId,
  initialValue,
  initialDecimal = 4,
  dict,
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
      toast(dict.common.copiedToast, {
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
    buildUrl(String(value), decimal);
  };

  const handleShare = async () => {
    const url = window.location.href;
    const text = `${pair.from.name} → ${pair.to.name}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: dict.common.shareTitle, text, url });
      } catch {
        // user cancelled
      }
    } else {
      const ok = await copyToClipboard(url);
      if (ok) toast(dict.common.linkCopied, { duration: 2000 });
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
              type="number"
              inputMode="decimal"
              autoFocus
              placeholder={dict.common.enterValue.replace("{unit}", pair.from.name.toLowerCase())}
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
          aria-label={dict.common.swapDirection}
          title={dict.common.swapDirection}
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
              type="number"
              inputMode="decimal"
              placeholder={dict.common.enterValue.replace("{unit}", pair.to.name.toLowerCase())}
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

      {leftValue && rightValue && !isNaN(Number(leftValue)) && !isNaN(Number(rightValue)) && (
        <ComparisonGauge
          leftValue={Number(leftValue)}
          leftSymbol={pair.from.symbol}
          leftSystem={pair.from.system}
          rightValue={Number(rightValue)}
          rightSymbol={pair.to.symbol}
          rightSystem={pair.to.system}
        />
      )}

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{dict.common.decimals}</span>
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
          {dict.common.copy}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleShare}
          className="h-8"
        >
          {dict.common.share}
        </Button>

        <span className="text-xs text-muted-foreground">
          {pair.formula}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted-foreground self-center me-1">
          {dict.common.quick}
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
