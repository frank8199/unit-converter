"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Locale, Dictionary } from "@/app/[lang]/dictionaries";

interface CookieConsentProps {
  lang: Locale;
  dict: Dictionary;
}

export default function CookieConsent({ lang, dict }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("cookie-consent")) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-background border-t shadow-lg p-4 sm:p-5">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
        <p className="text-sm text-muted-foreground flex-1">
          {dict.cookie.text}{" "}
          <Link
            href={`/${lang}/privacy`}
            className="underline hover:text-foreground"
          >
            {dict.cookie.learnMore}
          </Link>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={decline}>
            {dict.common.decline}
          </Button>
          <Button size="sm" onClick={accept}>
            {dict.common.accept}
          </Button>
        </div>
      </div>
    </div>
  );
}
