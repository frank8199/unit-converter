import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ConversionPair } from "@/lib/conversions/types";

interface RelatedToolsProps {
  pairs: (ConversionPair & { categoryId: string; categoryName: string })[];
}

export default function RelatedTools({ pairs }: RelatedToolsProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Related Converters</h2>
      <div className="flex flex-wrap gap-2">
        {pairs.map((p) => (
          <Link key={`${p.categoryId}/${p.id}`} href={`/${p.categoryId}/${p.id}`}>
            <Button variant="outline" size="sm" className="h-9">
              {p.from.name} to {p.to.name}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
