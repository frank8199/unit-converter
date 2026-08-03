"use client";

import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/app/[lang]/dictionaries";

interface ContactFormProps {
  dict: Dictionary;
}

export default function ContactForm({ dict }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`ConvertLive Contact: ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.open(`mailto:hello@convertlive.org?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-lg border bg-muted/50 p-6 text-center">
        <p className="font-medium text-foreground">{dict.contact.sentTitle}</p>
        <p className="text-sm text-muted-foreground mt-1">
          {dict.contact.sentBody.replace("{email}", "hello@convertlive.org")}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div className="space-y-1.5">
        <label htmlFor="name" className="text-sm font-medium text-foreground">
          {dict.contact.nameLabel}
        </label>
        <Input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={dict.contact.namePlaceholder}
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          {dict.contact.emailLabel}
        </label>
        <Input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={dict.contact.emailPlaceholder}
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          {dict.contact.messageLabel}
        </label>
        <Textarea
          id="message"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={dict.contact.messagePlaceholder}
          rows={5}
        />
      </div>
      <Button type="submit">{dict.contact.send}</Button>
    </form>
  );
}
