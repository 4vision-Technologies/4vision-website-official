"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import {
  HiOutlineEye,
  HiOutlineGlobeAlt,
  HiOutlineChip,
} from "react-icons/hi";

import { STATS, TEAM } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const PRINCIPLES = [
  {
    number: "01",
    icon: HiOutlineEye,
    title: "Clarity before code",
    text: "Every project starts with clear scope, defined milestones, and shared expectations.",
  },
  {
    number: "02",
    icon: HiOutlineChip,
    title: "Engineering with purpose",
    text: "We build mobile applications, web platforms, and backend systems with a focus on quality.",
  },
  {
    number: "03",
    icon: HiOutlineGlobeAlt,
    title: "Built for a wider world",
    text: "Based in Bahawalpur, Pakistan, we work with businesses locally and internationally.",
  },
];

const PROMISES = [
  "Mobile applications built for launch",
  "Web platforms designed for growth",
  "Transparent communication throughout",
];

const LEADERS = TEAM.slice(0, 3);

const FIGURES = [
  [`${STATS.projects}+`, "Projects delivered"],
  [`${STATS.markets}+`, "Markets served"],
  [`${LEADERS.length}`, "Leadership team"],
];

export default function AboutUs() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad overflow-hidden bg-background"
    >
      <div className="mx-auto max-w-site">

        {/* Introduction */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid gap-8 lg:grid-cols-12 lg:gap-16"
        >
          <motion.div variants={fadeUp} className="lg:col-span-5">
            <p className="label-tech mb-5 flex items-center gap-3">
              <span
                className="h-px w-8 bg-primary"
                aria-hidden="true"
              />
              Who We Are
            </p>

            <h2
              id="about-heading"
              className="text-title text-foreground text-balance"
            >
              About 4Vision Technologies
            </h2>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="lg:col-span-7 lg:pt-10"
          >
            <p className="text-lead font-medium leading-relaxed text-foreground text-balance">
              We build digital products that bring ideas to life.
              From mobile applications to web platforms and backend
              systems, we turn complex requirements into reliable
              software.
            </p>

            <p className="mt-5 max-w-2xl leading-relaxed text-muted">
              Combining thoughtful product decisions with disciplined
              engineering, we help businesses create digital
              experiences that are practical, scalable, and built
              around real-world needs.
            </p>

            <Link
              href="/about"
              className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-primary transition-colors hover:text-growth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              Discover our story

              <FaArrowRight
                aria-hidden="true"
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Principles */}
        <ul className="mt-16 grid border-y border-border md:grid-cols-3">
          {PRINCIPLES.map(({ number, icon: Icon, title, text }, i) => (
            <motion.li
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative border-b border-border py-8 last:border-b-0 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs tracking-wider text-muted">
                  {number}
                </span>

                <Icon
                  aria-hidden="true"
                  size={23}
                  className="text-primary transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>

              <h3 className="mt-7 text-heading font-semibold text-foreground">
                {title}
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-7 text-muted">
                {text}
              </p>

              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 ease-brand group-hover:scale-x-100 md:bottom-auto md:top-0"
              />
            </motion.li>
          ))}
        </ul>

        {/* Trust and Leadership */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 overflow-hidden rounded-panel border border-border bg-surface"
        >
          <div className="grid gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-12">

            {/* Leadership */}
            <div className="lg:col-span-7">
              <p className="label-tech mb-5">
                The people behind the work
              </p>

              <h3 className="max-w-xl text-title text-foreground text-balance">
                Building digital products with people who care about the outcome.
              </h3>

              <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex shrink-0 -space-x-3">
                  {LEADERS.map((person) => (
                    <Image
                      key={person.name}
                      src={person.image}
                      alt={`${person.name}, ${person.role}`}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-full border-2 border-surface object-cover"
                    />
                  ))}
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground">
                    Led by an experienced leadership team
                  </p>

                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    Product direction, operations, and engineering
                    working together to deliver meaningful results.
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Commitments */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="label-tech mb-3">
                What you can expect
              </p>

              <ul className="divide-y divide-border border-y border-border">
                {PROMISES.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: 0.15 + i * 0.1,
                    }}
                    className="flex items-center gap-4 py-5 text-sm font-medium text-foreground"
                  >
                    <FaCheck
                      aria-hidden="true"
                      size={12}
                      className="shrink-0 text-growth"
                    />

                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company Figures */}
          <dl className="grid grid-cols-1 divide-y divide-border border-t border-border bg-background/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {FIGURES.map(([value, label]) => (
              <div
                key={label}
                className="flex items-end justify-between gap-4 px-6 py-6 sm:flex-col sm:items-start sm:px-10 sm:py-8"
              >
                <dd className="font-mono text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
                  {value}
                </dd>

                <dt className="text-sm text-muted">
                  {label}
                </dt>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}