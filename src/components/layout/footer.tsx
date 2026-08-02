import Link from "next/link";
import { siteConfig, sceneCategories } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t mt-auto bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {/* Categories */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Categories</h4>
            <ul className="space-y-1.5">
              {sceneCategories.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/${s.id}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Conversions */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Popular</h4>
            <ul className="space-y-1.5">
              <li>
                <Link
                  href="/length/feet-to-meters"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Feet to Meters
                </Link>
              </li>
              <li>
                <Link
                  href="/length/inches-to-cm"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Inches to cm
                </Link>
              </li>
              <li>
                <Link
                  href="/weight/pounds-to-kg"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Pounds to kg
                </Link>
              </li>
              <li>
                <Link
                  href="/temperature/fahrenheit-to-celsius"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  °F to °C
                </Link>
              </li>
              <li>
                <Link
                  href="/volume/cups-to-ml"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Cups to ml
                </Link>
              </li>
            </ul>
          </div>

          {/* Site */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Site</h4>
            <ul className="space-y-1.5">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-sm mb-3">{siteConfig.name}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Fast, free unit conversion for everyday life. No ads clutter —
              just clean, instant results. Built with Next.js.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All conversions are
          provided for reference purposes.
        </div>
      </div>
    </footer>
  );
}
