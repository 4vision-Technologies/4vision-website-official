
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaGooglePlay,
  FaAppStoreIos,
} from "react-icons/fa";
import { PROJECTS, STATS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

/* ---------------------------------------------
   Animated statistics
--------------------------------------------- */

function Counter({ target, suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const numericTarget = Math.max(0, Number(target) || 0);

    let frameId;
    let observer;

    const startAnimation = () => {
      if (started.current) return;

      started.current = true;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        setValue(numericTarget);
        return;
      }

      const duration = 1400;
      let startTime;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;

        const progress = Math.min(
          (timestamp - startTime) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progress, 4);

        setValue(Math.round(eased * numericTarget));

        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        }
      };

      frameId = requestAnimationFrame(animate);
    };

    if (!("IntersectionObserver" in window)) {
      startAnimation();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer?.disconnect();
          }
        },
        { threshold: 0.4 }
      );

      observer.observe(element);
    }

    return () => {
      observer?.disconnect();

      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/* ---------------------------------------------
   App store links
--------------------------------------------- */

function StoreLinks({ project }) {
  if (!project.playStore && !project.appStore) return null;

  return (
    <div className="mt-auto flex flex-wrap gap-2 pt-6">
      {project.playStore && (
        <a
          href={project.playStore}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Download ${project.name} on Google Play`}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#0B132B] px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#2B59FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B59FF] focus-visible:ring-offset-2"
        >
          <FaGooglePlay size={12} aria-hidden="true" />
          Google Play
        </a>
      )}

      {project.appStore && (
        <a
          href={project.appStore}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Download ${project.name} on the App Store`}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-all duration-200 hover:border-[#2B59FF] hover:text-[#2B59FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B59FF] focus-visible:ring-offset-2"
        >
          <FaAppStoreIos size={14} aria-hidden="true" />
          App Store
        </a>
      )}
    </div>
  );
}

/* ---------------------------------------------
   Project card
--------------------------------------------- */

function ProjectCard({ project, index }) {
  const accent = project.color || "#2B59FF";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[0_20px_55px_rgba(11,19,43,0.09)]"
      style={{
        "--project-accent": accent,
      }}
    >
      {/* Project identity */}

      <div
        className="relative overflow-hidden border-b border-border px-6 py-7 sm:px-7"
        style={{
          background: `linear-gradient(145deg, ${accent}14 0%, transparent 85%)`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
          style={{ backgroundColor: accent }}
        />

        <div className="relative flex items-center gap-4">
          {/* App icon */}

          <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-[19px] bg-white shadow-lg ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-[1.04]">
            <Image
              src={project.image}
              alt={`${project.name} application icon`}
              fill
              sizes="68px"
              className="object-cover"
            />
          </div>

          {/* Project information */}

          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-center gap-2">
              <span
                className="font-mono text-[11px] font-semibold tracking-wider"
                style={{ color: accent }}
              >
                {project.id}
              </span>

              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full"
                style={{ backgroundColor: accent }}
              />

              <span className="truncate text-[11px] font-medium text-muted">
                {project.category}
              </span>
            </div>

            <h3 className="truncate text-lg font-bold tracking-tight text-foreground sm:text-xl">
              {project.name}
            </h3>
          </div>

          <div
            aria-hidden="true"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-[#2B59FF] group-hover:text-white sm:flex"
          >
            <FaArrowRight
              size={13}
              className="-rotate-45 transition-transform duration-300 group-hover:rotate-0"
            />
          </div>
        </div>
      </div>

      {/* Project details */}

      <div className="flex flex-1 flex-col px-6 pb-6 pt-6 sm:px-7 sm:pb-7">
        <p className="text-sm leading-7 text-muted">
          {project.description}
        </p>

        {/* Project outcome */}

        {project.result && (
          <div className="mt-5 flex gap-3 border-l-2 border-[var(--project-accent)] py-1 pl-4">
            <p className="text-sm font-semibold leading-6 text-foreground">
              {project.result}
            </p>
          </div>
        )}

        {/* Technology stack */}

        {project.stack?.length > 0 && (
          <div className="mt-6">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Technology
            </p>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border px-2.5 py-1.5 text-[11px] font-medium"
                  style={{
                    color: accent,
                    borderColor: `${accent}30`,
                    backgroundColor: `${accent}0A`,
                  }}
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Store links */}

        <StoreLinks project={project} />
      </div>

      {/* Bottom accent */}

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
        style={{ backgroundColor: accent }}
      />
    </motion.article>
  );
}

/* ---------------------------------------------
   Projects section
--------------------------------------------- */

export default function Projects() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="ambient section-pad relative overflow-hidden bg-background"
      >
        <div className="relative z-10 mx-auto max-w-7xl">

          {/* Section heading */}

          <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="max-w-2xl"
            >
              <span className="pill mb-6 inline-flex">
                Selected Work
              </span>

              <h2
                id="projects-heading"
                className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                Products built
                <br className="hidden sm:block" />
                for the real world.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                A selection of digital products we've brought to life.
                Built with thoughtful engineering, intuitive experiences,
                and a focus on real-world performance.
              </p>
            </motion.div>

            {/* Statistics */}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-7 border-t border-border pt-6 sm:gap-12 lg:min-w-[340px] lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
            >
              <div>
                <div className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  <Counter target={STATS.liveApps} />
                  <span className="ml-1 text-[#2B59FF]">+</span>
                </div>

                <p className="mt-2 text-xs font-medium tracking-wide text-muted sm:text-sm">
                  Live store apps
                </p>
              </div>

              <div>
                <div className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  <Counter target={STATS.projects} />
                  <span className="ml-1 text-[#2B59FF]">+</span>
                </div>

                <p className="mt-2 text-xs font-medium tracking-wide text-muted sm:text-sm">
                  Project deliveries
                </p>
              </div>
            </motion.div>
          </div>

          {/* Project grid */}

          <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>

          {/* Portfolio CTA */}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5 }}
            className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-border pt-8 sm:flex-row"
          >
            <p className="text-sm text-muted">
              Interested in what else we've built?
            </p>

            <Link
              href="/portfolio"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#0B132B] px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#2B59FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B59FF] focus-visible:ring-offset-2"
            >
              Explore all projects

              <FaArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

        </div>
      </section>
    </MotionConfig>
  );
}
