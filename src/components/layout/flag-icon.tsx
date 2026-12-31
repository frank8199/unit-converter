import type { ReactNode } from "react";
import type { Locale } from "@/app/[lang]/dictionaries";

// Country/region that best represents each locale in the language switcher.
export const flagOf: Record<Locale, string> = {
  en: "US",
  fr: "FR",
  es: "ES",
  de: "DE",
  ja: "JP",
  zh: "CN",
  ko: "KR",
  ar: "SA",
  hi: "IN",
  ru: "RU",
  pt: "BR",
  it: "IT",
  "zh-TW": "TW",
};

function Star({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <path
      transform={`translate(${cx} ${cy}) scale(${r})`}
      fill="#FFDE00"
      d="M0 -1 L0.2246 -0.309 L0.9511 0.309 L0.2246 0.309 L-0.5878 0.809 L-0.3633 0.118 L-0.5878 -0.809 L0 -0.382 L0.9511 -0.309 L0.3633 0.118 Z"
    />
  );
}

function USFlag() {
  const stripe = 2 / 13;
  const rows = [
    [0.1, 0.3, 0.5, 0.7, 0.9],
    [0.2, 0.4, 0.6, 0.8],
    [0.1, 0.3, 0.5, 0.7, 0.9],
    [0.2, 0.4, 0.6, 0.8],
    [0.1, 0.3, 0.5, 0.7, 0.9],
  ];
  return (
    <g>
      <rect width="3" height="2" fill="#FFF" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * stripe} width="3" height={stripe} fill="#B22234" />
      ))}
      <rect width="1.4" height="1.08" fill="#3C3B6E" />
      {rows.map((row, ri) =>
        row.map((x) => (
          <circle key={`${ri}-${x}`} cx={x} cy={0.12 + ri * 0.2} r={0.045} fill="#FFF" />
        ))
      )}
    </g>
  );
}

function TWFlag() {
  return (
    <g>
      <rect width="3" height="2" fill="#FE0000" />
      <rect width="1.5" height="1" fill="#000095" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={0.71}
          y={0.22}
          width={0.08}
          height={0.34}
          rx={0.03}
          fill="#FFF"
          transform={`rotate(${i * 30} 0.75 0.5)`}
        />
      ))}
      <circle cx="0.75" cy="0.5" r="0.13" fill="#FFF" />
    </g>
  );
}

const flags: Record<Locale, ReactNode> = {
  en: <USFlag />,
  fr: (
    <g>
      <rect width="1" height="2" fill="#0055A4" />
      <rect x="1" width="1" height="2" fill="#FFF" />
      <rect x="2" width="1" height="2" fill="#EF4135" />
    </g>
  ),
  es: (
    <g>
      <rect width="3" height="2" fill="#F1BF00" />
      <rect width="3" height="0.5" fill="#AA151B" />
      <rect y="1.5" width="3" height="0.5" fill="#AA151B" />
    </g>
  ),
  de: (
    <g>
      <rect width="3" height="2" fill="#FFCE00" />
      <rect width="3" height="0.6667" fill="#000" />
      <rect y="1.3333" width="3" height="0.6667" fill="#DD0000" />
    </g>
  ),
  ja: (
    <g>
      <rect width="3" height="2" fill="#FFF" />
      <circle cx="1.5" cy="1" r="0.6" fill="#BC002D" />
    </g>
  ),
  zh: (
    <g>
      <rect width="3" height="2" fill="#DE2910" />
      <Star cx={0.26} cy={0.19} r={0.17} />
      <Star cx={0.52} cy={0.09} r={0.065} />
      <Star cx={0.62} cy={0.25} r={0.065} />
      <Star cx={0.46} cy={0.35} r={0.065} />
      <Star cx={0.32} cy={0.33} r={0.065} />
    </g>
  ),
  ko: (
    <g>
      <rect width="3" height="2" fill="#FFF" />
      <path d="M0.9 1 A0.6 0.6 0 0 1 2.1 1 Z" fill="#0047A0" />
      <path d="M0.9 1 A0.6 0.6 0 0 0 2.1 1 Z" fill="#CD2E3A" />
    </g>
  ),
  ar: (
    <g>
      <rect width="3" height="2" fill="#006C35" />
      <rect x="0.85" y="0.7" width="1.3" height="0.1" fill="#FFF" />
      <rect x="1.1" y="0.9" width="0.1" height="0.22" rx="0.02" fill="#FFF" />
      <rect x="1.2" y="0.96" width="1.25" height="0.09" rx="0.04" fill="#FFF" />
    </g>
  ),
  hi: (
    <g>
      <rect width="3" height="0.6667" fill="#FF9933" />
      <rect y="0.6667" width="3" height="0.6667" fill="#FFF" />
      <rect y="1.3333" width="3" height="0.6667" fill="#138808" />
      <circle cx="1.5" cy="1" r="0.22" fill="none" stroke="#000080" strokeWidth="0.05" />
      <circle cx="1.5" cy="1" r="0.05" fill="#000080" />
    </g>
  ),
  ru: (
    <g>
      <rect width="3" height="0.6667" fill="#FFF" />
      <rect y="0.6667" width="3" height="0.6667" fill="#0039A6" />
      <rect y="1.3333" width="3" height="0.6667" fill="#D52B1E" />
    </g>
  ),
  pt: (
    <g>
      <rect width="3" height="2" fill="#009739" />
      <polygon points="1.5,0.4 2.25,1 1.5,1.6 0.75,1" fill="#FEDD00" />
      <circle cx="1.5" cy="1" r="0.33" fill="#012169" />
      <rect x="1.25" y="0.965" width="0.5" height="0.07" fill="#FFF" />
    </g>
  ),
  it: (
    <g>
      <rect width="1" height="2" fill="#009246" />
      <rect x="1" width="1" height="2" fill="#FFF" />
      <rect x="2" width="1" height="2" fill="#CE2B37" />
    </g>
  ),
  "zh-TW": <TWFlag />,
};

export default function FlagIcon({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[3px] ring-1 ring-black/10 ${
        className ?? ""
      }`}
    >
      <svg
        viewBox="0 0 3 2"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
      >
        {flags[locale]}
      </svg>
    </span>
  );
}
