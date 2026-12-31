import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { getLocalizedSceneCategories } from "@/lib/translations";
import type { Locale, Dictionary } from "@/app/[lang]/dictionaries";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

export default function Footer({ lang, dict }: FooterProps) {
  const scenes = getLocalizedSceneCategories(lang);
  const year = new Date().getFullYear();
  const nav = dict.nav ?? {};
  const footer = dict.footer ?? {};

  return (
    <footer className="border-t mt-auto bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold text-sm mb-3">{nav.categories}</h4>
            <ul className="space-y-1.5">
              {scenes.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/${lang}/${s.id}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">{nav.popular}</h4>
            <ul className="space-y-1.5">
              <li>
                <Link href={`/${lang}/length/feet-to-meters`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {footer.popularFeetToMeters}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/length/inches-to-cm`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {footer.popularInchesToCm}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/weight/pounds-to-kg`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {footer.popularPoundsToKg}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/temperature/fahrenheit-to-celsius`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {footer.popularFtoC}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/volume/cups-to-ml`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {footer.popularCupsToMl}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">{nav.site}</h4>
            <ul className="space-y-1.5">
              <li>
                <Link href={`/${lang}/about`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {nav.aboutUs}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/contact`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {nav.contact}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/privacy`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {nav.privacyPolicy}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/terms`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {nav.termsOfService}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/articles`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {(dict.articles as Record<string, string>).articlesTitle ?? "Guides"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">{siteConfig.name}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {footer.aboutText}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
          {footer.copyright?.replace("{year}", String(year))}
        </div>
      </div>
    </footer>
  );
}
