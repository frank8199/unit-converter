import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllPairs,
  getPair,
  getCategory,
  getRelatedPairs,
} from "@/lib/conversions/registry";
import { siteConfig, sceneCategories } from "@/lib/site-config";
import { doConvert } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import DualInput from "@/components/converter/dual-input";
import ConversionTable from "@/components/common/conversion-table";
import FaqSection from "@/components/common/faq-section";
import RelatedTools from "@/components/common/related-tools";
import AdUnit from "@/components/ads/ad-unit";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";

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
  if (!pair) {
    return {
      title: "Not Found",
      description: siteConfig.description,
    };
  }

  const title = `Convert ${pair.from.name} to ${pair.to.name} | Free Online Tool`;
  const description = `Quickly convert ${pair.from.name.toLowerCase()} to ${pair.to.name.toLowerCase()}. ${pair.formula}. Free, instant, and accurate unit conversion.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${category}/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function ConversionPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const pair = getPair(category, slug);
  if (!pair) notFound();

  const cat = getCategory(category);
  const related = getRelatedPairs(category, slug, 6);
  const scene = sceneCategories.find((s) => s.id === cat?.sceneId);

  const exampleValue = pair.quickPresets[0] || 1;
  const exampleResult = formatNumber(doConvert(exampleValue, pair), 4);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-10">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {scene && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={`/${scene.id}`} />}>
                  {scene.name}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          {cat && (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={`/${cat.id}`} />}>
                  {cat.name}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbPage>
              {pair.from.name} to {pair.to.name}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Ad Banner Top */}
      <AdUnit slot="bannerTop" />

      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          Convert {pair.from.name} to {pair.to.name}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {pair.formula}.{" "}
          {exampleValue} {pair.from.symbol} = {exampleResult} {pair.to.symbol}.
        </p>
      </div>

      {/* Converter */}
      <Suspense
        fallback={
          <div className="h-48 flex items-center justify-center text-muted-foreground">
            Loading...
          </div>
        }
      >
        <DualInput pair={pair} initialValue={exampleValue} />
      </Suspense>

      {/* Ad Rectangle Mid — below converter, high visibility */}
      <AdUnit slot="rectangleMid" />

      <Separator />

      {/* Conversion Table */}
      <ConversionTable pair={pair} />

      <Separator />

      {/* FAQ */}
      <FaqSection pair={pair} />

      {/* Ad Rectangle Bottom */}
      <AdUnit slot="rectangleBottom" />

      <Separator />

      {/* Related Tools */}
      <RelatedTools pairs={related} />

      {/* Description */}
      <div className="prose prose-sm max-w-none text-muted-foreground">
        <h2 className="text-lg font-semibold text-foreground">
          About {pair.from.name} to {pair.to.name} Conversion
        </h2>
        <p>
          The {pair.from.name} ({pair.from.symbol}) is a unit of measurement
          in the{" "}
          {pair.from.system === "imperial"
            ? "imperial system, commonly used in the United States and United Kingdom"
            : "metric system, used worldwide as the standard system of measurement"}
          . The {pair.to.name} ({pair.to.symbol}) is a unit in the{" "}
          {pair.to.system === "imperial"
            ? "imperial system"
            : "metric system"}
          . Converting between these two units is a common need in everyday
          life, whether you&apos;re following a recipe, planning a trip,
          working on a DIY project, or tracking your fitness goals.
        </p>
        <p>
          To convert from {pair.from.name.toLowerCase()} to{" "}
          {pair.to.name.toLowerCase()}, use the formula:{" "}
          <code className="bg-muted/60 px-1.5 py-0.5 rounded text-sm font-medium text-foreground">
            {pair.formula}
          </code>
          . Simply enter a value in the converter above to get an instant,
          accurate result. Our conversion tool performs the calculation
          automatically, so you don&apos;t need to memorize conversion factors
          or do mental math.
        </p>
        <h3 className="text-base font-semibold text-foreground">
          Why Convert Between {pair.from.name} and {pair.to.name}?
        </h3>
        <p>
          Understanding both {pair.from.name.toLowerCase()} and{" "}
          {pair.to.name.toLowerCase()} is useful in many real-world
          situations. Whether you&apos;re reading a recipe that uses{" "}
          {pair.from.system === "imperial" ? "imperial" : "metric"} units,
          comparing product specifications from different countries, or
          working on a project that requires precise measurements, our
          converter gives you fast, reliable results. Bookmark this page for
          quick access whenever you need to do a{" "}
          {pair.from.name.toLowerCase()} to {pair.to.name.toLowerCase()}{" "}
          conversion.
        </p>
        <h3 className="text-base font-semibold text-foreground">
          Quick Reference
        </h3>
        <p>
          Use the conversion table above for common values ranging from 1 to
          100. You can also adjust the decimal places (0 to 6) using the
          dropdown selector and copy the result with one click. For a
          printer-friendly version, check out the{" "}
          <a
            href={`/printable/${category}/${slug}`}
            className="underline hover:text-foreground"
          >
            printable {pair.from.name.toLowerCase()} to{" "}
            {pair.to.name.toLowerCase()} chart
          </a>
          .
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: `Convert ${pair.from.name} to ${pair.to.name}`,
            url: `https://convertlive.com/${category}/${slug}`,
            description: `Quickly convert ${pair.from.name.toLowerCase()} to ${pair.to.name.toLowerCase()}. ${pair.formula}.`,
            applicationCategory: "UtilityApplication",
            operatingSystem: "All",
          }),
        }}
      />
    </div>
  );
}
