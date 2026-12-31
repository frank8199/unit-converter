"use client";

import Link from "next/link";

interface ArticleListItem {
  href: string;
  title: string;
  description: string;
}

export default function ArticleListClient({
  dict,
  lang,
  articles,
}: {
  dict: Record<string, unknown>;
  lang: string;
  articles: ArticleListItem[];
}) {
  const arts = dict.articles as Record<string, string>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
        {arts.articlesTitle ?? "Guides"}
      </h1>
      <p className="text-muted-foreground mb-8">
        {arts.articlesDescription ?? "Free guides to help you convert units with confidence."}
      </p>

      <div className="grid gap-6">
        {articles.map((article) => (
          <Link
            key={article.href}
            href={`/${lang}${article.href}`}
            className="group block rounded-2xl border bg-card p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
          >
            <h2 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
              {article.title}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {article.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
