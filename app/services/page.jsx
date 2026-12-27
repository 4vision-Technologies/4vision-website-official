"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import { SiFlutter, SiNextdotjs } from "react-icons/si";
import {
  HiOutlineChip,
  HiOutlineCube,
  HiOutlinePencilAlt,
  HiOutlineSearch,
  HiOutlineShoppingBag,
  HiOutlineSparkles,
  HiOutlineSpeakerphone,
} from "react-icons/hi";

import { DETAILED_SERVICES } from "@/lib/data";

const ICONS = {
  "Mobile App Development": SiFlutter,
  "Web App Development": SiNextdotjs,
  "Figma UI/UX Design": HiOutlinePencilAlt,
  "Digital Marketing": HiOutlineSpeakerphone,
  "AI & Machine Learning": HiOutlineChip,
  "Vibe Coding": HiOutlineSparkles,
  "Shopify + Custom Coding": HiOutlineShoppingBag,
  SEO: HiOutlineSearch,
};
const EASE = [0.22, 1, 0.36, 1];

const toId = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const SERVICES = DETAILED_SERVICES.map((service, i) => ({
  ...service,
  anchor: toId(service.title),
  number: String(i + 1).padStart(2, "0"),
}));

const BRIEF = [
  { title: "Timeline", text: "When you want to start and when you need to launch." },
  { title: "Budget range", text: "An approximate range is enough to shape the scope." },
  { title: "Decision-maker", text: "Who approves the scope and deliverables." },
];

const NEW_BADGE =
  "border border-current px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.13em]";

export default function ServicesPage() {
  const [active, setActive] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-background">
        {/* Introduction */}
        <section aria-labelledby="services-page-title" className="section-pad">
          <div className="mx-auto grid max-w-site gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <span className="pill mb-6">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-growth" />
                Services
              </span>
              <motion.h1
                id="services-page-title"
                className="text-display text-foreground"
                initial={{ y: 24 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                Software development
                <span className="block text-primary">and digital services.</span>
              </motion.h1>
            </div>
            <p className="max-w-prose-tight text-lead text-muted lg:col-span-5 lg:pb-2">
              We build mobile apps, web applications and Shopify stores, design
              interfaces in Figma, and support your growth with AI, SEO and
              digital marketing.
            </p>
          </div>
        </section>

        {/* Services with a following index */}
        <div className="section-pad border-t border-border pt-0">
          <div className="mx-auto grid max-w-site lg:grid-cols-12 lg:gap-16">
            <nav aria-label="Service index" className="pt-10 lg:col-span-4">
              <ul className="border-t border-border lg:sticky lg:top-28">
                {SERVICES.map((service, i) => (
                  <li key={service.anchor} className="border-b border-border">
                    <a
                      href={`#${service.anchor}`}
                      aria-current={active === i ? "location" : undefined}
                      className={`flex items-center gap-4 px-4 py-4 text-sm font-semibold transition-colors ${
                        active === i
                          ? "lg:bg-primary lg:text-on-primary"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      <span className="font-mono text-xs">{service.number}</span>
                      {service.title}
                      {service.isNew && <span className={`${NEW_BADGE} ml-auto`}>New</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-8">
              {SERVICES.map((service, i) => {
                const Icon = ICONS[service.title] ?? HiOutlineCube;
                return (
                  <motion.section
                    key={service.anchor}
                    id={service.anchor}
                    aria-labelledby={`${service.anchor}-title`}
                    onViewportEnter={() => setActive(i)}
                    viewport={{ margin: "-35% 0px -55% 0px" }}
                    className="scroll-mt-28 border-b border-border py-12 last:border-b-0 md:py-16"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span aria-hidden="true" className="font-mono text-4xl font-medium text-muted sm:text-5xl">
                        {service.number}
                      </span>
                      <Icon aria-hidden="true" size={32} className="text-primary" />
                    </div>
                    <h2 id={`${service.anchor}-title`} className="mt-8 text-title text-foreground">
                      {service.title}
                      {service.isNew && (
                        <span className={`${NEW_BADGE} ml-3 inline-block align-middle text-growth`}>
                          New
                        </span>
                      )}
                    </h2>
                    <ul className="mt-8 grid gap-px overflow-hidden rounded-panel border border-border bg-border sm:grid-cols-2">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 bg-surface p-5 text-sm leading-7 text-foreground sm:last:odd:col-span-2"
                        >
                          <FaCheck aria-hidden="true" size={12} className="mt-2 shrink-0 text-growth" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </motion.section>
                );
              })}
            </div>
          </div>
        </div>

        {/* Proposal */}
        <section aria-labelledby="proposal-title" className="section-pad border-t border-border bg-surface">
          <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 id="proposal-title" className="text-title text-foreground">
                Request a project proposal
              </h2>
              <p className="mt-5 max-w-prose-tight leading-7 text-muted">
                Tell us about your project and include these details. We will
                reply with clarifying questions and a written outline of
                deliverables.
              </p>
              <Link
                href="/Contact"
                className="btn-primary group mt-8 inline-flex items-center gap-3 rounded-control px-6 py-3.5 text-sm font-semibold"
              >
                Discuss your project
                <FaArrowRight aria-hidden="true" size={12} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <dl className="border-t border-border-strong lg:col-span-7">
              {BRIEF.map(({ title, text }) => (
                <div key={title} className="grid gap-2 border-b border-border py-6 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-display text-heading text-foreground">{title}</dt>
                  <dd className="leading-7 text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}