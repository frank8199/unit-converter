import { siteConfig } from "./site-config";

interface BreadcrumbItem {
  name: string;
  href: string; // absolute path, e.g. "/en/about"
}

export function jsonLdBreadcrumb(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

export function jsonLdOrganization() {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.ogImage}`,
    description: siteConfig.description,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.contactEmail,
      url: `${siteConfig.url}/contact`,
    },
  };
  if (siteConfig.socialProfiles.length > 0) {
    org.sameAs = siteConfig.socialProfiles;
  }
  return org;
}

export function jsonLdWebSite() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: `${siteConfig.url}${siteConfig.ogImage}`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: [
      "en", "fr", "es", "de", "ja", "zh", "ko", "ar", "hi", "ru", "pt", "it",
    ],
  };
}

export function jsonLdWebPage(url: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    url: `${siteConfig.url}${url}`,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function jsonLdAboutPage(lang: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name,
    url: `${siteConfig.url}/${lang}/about`,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function jsonLdContactPage(lang: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name,
    url: `${siteConfig.url}/${lang}/contact`,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}

export function jsonLdArticle(opts: {
  title: string;
  description: string;
  url: string;
  lang: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": opts.url,
    },
    inLanguage: opts.lang,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      "@type": "Organization",
      name: siteConfig.author.name,
      url: siteConfig.author.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}${siteConfig.ogImage}`,
      },
    },
  };
}

// Marks passages suitable for text-to-speech (Siri/Alexa/Google Assistant).
export function jsonLdSpeakable(
  sections: { heading: string; body: string }[],
  summary?: string
) {
  const selectors: string[] = [];
  if (summary) selectors.push("#direct-answer");
  sections.slice(0, 3).forEach((_, i) => selectors.push(`#speakable-${i}`));
  return {
    "@context": "https://schema.org",
    "@type": ["WebPage", "SpeakableSpecification"],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [selectors.join(", ")],
    },
  };
}

export function jsonLdFAQPage(questions: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

export function jsonLdCollectionPage(
  url: string,
  name: string,
  description: string,
  itemUrls: string[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    url: `${siteConfig.url}${url}`,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: itemUrls.map((u, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${siteConfig.url}${u}`,
      })),
    },
  };
}
