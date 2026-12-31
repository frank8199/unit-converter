import Link from "next/link";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import {
  jsonLdBreadcrumb,
  jsonLdArticle,
  jsonLdSpeakable,
  jsonLdFAQPage,
} from "@/lib/structured-data";
import { siteConfig } from "@/lib/site-config";

interface ArticleSection {
  heading: string;
  body: string;
}

interface ArticleLayoutProps {
  dict: Dictionary;
  lang: string;
  title: string;
  summary?: string;
  sections: ArticleSection[];
  relatedTools: { href: string; label: string }[];
  relatedArticles: { href: string; label: string }[];
  canonicalPath: string;
  faqs?: { question: string; answer: string }[];
}

// Render body text, converting known converter references into clickable links
function renderBody(body: string, lang: string): React.ReactNode {
  const paragraphs = body.split("\n\n");
  return paragraphs.map((para, pi) => (
    <p key={pi} className="text-muted-foreground leading-relaxed mb-3">
      {para}
    </p>
  ));
}

export default function ArticleLayout({
  dict,
  lang,
  title,
  summary,
  sections,
  relatedTools,
  relatedArticles,
  canonicalPath,
  faqs,
}: ArticleLayoutProps) {
  const common = dict.common as Record<string, string>;
  const arts = dict.articles as Record<string, string>;
  const faqTitle =
    (dict.faq as Record<string, string> | undefined)?.title ??
    "Frequently Asked Questions";
  const canonical = `${siteConfig.url}/${lang}${canonicalPath}`;

  const jsonLd = jsonLdArticle({
    title,
    description: summary ?? sections[0]?.body?.slice(0, 160) ?? "",
    url: canonical,
    lang,
    datePublished: "2026-08-13",
  });

  const speakable = jsonLdSpeakable(sections, summary);

  const breadcrumb = jsonLdBreadcrumb([
    { name: common.home, href: `/${lang}` },
    { name: arts.articlesTitle ?? "Guides", href: `/${lang}/articles` },
    { name: title, href: `/${lang}${canonicalPath}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakable) }}
      />
      {faqs && faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFAQPage(faqs)) }}
        />
      )}

      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav
          className="flex items-center gap-2 text-sm text-muted-foreground mb-8"
          aria-label="Breadcrumb"
        >
          <Link href={`/${lang}`} className="hover:text-primary transition-colors">
            {common.home}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${lang}/articles`} className="hover:text-primary transition-colors">
            {arts.articlesTitle ?? "Guides"}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground font-medium">{title}</span>
        </nav>

        {/* Article Title */}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">{title}</h1>

        {/* Direct Answer (AEO P3) */}
        {summary && (
          <div
            id="direct-answer"
            className="rounded-xl border bg-muted/50 p-4 sm:p-5 mb-8"
          >
            <p className="text-foreground font-medium leading-relaxed">{summary}</p>
          </div>
        )}

        {/* Article Sections */}
        <div className="space-y-8">
          {sections.map((section, i) => (
            <div key={i}>
              <section id={`speakable-${i}`}>
                <h2 className="text-xl font-semibold mb-3">{section.heading}</h2>
                {renderBody(section.body, lang)}
              </section>
            </div>
          ))}
        </div>

        {/* FAQs */}
        {faqs && faqs.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-semibold mb-4">{faqTitle}</h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-xl border bg-card p-4">
                  <h3 className="font-medium mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-12 pt-8 border-t">
            <h2 className="text-lg font-semibold mb-4">
              {arts.relatedArticles ?? "Related Articles"}
            </h2>
            <div className="flex flex-wrap gap-3">
              {relatedArticles.map((article) => (
                <Link
                  key={article.href}
                  href={`/${lang}${article.href}`}
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                >
                  {article.label}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Related Tools */}
        {relatedTools.length > 0 && (
          <div className="mt-6 pt-8 border-t">
            <h2 className="text-lg font-semibold mb-4">
              {arts.relatedTools ?? "Related Tools"}
            </h2>
            <div className="flex flex-wrap gap-3">
              {relatedTools.map((tool) => (
                <Link
                  key={tool.href}
                  href={`/${lang}${tool.href}`}
                  className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted transition-colors"
                >
                  {tool.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
