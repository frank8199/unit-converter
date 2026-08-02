"use client";

interface ComparisonGaugeProps {
  leftValue: number;
  leftSymbol: string;
  leftSystem: "imperial" | "metric";
  rightValue: number;
  rightSymbol: string;
  rightSystem: "imperial" | "metric";
}

export default function ComparisonGauge({
  leftValue,
  leftSymbol,
  leftSystem,
  rightValue,
  rightSymbol,
  rightSystem,
}: ComparisonGaugeProps) {
  const maxVal = Math.max(leftValue, rightValue);
  if (maxVal <= 0) return null;

  const leftPct = Math.min((leftValue / maxVal) * 100, 100);
  const rightPct = Math.min((rightValue / maxVal) * 100, 100);

  const leftColor = leftSystem === "imperial"
    ? "bg-linear-to-r from-amber-500/70 to-amber-400/40"
    : "bg-linear-to-r from-sky-500/70 to-sky-400/40";
  const rightColor = rightSystem === "imperial"
    ? "bg-linear-to-r from-amber-400/40 to-amber-500/70"
    : "bg-linear-to-r from-sky-400/40 to-sky-500/70";

  return (
    <div className="space-y-2">
      <div className="flex items-end gap-4">
        {/* left bar */}
        <div className="flex-1 flex flex-col items-end gap-1">
          <div className="h-6 w-full bg-muted/40 rounded-full overflow-hidden flex justify-end">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${leftColor}`}
              style={{ width: `${leftPct}%` }}
            />
          </div>
          <span className="text-[10px] text-muted-foreground tabular-nums">
            {leftValue} {leftSymbol}
          </span>
        </div>

        {/* center */}
        <span className="text-xs text-muted-foreground/50 shrink-0 pb-4">=</span>

        {/* right bar */}
        <div className="flex-1 flex flex-col items-start gap-1">
          <div className="h-6 w-full bg-muted/40 rounded-full overflow-hidden flex justify-start">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${rightColor}`}
              style={{ width: `${rightPct}%` }}
            />
          </div>
          <span className="text-[10px] text-muted-foreground tabular-nums">
            {rightValue} {rightSymbol}
          </span>
        </div>
      </div>
    </div>
  );
}
