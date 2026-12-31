import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import CookieConsent from "@/components/layout/cookie-consent";
import CommandPalette from "@/components/common/command-palette";
import ScrollToTop from "@/components/layout/scroll-to-top";
import ServiceWorker from "@/components/layout/service-worker";
import { jsonLdOrganization, jsonLdWebSite } from "@/lib/structured-data";
import { siteConfig, GA_MEASUREMENT_ID } from "@/lib/site-config";
import { locales, getDictionary, type Locale } from "./dictionaries";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} - ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const dir = lang === "ar" ? "rtl" : "ltr";
  const dict = await getDictionary(lang as Locale);

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0a0a0a" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
        <meta name="apple-mobile-web-app-title" content="ConvertLive" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        {GA_MEASUREMENT_ID && (
          <>
            <link rel="preconnect" href="https://www.googletagmanager.com" />
            <link rel="dns-prefetch" href="https://www.google-analytics.com" />
          </>
        )}
        <Script
          id="theme-script"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem("theme");if(t==="dark"||t===null)document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
        >
          {dict.common.skipToContent}
        </a>
        <TooltipProvider>
          <Header
            lang={lang as Locale}
            labels={{
              articlesTitle: dict.articles.articlesTitle,
              favoritesLink: dict.common.favoritesLink,
              search: dict.common.search,
              home: dict.common.home,
            }}
          />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer lang={lang as Locale} dict={dict} />
          <CookieConsent
            lang={lang as Locale}
            labels={{
              text: dict.cookie.text,
              learnMore: dict.cookie.learnMore,
              decline: dict.common.decline,
              accept: dict.common.accept,
            }}
          />
          <CommandPalette
            lang={lang as Locale}
            labels={{
              search: dict.common.search,
              searchPlaceholder: dict.common.searchPlaceholder,
              noResults: dict.common.noResults,
            }}
          />
        </TooltipProvider>
        <Toaster position="bottom-center" richColors />
        <ScrollToTop />
        <ServiceWorker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdOrganization()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdWebSite()),
          }}
        />
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
