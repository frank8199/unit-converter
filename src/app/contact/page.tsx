import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/common/contact-form";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the ConvertLive team — suggestions, bug reports, or conversion requests.",
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Contact</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>

      <div className="space-y-4 text-muted-foreground">
        <p>
          Have a suggestion, found a bug, or want to request a new conversion?
          We&apos;d love to hear from you.
        </p>

        <ContactForm />

        <p className="text-sm">
          We typically respond within 1-2 business days.
        </p>
      </div>
    </div>
  );
}
