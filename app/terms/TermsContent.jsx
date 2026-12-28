
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const SECTIONS = [
  [
    "use",
    "Use of this website",
    "By using this website, you agree to these terms. Use it lawfully and do not attempt to disrupt it or access it without permission.",
  ],
  [
    "proposals",
    "Services and proposals",
    "Website content is general information, not a binding offer. Scope, price, timeline, payment, ownership and support are set out in a written agreement for each project.",
  ],
  [
    "property",
    "Intellectual property",
    "The website’s content, design and branding belong to 4Vision Technologies or their respective owners. Do not reuse them without permission.",
  ],
  [
    "links",
    "Third-party links",
    "We link to app stores, social platforms and other sites. We are not responsible for their content or practices.",
  ],
  [
    "accuracy",
    "Accuracy and availability",
    "We aim to keep information accurate and the website available, but we do not guarantee that it is error-free or uninterrupted.",
  ],
  [
    "liability",
    "Limitation of liability",
    "To the extent permitted by law, we are not liable for indirect or consequential loss arising from your use of this website.",
  ],
  [
    "law",
    "Governing law",
    "These terms are governed by the laws of Pakistan, and disputes fall under the courts of Bahawalpur.",
  ],
  [
    "changes",
    "Changes to these terms",
    "We may update these terms. Continued use of the website means you accept the latest version.",
  ],
];

export default function TermsContent() {
  return (
    <main className="bg-background">
      {/* Hero Section */}
      <section
        aria-labelledby="terms-title"
        className="section-pad"
      >
        <div className="mx-auto grid max-w-site gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-primary">
              <span
                aria-hidden="true"
                className="h-px w-5 bg-primary/70"
              />
              Legal
            </p>

            <motion.h1
              id="terms-title"
              className="text-display text-foreground tracking-[-0.035em]"
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Terms &
              <span className="text-primary">
                Conditions.
              </span>
            </motion.h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-prose-tight text-lead text-muted">
              The rules that apply when you use our website.
            </p>

            <p className="label-tech mt-5">
              Last updated: 28 December 2026
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <div className="section-pad border-t border-border pt-0">
        <div className="mx-auto grid max-w-site lg:grid-cols-12 lg:gap-16">

          {/* Table of Contents */}
          <nav
            aria-label="On this page"
            className="pt-10 lg:col-span-4"
          >
            <ul className="border-t border-border lg:sticky lg:top-28">
              {SECTIONS.map(([id, heading], i) => (
                <li
                  key={id}
                  className="border-b border-border"
                >
                  <a
                    href={`#${id}`}
                    className="flex gap-4 px-4 py-4 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    <span className="font-mono text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Terms Sections */}
          <div className="lg:col-span-8">
            {SECTIONS.map(([id, heading, text]) => (
              <section
                key={id}
                id={id}
                className="scroll-mt-28 border-b border-border py-10 last:border-b-0"
              >
                <h2 className="text-heading text-foreground">
                  {heading}
                </h2>

                <p className="mt-4 max-w-prose-tight leading-8 text-muted">
                  {text}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <section
        aria-labelledby="terms-cta"
        className="section-pad border-t border-border bg-surface"
      >
        <div className="mx-auto flex max-w-site flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <h2
            id="terms-cta"
            className="max-w-xl text-title text-foreground"
          >
            Have a question about these terms?
          </h2>

          <Link
            href="/contact"
            className="btn-primary group inline-flex items-center gap-3 rounded-control px-6 py-3.5 text-sm font-semibold"
          >
            Contact us

            <FaArrowRight
              aria-hidden="true"
              size={12}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
}
