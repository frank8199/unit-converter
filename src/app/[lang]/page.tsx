import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { locales, getDictionary, type Locale } from "./dictionaries";
import {
  getLocalizedSceneCategories,
  tUnitName,
} from "@/lib/translations";
import { alternatesLanguages } from "@/lib/i18n-utils";
import { jsonLdBreadcrumb, jsonLdWebPage } from "@/lib/structured-data";
import { Button } from "@/components/ui/button";
import FavoriteConversions from "@/components/converter/favorite-conversions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const popularConversions: {
  href: string;
  fromKey: string;
  toKey: string;
}[] = [
  { href: "/length/feet-to-meters", fromKey: "Feet", toKey: "Meters" },
  { href: "/length/inches-to-cm", fromKey: "Inches", toKey: "Centimeters" },
  { href: "/length/cm-to-inches", fromKey: "Centimeters", toKey: "Inches" },
  { href: "/length/meters-to-feet", fromKey: "Meters", toKey: "Feet" },
  { href: "/weight/pounds-to-kg", fromKey: "Pounds", toKey: "Kilograms" },
  { href: "/weight/kg-to-pounds", fromKey: "Kilograms", toKey: "Pounds" },
  { href: "/weight/ounces-to-grams", fromKey: "Ounces", toKey: "Grams" },
  { href: "/weight/stone-to-kg", fromKey: "Stone (UK)", toKey: "Kilograms" },
  { href: "/temperature/fahrenheit-to-celsius", fromKey: "Fahrenheit", toKey: "Celsius" },
  { href: "/temperature/celsius-to-fahrenheit", fromKey: "Celsius", toKey: "Fahrenheit" },
  { href: "/volume/cups-to-ml", fromKey: "Cups (US)", toKey: "Milliliters" },
  { href: "/volume/us-gallons-to-litres", fromKey: "Gallons (US)", toKey: "Liters" },
  { href: "/volume/tablespoons-to-ml", fromKey: "Tablespoons (US)", toKey: "Milliliters" },
  { href: "/volume/fluid-ounces-to-ml", fromKey: "Fluid Ounces (US)", toKey: "Milliliters" },
];

const sceneIconMap: Record<string, React.ReactNode> = {
  utensils: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  ),
  plane: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  ),
  wrench: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  heart: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0016.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 002 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  ),
  car: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 16H9m10 0h3v-3.15a1 1 0 00-.84-.99L16 11l-2.7-3.6a1 1 0 00-.8-.4H5.24a2 2 0 00-1.8 1.1l-.8 1.63A6 6 0 002 8.36V16h4" /><circle cx="6.5" cy="16.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" />
    </svg>
  ),
  printer: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" /><path d="M6 9V3a1 1 0 011-1h10a1 1 0 011 1v6" /><rect x="6" y="14" width="12" height="8" rx="1" />
    </svg>
  ),
};

const colorBorderMap: Record<string, string> = {
  orange: "border-orange-200 hover:border-orange-400 dark:border-orange-800 dark:hover:border-orange-500",
  blue: "border-blue-200 hover:border-blue-400 dark:border-blue-800 dark:hover:border-blue-500",
  green: "border-green-200 hover:border-green-400 dark:border-green-800 dark:hover:border-green-500",
  red: "border-red-200 hover:border-red-400 dark:border-red-800 dark:hover:border-red-500",
  slate: "border-slate-200 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500",
  purple: "border-purple-200 hover:border-purple-400 dark:border-purple-800 dark:hover:border-purple-500",
};

const colorBgMap: Record<string, string> = {
  orange: "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
  blue: "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
  green: "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300",
  red: "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300",
  slate: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  purple: "bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return {
    title: `${siteConfig.name} - ${siteConfig.tagline}`,
    description: dict.homePage.description || siteConfig.description,
    alternates: {
      canonical: `${siteConfig.url}/${lang}`,
      languages: alternatesLanguages("/"),
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  const scenes = getLocalizedSceneCategories(lang as Locale);

  const pageTitle = `${siteConfig.name} - ${siteConfig.tagline}`;
  const pageDesc = dict.homePage.description || siteConfig.description;
  const homePath = `/${lang}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdWebPage(homePath, pageTitle, pageDesc)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            jsonLdBreadcrumb([{ name: dict.common.home, href: homePath }])
          ),
        }}
      />
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
      <section className="text-center mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
          {dict.homePage.tagline}
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
          {dict.homePage.description}
        </p>
      </section>

      <FavoriteConversions lang={lang as Locale} dict={dict} />

      <section className="mb-12 sm:mb-16">
        <h2 className="text-xl font-semibold mb-6">{dict.homePage.chooseScene}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {scenes.map((scene) => (
            <Link key={scene.id} href={`/${lang}/${scene.id}`}>
              <Card
                className={`border-2 transition-colors cursor-pointer h-full ${colorBorderMap[scene.color] || ""}`}
              >
                <CardHeader className="pb-2">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${colorBgMap[scene.color] || ""}`}
                  >
                    {sceneIconMap[scene.icon]}
                  </div>
                  <CardTitle className="text-base">{scene.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{scene.description}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-6">{dict.homePage.popularConversions}</h2>
        <div className="flex flex-wrap gap-2">
          {popularConversions.map((conv) => (
            <Link key={conv.href} href={`/${lang}${conv.href}`}>
              <Button variant="outline" size="sm" className="h-9">
                {tUnitName(conv.fromKey, lang as Locale)} → {tUnitName(conv.toKey, lang as Locale)}
              </Button>
            </Link>
          ))}
        </div>
      </section>
    </div>
    </>
  );
}
