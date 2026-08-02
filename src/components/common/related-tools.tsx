import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ConversionPair } from "@/lib/conversions/types";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";
import { tUnitName } from "@/lib/translations";

interface RelatedToolsProps {
  pairs: (ConversionPair & { categoryId: string; categoryName: string })[];
  dict: Dictionary;
  lang: Locale;
}

export default function RelatedTools({ pairs, dict, lang }: RelatedToolsProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">{dict.converter.relatedConverters}</h2>
      <div className="flex flex-wrap gap-2">
        {pairs.map((p) => (
          <Link key={`${p.categoryId}/${p.id}`} href={`/${lang}/${p.categoryId}/${p.id}`}>
            <Button variant="outline" size="sm" className="h-9">
              {tUnitName(p.from.name, lang)} → {tUnitName(p.to.name, lang)}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
