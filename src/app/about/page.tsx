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
  title: "About Us",
  description: `Learn about ${siteConfig.name} — a fast, free unit conversion tool.`,
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>About Us</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">About {siteConfig.name}</h1>

      <div className="space-y-4 text-muted-foreground">
        <p>
          {siteConfig.name} is a fast, free unit conversion tool built for everyday use.
          We focus on converting between imperial and metric units — the most common
          conversion needs for cooking, travel, DIY projects, fitness tracking, and more.
        </p>
        <p>
          Unlike other converter sites, we keep things clean: no intrusive ads, no
          cluttered interfaces, just instant results. Enter a value on either side and
          see the conversion immediately.
        </p>
        <p>
          All our conversion formulas are based on internationally recognized standards.
          If you spot any issues, please reach out via our{" "}
          <Link href="/contact" className="underline hover:text-foreground">
            contact page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
