import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, type Locale, locales } from "@/app/[lang]/dictionaries";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { siteConfig } from "@/lib/site-config";
import ArticleLayout from "@/components/articles/article-layout";
import {
  getArticle,
  getRelatedArticles,
  getRelatedToolsWithLabels,
  articlesSlugs,
} from "@/lib/articles";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const article = await getArticle(lang, slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/${lang}/articles/${slug}`,
      languages: alternatesLanguages(`/articles/${slug}`),
    },
  };
}

export function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of locales) {
    for (const slug of articlesSlugs) {
      params.push({ lang, slug });
    }
  }
  return params;
}

export default async function ArticlePage({ params }: Props) {
  const { lang, slug } = await params;
  const article = await getArticle(lang, slug);
  if (!article) notFound();

  const dict = await getDictionary(lang as Locale);

  const relatedTools = getRelatedToolsWithLabels(slug, lang as Locale);
  const relatedArticles = await getRelatedArticles(lang, slug, 3);

  return (
    <ArticleLayout
      dict={dict}
      lang={lang}
      title={article.h1}
      summary={article.summary}
      sections={article.sections}
      faqs={article.faqs}
      canonicalPath={`/articles/${slug}`}
      relatedArticles={relatedArticles}
      relatedTools={relatedTools}
    />
  );
}
