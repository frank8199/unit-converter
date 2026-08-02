"use client";

import { Button } from "@/components/ui/button";

interface PrintButtonProps {
  label: string;
}

export default function PrintButton({ label }: PrintButtonProps) {
  return (
    <Button variant="outline" size="sm" onClick={() => window.print()}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="me-1.5"
      >
        <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
        <path d="M6 9V3a1 1 0 011-1h10a1 1 0 011 1v6" />
        <rect x="6" y="14" width="12" height="8" rx="1" />
      </svg>
      {label}
    </Button>
  );
}
