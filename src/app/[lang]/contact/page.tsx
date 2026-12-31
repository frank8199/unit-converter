import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import ContactForm from "@/components/common/contact-form";
import { getDictionary, type Locale } from "../dictionaries";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { jsonLdBreadcrumb, jsonLdContactPage } from "@/lib/structured-data";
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
    title: dict.contact.metaTitle,
    description: dict.contact.metaDescription,
    alternates: {
      canonical: `${siteConfig.url}/${lang}/contact`,
      languages: alternatesLanguages("/contact"),
    },
  };
}

export default async function ContactPage({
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
              { name: dict.contact.title, href: `/${lang}/contact` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdContactPage(lang, dict.contact.metaTitle, dict.contact.metaDescription)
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
            <BreadcrumbPage>{dict.contact.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">{dict.contact.heading}</h1>

      <div className="space-y-4 text-muted-foreground">
        <p>{dict.contact.intro}</p>

        <ContactForm
          labels={{
            sentTitle: dict.contact.sentTitle,
            sentBody: dict.contact.sentBody,
            nameLabel: dict.contact.nameLabel,
            namePlaceholder: dict.contact.namePlaceholder,
            emailLabel: dict.contact.emailLabel,
            emailPlaceholder: dict.contact.emailPlaceholder,
            messageLabel: dict.contact.messageLabel,
            messagePlaceholder: dict.contact.messagePlaceholder,
            send: dict.contact.send,
          }}
        />

        <p className="text-sm">{dict.contact.responseTime}</p>
      </div>
    </div>
  );
}
