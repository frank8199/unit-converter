import { doConvert, doReverse } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import type { ConversionPair } from "@/lib/conversions/types";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

interface FaqSectionProps {
  pair: ConversionPair;
}

export default function FaqSection({ pair }: FaqSectionProps) {
  const faqs = [
    {
      q: `How do I convert ${pair.from.name.toLowerCase()} to ${pair.to.name.toLowerCase()}?`,
      a: `${pair.formula}. Multiply the ${pair.from.name.toLowerCase()} value by the conversion factor to get the equivalent in ${pair.to.name.toLowerCase()}.`,
    },
    {
      q: `How many ${pair.to.name.toLowerCase()} are in 1 ${pair.from.name.toLowerCase()}?`,
      a: `1 ${pair.from.name.toLowerCase()} = ${formatNumber(doConvert(1, pair), 6)} ${pair.to.name.toLowerCase()} (${pair.to.symbol}).`,
    },
    {
      q: `How many ${pair.from.name.toLowerCase()} are in 1 ${pair.to.name.toLowerCase()}?`,
      a: `1 ${pair.to.name.toLowerCase()} = ${formatNumber(doReverse(1, pair), 6)} ${pair.from.name.toLowerCase()} (${pair.from.symbol}).`,
    },
    {
      q: `Is ${pair.from.name.toLowerCase()} an imperial or metric unit?`,
      a: `${pair.from.name} (${pair.from.symbol}) is an ${pair.from.system} unit${
        pair.from.system === "imperial"
          ? ", commonly used in the United States and United Kingdom"
          : ""
      }.`,
    },
    {
      q: `What is the symbol for ${pair.to.name.toLowerCase()}?`,
      a: `The symbol for ${pair.to.name.toLowerCase()} is "${pair.to.symbol}".`,
    },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Frequently Asked Questions</h2>
      <Accordion>
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`}>
            <AccordionTrigger>{faq.q}</AccordionTrigger>
            <AccordionContent>
              <p className="text-muted-foreground">{faq.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
