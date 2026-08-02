import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPairs, getPair } from "@/lib/conversions/registry";
import { siteConfig } from "@/lib/site-config";
import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import PrintButton from "@/components/common/print-button";

export function generateStaticParams() {
  return getAllPairs().map((pair) => ({
    category: pair.categoryId,
    slug: pair.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const pair = getPair(category, slug);
  if (!pair) return { title: "Not Found" };
  return {
    title: `${pair.from.name} to ${pair.to.name} Conversion Table | Printable`,
    description: `Printable conversion table for ${pair.from.name} to ${pair.to.name}. 1 to 100 quick reference chart.`,
  };
}

export default async function PrintablePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const pair = getPair(category, slug);
  if (!pair) notFound();

  const rows = Array.from({ length: 100 }, (_, i) => i + 1);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 print:py-2">
      <div className="print:hidden mb-6 flex items-center justify-between">
        <Link
          href={`/${category}/${slug}`}
          className="text-sm text-muted-foreground hover:text-foreground underline"
        >
          &larr; Back to converter
        </Link>
        <PrintButton />
      </div>

      <h1 className="text-2xl font-bold mb-2">
        {pair.from.name} to {pair.to.name} Conversion Table
      </h1>
      <p className="text-sm text-muted-foreground mb-6">
        {pair.formula}. Quick reference for values 1 through 100.
      </p>

      <div className="overflow-hidden rounded-lg border">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="px-4 py-2.5 text-left font-medium w-1/2">
                {pair.from.name} ({pair.from.symbol})
              </th>
              <th className="px-4 py-2.5 text-left font-medium w-1/2">
                {pair.to.name} ({pair.to.symbol})
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((val) => (
              <tr key={val} className="border-t">
                <td className="px-4 py-1.5">{val}</td>
                <td className="px-4 py-1.5 font-medium">
                  {formatNumber(doConvert(val, pair), 6)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-muted-foreground mt-4 text-center print:hidden">
        &copy; {new Date().getFullYear()} {siteConfig.name}. Free printable
        conversion chart.
      </p>
    </div>
  );
}
