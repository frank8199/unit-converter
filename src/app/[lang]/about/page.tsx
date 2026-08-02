import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { getDictionary, type Locale } from "../dictionaries";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { jsonLdBreadcrumb, jsonLdAboutPage } from "@/lib/structured-data";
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
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/${lang}/about`,
      languages: alternatesLanguages("/about"),
    },
  };
}

export default async function AboutPage({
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
              { name: dict.about.title, href: `/${lang}/about` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdAboutPage(lang, dict.about.metaTitle, dict.about.metaDescription)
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
            <BreadcrumbPage>{dict.about.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">{dict.about.heading.replace("{siteName}", siteConfig.name)}</h1>

      <div className="space-y-4 text-muted-foreground">
        <p>{dict.about.p1}</p>
        <p>{dict.about.p2}</p>
        <p>
          {(() => {
            const [before, after] = dict.about.p3.split("{contactLink}");
            return (
              <>
                {before}
                <Link href={`/${lang}/contact`} className="underline hover:text-foreground">
                  {dict.about.contactLinkText}
                </Link>
                {after}
              </>
            );
          })()}
        </p>
      </div>
    </div>
  );
}
