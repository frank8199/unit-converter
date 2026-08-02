"use client";

import { useEffect, useRef } from "react";
import { ADSENSE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface AdUnitProps {
  slot: keyof typeof ADSENSE_CONFIG.slots;
  className?: string;
  /** Fixed min-height to prevent CLS */
  minHeight?: string;
}

const slotDimensions: Record<keyof typeof ADSENSE_CONFIG.slots, { w: string; h: string; minH: string }> = {
  bannerTop: { w: "728", h: "90", minH: "90px" },
  rectangleMid: { w: "336", h: "280", minH: "280px" },
  rectangleBottom: { w: "336", h: "280", minH: "280px" },
  sidebarSticky: { w: "300", h: "600", minH: "600px" },
};

export default function AdUnit({ slot, className, minHeight }: AdUnitProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ADSENSE_CONFIG.enabled || !ADSENSE_CONFIG.clientId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not loaded yet
    }
  }, []);

  if (!ADSENSE_CONFIG.enabled) {
    const dims = slotDimensions[slot];
    return (
      <div
        ref={containerRef}
        className={cn(
          "flex items-center justify-center rounded-lg border border-dashed border-muted-foreground/30 bg-muted/20 text-xs text-muted-foreground",
          className
        )}
        style={{ minHeight: minHeight || dims.minH, width: "100%" }}
      >
        <span>
          Ad slot: {slot} ({dims.w}x{dims.h})
        </span>
      </div>
    );
  }

  const dims = slotDimensions[slot];
  const slotId = ADSENSE_CONFIG.slots[slot];

  return (
    <div
      ref={containerRef}
      className={cn("overflow-hidden", className)}
      style={{ minHeight: minHeight || dims.minH }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CONFIG.clientId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
