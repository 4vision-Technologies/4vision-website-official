
"use client";

import { useMemo } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

import {
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiFirebase,
  SiPostgresql,
  SiDocker,
  SiDart,
  SiMongodb,
  SiGooglecloud,
  SiGit,
  SiFigma,
  SiTailwindcss,
  SiGraphql,
  SiRedis,
} from "react-icons/si";

import { STATS, TECH_ROW_1, TECH_ROW_2 } from "@/lib/data";

/* ---------------------------------------------
   Technology icon registry
--------------------------------------------- */

const ICONS = {
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiFirebase,
  SiPostgresql,
  SiDocker,
  SiDart,
  SiMongodb,
  SiGooglecloud,
  SiGit,
  SiFigma,
  SiTailwindcss,
  SiGraphql,
  SiRedis,
};

/* ---------------------------------------------
   Technology card
--------------------------------------------- */

function TechCard({ tech, duplicate = false }) {
  const Icon = ICONS[tech.icon];

  return (
    <div
      aria-hidden={duplicate ? true : undefined}
      className="group mx-2 flex h-[76px] shrink-0 items-center rounded-xl border border-border bg-background px-5 transition-all duration-300 hover:border-border-strong hover:bg-surface hover:shadow-[0_8px_25px_rgba(11,19,43,0.06)] sm:mx-2.5 sm:h-[84px] sm:px-6"
    >
      <div className="flex items-center gap-3.5">
        {Icon ? (
          <Icon
            size={26}
            color={tech.color}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:scale-110 sm:text-[30px]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="h-7 w-7 shrink-0 rounded-lg"
            style={{ backgroundColor: tech.color || "#2B59FF" }}
          />
        )}

        <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-foreground sm:text-base">
          {tech.name}
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------
   Technology carousel row
--------------------------------------------- */

function TechRow({ technologies, direction = "forward", reducedMotion }) {
  const plugins = useMemo(
    () => [
      AutoScroll({
        playOnInit: !reducedMotion,
        speed: direction === "forward" ? 0.65 : 0.6,
        direction: direction === "forward" ? "forward" : "backward",
        stopOnInteraction: true,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    ],
    [direction, reducedMotion]
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      align: "start",
      containScroll: false,
    },
    plugins
  );

  const duplicatedTechnologies = [
    ...technologies,
    ...technologies,
  ];

  return (
    <div
      className="relative overflow-hidden"
      ref={emblaRef}
      aria-label={`${direction === "forward" ? "First" : "Second"} technology collection`}
    >
      <div className="flex touch-pan-y">
        {duplicatedTechnologies.map((tech, index) => (
          <TechCard
            key={`${tech.name}-${index}`}
            tech={tech}
            duplicate={index >= technologies.length}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------
   Statistics
--------------------------------------------- */

function TechStat({ value, label }) {
  return (
    <div className="min-w-0">
      <p className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {value}
        <span className="ml-0.5 text-[#2B59FF]">+</span>
      </p>

      <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
        {label}
      </p>
    </div>
  );
}

/* ---------------------------------------------
   Main technology section
--------------------------------------------- */

export default function TechStack() {
  const reducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="technology"
        aria-labelledby="technology-heading"
        className="ambient relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
      >
        {/* Background atmosphere */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#2B59FF]/[0.045] blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">

            {/* ---------------------------------
                Left: Section introduction
            --------------------------------- */}

            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="pill mb-6 inline-flex">
                Engineering capabilities
              </span>

              <h2
                id="technology-heading"
                className="font-display max-w-xl text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
              >
                The right tools.
                <br />
                <span className="text-[#2B59FF]">
                  Built for what&apos;s next.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                We bring together proven technologies and modern
                engineering practices to build reliable mobile
                applications, scalable web platforms, and robust
                backend systems.
              </p>

              {/* Statistics */}

              <div className="mt-9 grid max-w-sm grid-cols-2 gap-8 border-t border-border pt-7">
                <TechStat
                  value={STATS.technologies}
                  label="Technologies"
                />

                <TechStat
                  value={STATS.experience}
                  label="Years of experience"
                />
              </div>

              {/* Supporting note */}

              <div className="mt-8 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#2B59FF]"
                />

                <p className="text-xs font-medium tracking-wide text-muted sm:text-sm">
                  Technology chosen around your product goals.
                </p>
              </div>
            </motion.div>

            {/* ---------------------------------
                Right: Technology showcase
            --------------------------------- */}

            <motion.div
              className="relative min-w-0 lg:col-span-7"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Showcase header */}

              <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-foreground">
                    Our technology ecosystem
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Tools we use to build and scale products
                  </p>
                </div>

                <span className="hidden rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[10px] font-medium text-muted sm:inline-flex">
                  TECH / STACK
                </span>
              </div>

              {/* Technology rows */}

              <div className="relative space-y-4">

                {/* First row */}

                <TechRow
                  technologies={TECH_ROW_1}
                  direction="forward"
                  reducedMotion={reducedMotion}
                />

                {/* Second row */}

                <TechRow
                  technologies={TECH_ROW_2}
                  direction="backward"
                  reducedMotion={reducedMotion}
                />

                {/* Edge gradients */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-12"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-12"
                />
              </div>

              {/* Bottom information */}

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-border pt-5">
                <p className="text-xs leading-relaxed text-muted">
                  Modern tools. Thoughtful engineering.
                </p>

                <span className="shrink-0 font-mono text-[10px] font-medium tracking-wider text-muted">
                  BUILT TO SCALE
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
