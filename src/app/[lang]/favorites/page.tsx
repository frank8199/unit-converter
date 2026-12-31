import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { locales, getDictionary, type Locale } from "../dictionaries";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { jsonLdBreadcrumb, jsonLdWebPage } from "@/lib/structured-data";
import FavoritesList from "@/components/converter/favorites-list";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  return {
    title: dict.favoritesPage.metaTitle,
    description: dict.favoritesPage.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/${lang}/favorites`,
      languages: alternatesLanguages("/favorites"),
    },
  };
}

export default async function FavoritesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdBreadcrumb([
              { name: dict.common.home, href: `/${lang}` },
              { name: dict.favoritesPage.title, href: `/${lang}/favorites` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdWebPage(
              `/${lang}/favorites`,
              dict.favoritesPage.metaTitle,
              dict.favoritesPage.metaDescription
            )
          ),
        }}
      />

      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={`/${lang}`} />}>{dict.common.home}</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{dict.favoritesPage.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">{dict.favoritesPage.heading}</h1>
      <p className="text-muted-foreground">{dict.favoritesPage.description}</p>

      <FavoritesList
        lang={lang as Locale}
        labels={{
          unfavoritedToast: dict.common.unfavoritedToast,
          removeFavorite: dict.common.removeFavorite,
          backToHome: dict.common.backToHome,
          emptyHeading: dict.favoritesPage.emptyHeading,
          emptyDescription: dict.favoritesPage.emptyDescription,
        }}
      />
    </div>
  );
}
