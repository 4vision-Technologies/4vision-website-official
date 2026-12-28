"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight, FaAppStoreIos, FaGooglePlay } from "react-icons/fa";

import { PROJECTS, PROJECT_CATEGORIES, STATS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const FIGURES = [
  { label: "Live store apps", value: `${STATS.liveApps}+` },
  { label: "Project deliveries", value: `${STATS.projects}+` },
];

const button =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-5 py-2.5 text-sm font-semibold";

const inCategory = (id) =>
  PROJECTS.filter((p) => id === "all" || (p.type ?? "mobile") === id);

function StoreLink({ href, name, store, icon: Icon, className }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on ${store} (opens in a new tab)`}
      className={`${button} ${className}`}
    >
      <Icon aria-hidden="true" size={14} />
      {store}
    </a>
  );
}

function CaseStudy({ project, index }) {
  const accent = project.color || "var(--primary)";
  const flip = index % 2 === 1;

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      aria-labelledby={`project-${project.id}`}
      className="grid gap-8 border-t border-border py-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-20"
    >
      <div
        className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-panel border border-border bg-surface lg:col-span-6 ${
          flip ? "lg:order-2" : ""
        }`}
        style={{ backgroundColor: `color-mix(in srgb, ${accent} 10%, var(--surface))` }}
      >
        <span aria-hidden="true" className="label-tech absolute left-5 top-5">{project.id}</span>
        <div className="relative h-32 w-32 overflow-hidden rounded-[22%] bg-background shadow-[var(--shadow-lift)] sm:h-44 sm:w-44">
          <Image
            src={project.image}
            alt={`${project.name} app icon`}
            fill
            priority={index === 0}
            sizes="(min-width: 640px) 176px, 128px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="lg:col-span-6">
        <p className="text-sm font-medium text-primary">{project.category}</p>
        <h2 id={`project-${project.id}`} className="mt-3 text-title text-foreground">{project.name}</h2>
        <p className="mt-5 max-w-prose-tight leading-8 text-muted">{project.description}</p>

        {project.result && (
          <p className="mt-6 max-w-prose-tight border-l-2 border-growth pl-4 font-semibold leading-7 text-foreground">
            {project.result}
          </p>
        )}

        {project.stack?.length > 0 && (
          <ul aria-label="Technology" className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="pill">{tech}</li>
            ))}
          </ul>
        )}

        {(project.playStore || project.appStore) && (
          <div className="mt-8 flex flex-wrap gap-3">
            <StoreLink href={project.playStore} name={project.name} store="Google Play" icon={FaGooglePlay} className="btn-primary" />
            <StoreLink href={project.appStore} name={project.name} store="App Store" icon={FaAppStoreIos} className="btn-ghost" />
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function PortfolioPage() {
  const [active, setActive] = useState("all");
  const visible = inCategory(active);

  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-background">
        <section aria-labelledby="portfolio-title" className="section-pad">
          <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-8">
  <p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-primary">
    <span
      aria-hidden="true"
      className="h-px w-5 bg-primary/70"
    />
    Portfolio
  </p>

  <motion.h1
    id="portfolio-title"
    className="text-display text-foreground tracking-[-0.035em]"
    initial={{ y: 24 }}
    animate={{ y: 0 }}
    transition={{
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    Our work in app, web and
    <span className="block text-primary">
      Shopify development.
    </span>
  </motion.h1>

  <p className="mt-6 max-w-prose-tight text-lead text-muted">
    Explore our mobile apps, web applications, Shopify stores and
    UI/UX designs, each built around real users and business goals.
  </p>
</div>

            <dl className="grid grid-cols-2 gap-6 border-t border-border pt-6 lg:col-span-4">
              {FIGURES.map(({ label, value }) => (
                <div key={label} className="flex flex-col-reverse gap-2">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-display text-title text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="section-pad py-0">
          <div className="mx-auto max-w-site">
            <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active === id}
                  onClick={() => setActive(id)}
                  className={`cursor-pointer rounded-control border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active === id
                      ? "border-primary bg-primary text-on-primary"
                      : "border-border bg-surface text-foreground hover:border-primary/50"
                  }`}
                >
                  {label} <span className="ml-1 font-mono text-xs opacity-70">{inCategory(id).length}</span>
                </button>
              ))}
            </div>

            <div key={active}>
              {visible.length > 0 ? (
                visible.map((project, index) => (
                  <CaseStudy key={project.id} project={project} index={index} />
                ))
              ) : (
                <p className="mb-12 rounded-panel border border-dashed border-border-strong p-10 text-center text-muted">
                  Case studies for this category are coming soon.
                </p>
              )}
            </div>
          </div>
        </div>

        <section aria-labelledby="portfolio-cta" className="section-pad border-t border-border bg-surface">
          <div className="mx-auto flex max-w-site flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <h2 id="portfolio-cta" className="max-w-xl text-title text-foreground">
              Have a project in mind?
            </h2>
            <Link href="/contact" className={`${button} btn-primary group`}>
              Discuss your project
              <FaArrowRight aria-hidden="true" size={12} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}