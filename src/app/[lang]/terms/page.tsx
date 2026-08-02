import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { getDictionary, type Locale } from "../dictionaries";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { jsonLdBreadcrumb, jsonLdWebPage } from "@/lib/structured-data";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  return {
    title: dict.terms.metaTitle,
    description: dict.terms.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/${lang}/terms`,
      languages: alternatesLanguages("/terms"),
    },
  };
}

export default async function TermsPage({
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
              { name: dict.terms.title, href: `/${lang}/terms` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdWebPage(`/${lang}/terms`, dict.terms.metaTitle, dict.terms.metaDescription)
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
            <BreadcrumbPage>{dict.terms.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">{dict.terms.heading}</h1>
      <p className="text-sm text-muted-foreground">
        {dict.terms.lastUpdated.replace("{date}", new Date().toLocaleDateString(lang, { month: "long", day: "numeric", year: "numeric" }))}
      </p>

      <div className="space-y-6 text-muted-foreground">
        {[1, 2, 3, 4, 5, 6].map((n) => {
          const sTitle = dict.terms[`s${n}Title` as keyof typeof dict.terms] as string;
          const sBody = dict.terms[`s${n}Body` as keyof typeof dict.terms] as string;
          if (!sTitle || !sBody) return null;
          return (
            <section key={n} className="space-y-2">
              <h2 className="text-lg font-semibold text-foreground">{sTitle}</h2>
              <p>
                {n === 6
                  ? (() => {
                      const [before, after] = sBody.split("{contactLink}");
                      return (
                        <>
                          {before}
                          <Link href={`/${lang}/contact`} className="underline hover:text-foreground">
                            {dict.terms.contactLinkText}
                          </Link>
                          {after}
                        </>
                      );
                    })()
                  : sBody}
              </p>
            </section>
          );
        })}
      </div>
    </div>
  );
}
