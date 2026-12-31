import type { Metadata } from "next";
import { getDictionary, type Locale, locales } from "@/app/[lang]/dictionaries";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { siteConfig } from "@/lib/site-config";
import { getArticlesData } from "@/lib/articles";
import ArticleListClient from "./article-list-client";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const arts = dict.articles as Record<string, string>;
  return {
    title: arts.articlesTitle ?? "Conversion Guides",
    description:
      arts.articlesDescription ??
      "Free guides to help you understand unit conversions.",
    alternates: {
      canonical: `${siteConfig.url}/${lang}/articles`,
      languages: alternatesLanguages("/articles"),
    },
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function ArticlesPage({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  const articlesData = await getArticlesData(lang);
  const articles = articlesData.map((a) => ({
    href: `/articles/${a.slug}`,
    title: a.h1,
    description: a.metaDescription,
  }));

  return (
    <ArticleListClient
      labels={{
        title: dict.articles.articlesTitle,
        description: dict.articles.articlesDescription,
      }}
      lang={lang}
      articles={articles}
    />
  );
}
