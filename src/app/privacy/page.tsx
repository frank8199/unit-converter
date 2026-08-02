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
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} — how we handle your data.`,
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Privacy Policy</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground">
        Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
      </p>

      <div className="space-y-6 text-muted-foreground">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">1. Information We Collect</h2>
          <p>
            We do not collect personal information directly. However, our advertising
            partners (Google AdSense) and analytics provider may collect data through
            cookies and similar technologies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">2. Cookies</h2>
          <p>
            We use cookies to display advertisements via Google AdSense. Google uses
            cookies to serve ads based on your prior visits to our site and other sites.
            You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com"
              className="underline hover:text-foreground"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">3. Google AdSense</h2>
          <p>
            Google, as a third-party vendor, uses cookies to serve ads on this site.
            Google&apos;s use of the DART cookie enables it to serve ads based on your
            visit to this site and other sites. You may opt out of the DART cookie at the
            Google ad and content network privacy policy.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">4. Data We Do Not Collect</h2>
          <p>
            We do not require user accounts. We do not store conversion values, search
            queries, or any personally identifiable information on our servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-foreground">5. Contact</h2>
          <p>
            If you have questions about this policy, please{" "}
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
