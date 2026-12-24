"use client";

import { PillField } from "@/components/pill-field";
import { Reveal } from "@/components/reveal";
import { DATA } from "@/data/resume";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is on screen and can be selected
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden border-t">
      <PillField className="[mask-image:linear-gradient(to_bottom,black,rgba(0,0,0,0.15)_45%)] lg:[mask-image:linear-gradient(to_right,rgba(0,0,0,0.12)_35%,black_85%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-28 sm:px-8 sm:py-40">
        <Reveal className="max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Have a product to build?
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
            Tell me what it should do and who it is for. I&apos;m available for hire, and I&apos;ll
            reply by email.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={DATA.contact.social.Email.url}
              className="inline-flex h-12 items-center bg-primary px-6 font-semibold text-primary-foreground transition-transform active:scale-95"
            >
              {DATA.contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-12 items-center gap-2 border border-input bg-background/70 px-5 font-semibold transition-colors hover:border-primary active:scale-95"
            >
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-input bg-background/70 px-5 font-semibold transition-colors hover:border-primary active:scale-95"
            >
              <DATA.contact.social.GitHub.icon className="size-4" />
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
