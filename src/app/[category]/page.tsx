import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  conversionRegistry,
  getCategory,
} from "@/lib/conversions/registry";
import { sceneCategories, siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function generateStaticParams() {
  const conversionCategoryIds = conversionRegistry.map((c) => ({ category: c.id }));
  const sceneIds = sceneCategories.map((s) => ({ category: s.id }));
  return [...conversionCategoryIds, ...sceneIds];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategory(category);
  if (cat) {
    return {
      title: `${cat.name} Converter | Free Online Tool`,
      description: cat.description,
    };
  }
  const scene = sceneCategories.find((s) => s.id === category);
  if (scene) {
    return {
      title: `${scene.name} Converters | ${siteConfig.name}`,
      description: scene.description,
    };
  }
  return { title: "Not Found" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  const cat = getCategory(category);
  const scene = !cat ? sceneCategories.find((s) => s.id === category) : null;

  if (!cat && !scene) notFound();

  // If it's a scene, collect all categories belonging to it
  const categories = scene
    ? conversionRegistry.filter((c) => c.sceneId === scene.id)
    : cat
      ? [cat]
      : [];

  if (categories.length === 0) notFound();

  const title = cat ? cat.name : scene!.name;
  const description = cat ? cat.description : scene!.description;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </div>

      {categories.map((c) => (
        <section key={c.id}>
          <h2 className="text-lg font-semibold mb-4">{c.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {c.pairs.map((pair) => (
              <Link
                key={pair.id}
                href={`/${c.id}/${pair.id}`}
              >
                <Button
                  variant="outline"
                  className="w-full justify-start h-auto py-3 px-4 text-left"
                >
                  <div>
                    <div className="font-medium text-sm">
                      {pair.from.name} → {pair.to.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {pair.formula}
                    </div>
                  </div>
                </Button>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
