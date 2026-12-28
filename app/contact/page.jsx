"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import { BRAND } from "@/lib/data";

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "company", label: "Company or project", autoComplete: "organization" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "budget", label: "Budget range (optional)", optional: true },
];

const control =
  "mt-2 w-full rounded-control border border-border-strong bg-background px-4 py-3 text-base text-foreground focus:border-primary";
const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 py-3 text-sm font-semibold";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  const channels = [
    { label: "Phone", value: BRAND.phone, href: `tel:${BRAND.phoneRaw}`, icon: FiPhone },
    { label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}`, icon: FiMail },
    { label: "Office", value: BRAND.address, href: BRAND.mapsUrl, icon: FiMapPin, external: true },
  ];

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const viaWhatsApp = event.nativeEvent.submitter?.value === "whatsapp";

    const brief = [
      `Name: ${data.get("name")}`,
      `Company/Project: ${data.get("company")}`,
      `Email: ${data.get("email")}`,
      `Budget: ${data.get("budget") || "N/A"}`,
      "",
      data.get("message"),
    ].join("\n");

    if (viaWhatsApp) {
      window.open(
        `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(brief)}`,
        "_blank",
        "noopener,noreferrer"
      );
      setStatus("Press Send in WhatsApp to deliver your brief.");
    } else {
      const subject = encodeURIComponent(`Project inquiry from ${data.get("name")}`);
      window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${encodeURIComponent(brief)}`;
      setStatus(`Press Send in your email app to deliver it. If nothing opened, write to ${BRAND.email}.`);
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-background">
        <section aria-labelledby="contact-page-title" className="section-pad">
          <div className="mx-auto grid max-w-site gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-primary">
  <span
    aria-hidden="true"
    className="h-px w-5 bg-primary/70"
  />
  Contact us
</p>

<motion.h1
  id="contact-page-title"
  className="text-display text-foreground tracking-[-0.035em]"
  initial={{ y: 24 }}
  animate={{ y: 0 }}
  transition={{
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1],
  }}
>
  Let’s discuss
  <span className="block text-primary">
    your project.
  </span>
</motion.h1>
              <p className="mt-6 max-w-prose-tight text-lead text-muted">
                Tell us about your mobile app, web application, Shopify store or
                marketing goals. We’ll confirm your needs, budget and timeline
                before giving an estimate.
              </p>

              <ul className="mt-10 border-t border-border">
                {channels.map(({ label, value, href, icon: Icon, external }) => (
                  <li key={label} className="border-b border-border">
                    <a
                      href={href}
                      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                      className="flex items-center gap-4 py-5 transition-colors hover:text-primary"
                    >
                      <Icon aria-hidden="true" size={20} className="shrink-0 text-primary" />
                      <span className="min-w-0">
                        <span className="block text-sm text-muted">{label}</span>
                        <span className="block break-words font-semibold">{value}</span>
                        {external && <span className="sr-only">(opens in a new tab)</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <form
              onSubmit={handleSubmit}
              aria-labelledby="brief-title"
              className="surface self-start rounded-panel p-6 sm:p-10 lg:col-span-7"
            >
              <h2 id="brief-title" className="text-heading text-foreground">
                Your project brief
              </h2>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {FIELDS.map(({ name, label, type = "text", autoComplete, optional }) => (
                  <label key={name} className="text-sm font-medium text-foreground">
                    {label}
                    <input
                      name={name}
                      type={type}
                      autoComplete={autoComplete}
                      required={!optional}
                      className={control}
                    />
                  </label>
                ))}
                <label className="text-sm font-medium text-foreground sm:col-span-2">
                  Which service do you need, and what are your goals?
                  <textarea name="message" rows={6} required className={`${control} resize-y`} />
                </label>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="submit" value="email" className={`${button} btn-primary`}>
                  <FiMail aria-hidden="true" />
                  Send by email
                </button>
                <button type="submit" value="whatsapp" className={`${button} btn-ghost`}>
                  <FaWhatsapp aria-hidden="true" />
                  Send on WhatsApp
                </button>
              </div>

              <p role="status" className="mt-4 text-sm leading-6 text-muted">
                {status}
              </p>
            </form>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}