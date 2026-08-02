import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Terms of Service</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
      <p className="text-sm text-muted-foreground">
        Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
      </p>

      <div className="space-y-6 text-muted-foreground">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
          <p>
            By accessing and using {siteConfig.name}, you accept and agree to be bound by
            these Terms of Service. If you do not agree, please do not use the site.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">2. Description of Service</h2>
          <p>
            {siteConfig.name} provides free unit conversion tools. All conversions are
            provided for reference purposes only. While we strive for accuracy, we make no
            guarantees about the precision or suitability of results for any particular purpose.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">3. Disclaimer</h2>
          <p>
            The site is provided &ldquo;as is&rdquo; without warranties of any kind, express
            or implied. We are not liable for any damages arising from the use of this site,
            including but not limited to errors in conversion results.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">4. Intellectual Property</h2>
          <p>
            The content, design, and code of {siteConfig.name} are protected by copyright.
            You may use the conversion results freely, but you may not reproduce or
            redistribute the site&apos;s content without permission.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">5. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. Changes will be posted
            on this page with an updated date. Continued use after changes constitutes
            acceptance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">6. Contact</h2>
          <p>
            For questions about these terms, please{" "}
            <Link href="/contact" className="underline hover:text-foreground">
              contact us
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
