"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

import MemberPhoto from "@/Components/MemberPhoto";
import { PROCESS_STEPS, STATS, TEAM } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const LEADERS = [
  {
    name: "Muhammad Ayaz Aslam",
    role: "Chief Executive Officer",
    text: "Company vision, product direction, and leadership, aligning engineering and business around clear delivery.",
    image: "/images/ceo.jpeg",
    imageClass: "origin-top scale-[1.45] object-[center_12%]",
  },
  {
    name: "Mahtab Randhawa",
    role: "Chief Operating Officer",
    text: "Operations, client success, proposals, project coordination, and day-to-day commercial execution.",
    image: "/images/mahtab.jpeg",
    imageClass: "object-top",
  },
  {
    name: "Hanan Ali",
    role: "Chief Technology Officer",
    text: "Engineering leadership, architecture, mobile and web delivery, and technical quality across products.",
    image: "/images/hanan.jpeg",
    imageClass: "object-top",
  },
];

const PRINCIPLES = [
  {
    title: "Clarity before code",
    text: "Every project starts with clear scope, defined milestones, and shared expectations.",
  },
  {
    title: "Engineering with purpose",
    text: "We build mobile applications, web platforms, and backend systems with a focus on quality.",
  },
  {
    title: "Built for a wider world",
    text: "Based in Bahawalpur, Pakistan, we work with businesses locally and internationally.",
  },
];

const FACTS = [
  { label: "Projects delivered", value: `${STATS.projects}+` },
  { label: "Markets served", value: `${STATS.markets}+` },
  { label: "Based in", value: "Gohar Town, Bahawalpur" },
];

// The first three entries of TEAM are the leaders shown above.
const CORE_TEAM = TEAM.slice(3);

const reveal = {
  initial: "hidden",
  whileInView: "show",
  viewport: viewportOnce,
};

const inner = "mx-auto max-w-site";

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-background">
        {/* Introduction */}
        <section aria-labelledby="about-title" className="section-pad">
          <div className={inner}>
            <p className="label-tech mb-6 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-primary" />
              About 4Vision Technologies
            </p>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
              <motion.h1
                id="about-title"
                className="text-display text-foreground lg:col-span-7"
                initial={{ y: 24 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                Building digital products. Empowering businesses.
              </motion.h1>

              <p className="max-w-prose-tight text-lead text-muted lg:col-span-5 lg:pb-2">
                We are a Bahawalpur-based software company building reliable
                apps and platforms for local and international clients.
              </p>
            </div>

            <dl className="mt-14 grid border-y border-border sm:grid-cols-[1fr_1fr_2fr]">
              {FACTS.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end gap-1 border-b border-border py-6 last:border-b-0 sm:border-b-0 sm:border-l sm:px-8 sm:first:border-l-0 sm:first:pl-0"
                >
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="font-display text-heading text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Principles */}
        <section aria-labelledby="principles-title" className="section-pad border-y border-border bg-surface">
          <div className={`${inner} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <h2 id="principles-title" className="text-title lg:sticky lg:top-28">
                What guides our work
              </h2>
            </div>

            <motion.ul variants={stagger} {...reveal} className="lg:col-span-7">
              {PRINCIPLES.map(({ title, text }) => (
                <motion.li
                  key={title}
                  variants={fadeUp}
                  className="border-t border-border py-8 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <h3 className="text-heading text-foreground">{title}</h3>
                  <p className="mt-3 max-w-prose-tight leading-7 text-muted">{text}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* Leadership */}
        <section aria-labelledby="leadership-title" className="section-pad">
          <div className={inner}>
            <h2 id="leadership-title" className="max-w-prose-tight text-title">
              The people leading 4Vision
            </h2>

            <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8 md:pb-12">
              {LEADERS.map((person, i) => (
                <article
                  key={person.name}
                  className={`mx-auto w-full max-w-sm ${i === 1 ? "md:translate-y-12" : ""}`}
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-panel bg-surface">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      sizes="(min-width: 768px) 33vw, 384px"
                      className={`object-cover ${person.imageClass}`}
                    />
                  </div>
                  <h3 className="mt-5 text-heading text-foreground">{person.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{person.role}</p>
                  <p className="mt-4 border-t border-border pt-4 text-sm leading-7 text-muted">
                    {person.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process: a real sequence, so it is numbered */}
        <section aria-labelledby="process-title" className="section-pad border-y border-border bg-surface">
          <div className={inner}>
            <h2 id="process-title" className="text-title">How we work</h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {PROCESS_STEPS.map((s, i) => (
                <li key={s.step} className="relative border-t border-border pt-6">
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px h-0.5 origin-left bg-primary"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.25 }}
                  />
                  <span className="label-tech">{s.step}</span>
                  <h3 className="mt-3 text-heading text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Core team */}
        {CORE_TEAM.length > 0 && (
          <section aria-labelledby="team-title" className="section-pad">
            <div className={`${inner} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
              <h2 id="team-title" className="text-title lg:col-span-4">Core team</h2>
              <ul className="border-t border-border lg:col-span-8">
                {CORE_TEAM.map((m) => (
                  <li
                    key={m.name}
                    className="flex flex-col gap-5 border-b border-border py-6 sm:flex-row sm:items-center"
                  >
                    <div className="shrink-0">
                      <MemberPhoto src={m.image} alt={m.name} initials={m.initials} className="h-20 w-20" />
                    </div>
                    <div className="sm:w-52 sm:shrink-0">
                      <h3 className="font-semibold text-foreground">{m.name}</h3>
                      <p className="mt-1 text-sm text-primary">{m.role}</p>
                    </div>
                    <p className="text-sm leading-7 text-muted">{m.focus}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Call to action */}
        <section aria-labelledby="cta-title" className="section-pad pt-0">
          <motion.div
            variants={fadeUp}
            {...reveal}
            className={`${inner} surface flex flex-col gap-8 rounded-panel p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between`}
          >
            <h2 id="cta-title" className="max-w-xl text-title">
              Have a product in mind?
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/Contact"
                className="btn-primary group inline-flex items-center justify-center gap-3 rounded-control px-6 py-3.5 text-sm font-semibold"
              >
                Start a conversation
                <FaArrowRight aria-hidden="true" size={12} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/portfolio"
                className="btn-ghost inline-flex items-center justify-center rounded-control px-6 py-3.5 text-sm font-semibold"
              >
                View our work
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}