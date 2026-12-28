
"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { BRAND } from "@/lib/data";
import { motion } from "framer-motion";

const SECTIONS = [
  [
    "information",
    "Information you share",
    "When you contact us, you may give us your name, email address, phone number, company, budget and project details.",
  ],
  [
    "forms",
    "How our forms work",
    "Our contact and newsletter forms open your email app or WhatsApp. Your message reaches us only when you press send there.",
  ],
  [
    "use",
    "How we use information",
    "We use it to reply to you, prepare proposals, deliver agreed services and send updates you ask for. We do not sell your personal information.",
  ],
  [
    "storage",
    "Browser storage",
    "This website may save your display theme preference in your browser. You can remove it by clearing your browser data.",
  ],
  [
    "third-parties",
    "Third-party services",
    "Our hosting provider may process technical data, such as your IP address, to run and secure the website. Email, WhatsApp, app stores and social platforms follow their own privacy policies.",
  ],
  [
    "security",
    "Retention and security",
    "We keep enquiries only as long as needed for communication, project work or legal obligations, and take reasonable steps to protect them. No storage or transmission method is completely secure.",
  ],
  [
    "choices",
    "Your choices",
    "You can ask us to access, correct or delete your personal information, or to stop sending you updates.",
  ],
  [
    "changes",
    "Changes to this policy",
    "We may update this policy. The date at the top shows the latest version.",
  ],
];

export default function PrivacyPolicyContent() {
  return (
    <main className="bg-background">
      {/* Hero Section */}
      <section
        aria-labelledby="privacy-title"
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
              id="privacy-title"
              className="text-display text-foreground tracking-[-0.035em]"
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Privacy
              <span className="text-primary">
                Policy.
              </span>
            </motion.h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-prose-tight text-lead text-muted">
              What information we receive through this website, and how we use it.
            </p>

            <p className="label-tech mt-5">
              Last updated: 28 December 2026
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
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

          {/* Policy Sections */}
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
        aria-labelledby="privacy-cta"
        className="section-pad border-t border-border bg-surface"
      >
        <div className="mx-auto flex max-w-site flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2
              id="privacy-cta"
              className="text-title text-foreground"
            >
              Questions about your data?
            </h2>

            <p className="mt-4 leading-7 text-muted">
              Email us at {BRAND.email}.
            </p>
          </div>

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
