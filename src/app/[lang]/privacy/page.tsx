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
    title: dict.privacy.metaTitle,
    description: dict.privacy.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/${lang}/privacy`,
      languages: alternatesLanguages("/privacy"),
    },
  };
}

export default async function PrivacyPage({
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
              { name: dict.privacy.title, href: `/${lang}/privacy` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdWebPage(`/${lang}/privacy`, dict.privacy.metaTitle, dict.privacy.metaDescription)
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
            <BreadcrumbPage>{dict.privacy.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">{dict.privacy.heading}</h1>
      <p className="text-sm text-muted-foreground">
        {dict.privacy.lastUpdated.replace("{date}", new Date().toLocaleDateString(lang, { month: "long", day: "numeric", year: "numeric" }))}
      </p>

      <div className="space-y-6 text-muted-foreground">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">{dict.privacy.s1Title}</h2>
          <p>{dict.privacy.s1Body}</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">{dict.privacy.s2Title}</h2>
          <p>
            {(() => {
              const [before, after] = dict.privacy.s2Body.split("{adsSettingsLink}");
              return (
                <>
                  {before}
                  <a href="https://adssettings.google.com" className="underline hover:text-foreground" target="_blank" rel="noopener noreferrer">
                    {dict.privacy.adsSettings}
                  </a>
                  {after}
                </>
              );
            })()}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">{dict.privacy.s3Title}</h2>
          <p>{dict.privacy.s3Body}</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">{dict.privacy.s4Title}</h2>
          <p>{dict.privacy.s4Body}</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">{dict.privacy.s5Title}</h2>
          <p>
            {(() => {
              const [before, after] = dict.privacy.s5Body.split("{contactLink}");
              return (
                <>
                  {before}
                  <Link href={`/${lang}/contact`} className="underline hover:text-foreground">
                    {dict.privacy.contactLinkText}
                  </Link>
                  {after}
                </>
              );
            })()}
          </p>
        </section>
      </div>
    </div>
  );
}
