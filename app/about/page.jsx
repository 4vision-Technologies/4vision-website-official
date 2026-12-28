"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight, FaGlobe, FaLinkedinIn } from "react-icons/fa";

import MemberPhoto from "@/Components/MemberPhoto";
import { PROCESS_STEPS, STATS, TEAM, TEAM_PLACEHOLDERS } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const LEADERS = [
  {
    name: "Muhammad Ayaz Aslam",
    role: "Chief Executive Officer",
    text: "Company vision, product direction and leadership, aligning engineering and business around clear delivery.",
    image: "/images/ceo.jpeg",
    imageClass: "origin-top scale-[1.45] object-[center_12%]",
  },
  {
    name: "Mahtab Randhawa",
    role: "Chief Operating Officer",
    text: "Operations, client success, proposals, project coordination and day-to-day commercial execution.",
    image: "/images/mahtab.jpeg",
    imageClass: "object-top",
  },
  {
    name: "Hanan Ali",
    role: "Chief Technology Officer",
    text: "Engineering leadership, architecture, mobile and web delivery and technical quality across products.",
    image: "/images/hanan.jpeg",
    imageClass: "object-top",
  },
];

const PRINCIPLES = [
  {
    title: "Clarity before code",
    text: "Every project starts with a clear scope, defined milestones and shared expectations.",
  },
  {
    title: "Engineering with purpose",
    text: "We build mobile apps, web applications and Shopify stores with a focus on quality.",
  },
  {
    title: "Built for a wider world",
    text: "Based in Bahawalpur, Pakistan, we work with businesses locally and internationally.",
  },
];

const FACTS = [
  { label: "Projects delivered", value: `${STATS.projects}+` },
  { label: "Markets served", value: `${STATS.markets}+` },
  { label: "Based in", value: "Satellite Town, Bahawalpur" },
];

// The first three entries of TEAM are the leaders shown above.
const CORE_TEAM = [...TEAM.slice(3), ...TEAM_PLACEHOLDERS];

const PER_ROW = 5;
const TEAM_ROWS = Array.from(
  { length: Math.ceil(CORE_TEAM.length / PER_ROW) },
  (_, r) => CORE_TEAM.slice(r * PER_ROW, (r + 1) * PER_ROW)
);

const LINK_CLASS =
  "pointer-events-auto inline-flex items-center gap-2 rounded-control border border-current px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current";

const reveal = {
  initial: "hidden",
  whileInView: "show",
  viewport: viewportOnce,
};

const inner = "mx-auto max-w-site";

function TeamCard({ member, number, isActive, onSelect }) {
  const title = member.isPlaceholder ? member.role : member.name;
  const subtitle = member.isPlaceholder ? "Profile coming soon" : member.role;
  const panelId = `team-panel-${number}`;

  return (
    <article
      onPointerEnter={(e) => e.pointerType === "mouse" && onSelect()}
      style={{ flexGrow: isActive ? 3 : 0.85 }}
      className={`relative flex min-w-0 flex-col overflow-hidden rounded-panel border p-5 transition-[background-color,border-color,flex-grow] duration-500 ease-brand motion-reduce:transition-none md:basis-0 ${
        isActive
          ? "border-primary bg-primary text-on-primary"
          : "border-border bg-surface text-foreground hover:border-primary/50"
      }`}
    >
      <button
        type="button"
        onClick={onSelect}
        onFocus={onSelect}
        aria-expanded={isActive}
        aria-controls={panelId}
        aria-label={`View details for ${title}`}
        className="absolute inset-0 cursor-pointer rounded-panel focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      />

      <div className="pointer-events-none relative flex items-start justify-between gap-3">
        {member.isPlaceholder ? (
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-panel border border-current font-mono"
          >
            {member.initials}
          </div>
        ) : (
          <MemberPhoto
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            initials={member.initials}
            className="h-16 w-16"
          />
        )}
        <span aria-hidden="true" className="font-mono text-xs">
          {String(number).padStart(2, "0")}
        </span>
      </div>

      <div
        className={`pointer-events-none relative mt-5 md:mt-auto ${
          isActive ? "" : "md:self-start md:rotate-180 md:[writing-mode:vertical-rl]"
        }`}
      >
        <h3
          className={`font-display font-semibold ${
            isActive ? "text-2xl" : "text-base md:whitespace-nowrap"
          }`}
        >
          {title}
        </h3>
        {isActive && <p className="mt-1 text-sm font-medium opacity-80">{subtitle}</p>}
      </div>

      <div
        id={panelId}
        className={`pointer-events-none relative grid transition-[grid-template-rows,opacity] duration-500 ${
          isActive
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="max-w-md pt-4 text-sm leading-7">{member.focus}</p>

          {(member.linkedin || member.portfolio) && (
            <div className="mt-4 flex flex-wrap gap-3 p-1">
              {member.linkedin && (
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  <FaLinkedinIn aria-hidden="true" /> LinkedIn
                </a>
              )}
              {member.portfolio && (
                <a href={member.portfolio} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  <FaGlobe aria-hidden="true" /> Portfolio
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function CoreTeam() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="team-title" className="section-pad">
      <div className={inner}>
       
<p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-primary">
  <span aria-hidden="true" className="h-px w-5 bg-primary/70" />
  Our People
</p>

<h2 id="team-title" className="text-title text-foreground tracking-[-0.035em]">
  Core <span className="text-primary">team</span>
</h2>

<p className="mt-4 max-w-prose-tight text-sm leading-7 text-muted sm:text-base sm:leading-8">
  The people behind our design, development and growth work.
</p>


        <div className="mt-10 flex flex-col gap-3">
          {TEAM_ROWS.map((row, r) => (
            <div key={r} className="flex flex-col gap-3 md:h-100 md:flex-row">
              {row.map((member, i) => {
                const index = r * PER_ROW + i;
                return (
                  <TeamCard
                    key={member.isPlaceholder ? member.role : member.name}
                    member={member}
                    number={index + 1}
                    isActive={active === index}
                    onSelect={() => setActive(index)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-background">
        {/* Introduction */}
        <section aria-labelledby="about-title" className="section-pad">
          <div className={inner}>
            
<p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-primary">
  <span aria-hidden="true" className="h-px w-5 bg-primary/70" />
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
    A software house
    <br />
    <span className="text-primary">building for the world.</span>
  </motion.h1>

  <p className="max-w-prose-tight text-lead text-muted lg:col-span-5 lg:pb-2">
    From Bahawalpur, we design and develop mobile apps, web
    applications and online stores for local and international
    clients.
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
                      alt={`${person.name}, ${person.role} of 4Vision Technologies`}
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
        <CoreTeam />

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
                Discuss your project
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