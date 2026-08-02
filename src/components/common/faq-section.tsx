import { doConvert, doReverse } from "@/lib/conversions/types";
import { formatNumber } from "@/lib/utils";
import type { ConversionPair } from "@/lib/conversions/types";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

interface FaqSectionProps {
  pair: ConversionPair;
  dict: Dictionary;
}

export default function FaqSection({ pair, dict }: FaqSectionProps) {
  const fromLower = pair.from.name.toLowerCase();
  const toLower = pair.to.name.toLowerCase();
  const systemLabel =
    pair.from.system === "imperial"
      ? dict.converter.imperialSystemLong
      : dict.converter.metricSystemLong;

  const faqs = [
    {
      q: dict.faq.q1.replace("{fromLower}", fromLower).replace("{toLower}", toLower),
      a: dict.faq.a1
        .replace("{formula}", pair.formula)
        .replace("{fromLower}", fromLower)
        .replace("{toLower}", toLower),
    },
    {
      q: dict.faq.q2.replace("{toLower}", toLower).replace("{fromLower}", fromLower),
      a: dict.faq.a2
        .replace("{fromLower}", fromLower)
        .replace("{converted}", formatNumber(doConvert(1, pair), 6))
        .replace("{toLower}", toLower)
        .replace("{toSymbol}", pair.to.symbol),
    },
    {
      q: dict.faq.q3.replace("{fromLower}", fromLower).replace("{toLower}", toLower),
      a: dict.faq.a3
        .replace("{toLower}", toLower)
        .replace("{converted}", formatNumber(doReverse(1, pair), 6))
        .replace("{fromLower}", fromLower)
        .replace("{fromSymbol}", pair.from.symbol),
    },
    {
      q: dict.faq.q4.replace("{fromLower}", fromLower),
      a: dict.faq.a4
        .replace("{from}", pair.from.name)
        .replace("{fromSymbol}", pair.from.symbol)
        .replace("{system}", pair.from.system)
        .replace(
          "{extra}",
          pair.from.system === "imperial"
            ? ", commonly used in the United States and United Kingdom"
            : ""
        ),
    },
    {
      q: dict.faq.q5.replace("{toLower}", toLower),
      a: dict.faq.a5.replace("{toLower}", toLower).replace("{toSymbol}", pair.to.symbol),
    },
  ];

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">{dict.faq.title}</h2>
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
