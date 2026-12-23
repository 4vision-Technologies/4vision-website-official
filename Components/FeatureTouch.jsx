"use client";

import { motion } from "framer-motion";
import {
  HiOutlineClipboardCheck,
  HiOutlineLightningBolt,
  HiOutlineBadgeCheck,
  HiOutlineSupport,
} from "react-icons/hi";
import { FaCheck } from "react-icons/fa";
import { fadeUp, viewportOnce } from "@/lib/motion";

const FEATURES = [
  {
    number: "01",
    category: "STRATEGY & PLANNING",
    title: "Clarity before execution.",
    description:
      "We define your objectives, requirements, and expectations before development begins. Every engagement starts with a clear direction.",
    deliverables: [
      "Discovery and requirement analysis",
      "Defined scope and milestones",
    ],
    icon: HiOutlineClipboardCheck,
  },
  {
    number: "02",
    category: "ENGINEERING & DEVELOPMENT",
    title: "Built with intention.",
    description:
      "We turn agreed requirements into reliable digital products through focused development cycles and thoughtful engineering.",
    deliverables: [
      "Iterative development and demos",
      "Transparent progress updates",
    ],
    icon: HiOutlineLightningBolt,
  },
  {
    number: "03",
    category: "QUALITY & DELIVERY",
    title: "Quality at every stage.",
    description:
      "We review, refine, and validate throughout development, keeping quality and agreed requirements central to every release.",
    deliverables: [
      "Release quality checks",
      "Review and approval milestones",
    ],
    icon: HiOutlineBadgeCheck,
  },
  {
    number: "04",
    category: "LAUNCH & SUPPORT",
    title: "Beyond the launch.",
    description:
      "A product's journey continues after release. We provide assistance with deployment, fixes, and maintenance as your needs evolve.",
    deliverables: [
      "Release and deployment support",
      "Ongoing maintenance options",
    ],
    icon: HiOutlineSupport,
  },
];

export default function FeatureTouch() {
  return (
    <section
      id="how-we-work"
      aria-labelledby="craft-title"
      className="section-pad overflow-hidden bg-surface"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-14">

        {/* Left: Section introduction */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="lg:sticky lg:top-28 lg:col-span-4 lg:pt-3"
        >
          <span className="pill mb-6 inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-growth"
            />
            How we work
          </span>

          <h2
            id="craft-title"
            className="max-w-lg text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]"
          >
            A better process.
            <span className="mt-1 block text-primary">
              Better outcomes.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-muted sm:text-lg">
            Great software is not just about what gets built. It is about how
            every decision, development stage, and delivery milestone comes
            together.
          </p>

          {/* Process overview */}
          <div className="mt-9 border-t border-border pt-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Our approach
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-foreground">
              <span>Plan</span>
              <span className="text-primary">/</span>
              <span>Build</span>
              <span className="text-primary">/</span>
              <span>Validate</span>
              <span className="text-primary">/</span>
              <span>Support</span>
            </div>
          </div>

          {/* Supporting statement */}
          <div className="mt-9 flex items-start gap-3">
            <span className="mt-0.5 h-8 w-1 shrink-0 bg-primary" />
            <p className="max-w-xs text-sm leading-6 text-muted">
              A structured approach that keeps expectations clear and
              progress visible from start to finish.
            </p>
          </div>
        </motion.div>

        {/* Right: Four-card grid */}
        <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-5">
          {FEATURES.map(
            (
              {
                number,
                category,
                title,
                description,
                deliverables,
                icon: Icon,
              },
              index
            ) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex min-h-[330px] min-w-0 flex-col border border-border bg-background p-5 transition-colors duration-300 hover:border-primary/50 sm:p-6 lg:p-7"
              >
                {/* Card header */}
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-border bg-surface text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                    <Icon size={21} aria-hidden="true" />
                  </span>

                  <span className="font-mono text-xs tabular-nums tracking-wider text-muted/70">
                    {number}
                  </span>
                </div>

                {/* Main content */}
                <div className="mt-7">
                  <p className="font-mono text-[10px] font-medium uppercase leading-5 tracking-[0.12em] text-primary sm:text-[11px]">
                    {category}
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-foreground sm:text-2xl">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {description}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="mt-auto pt-7">
                  <div className="mb-4 h-px w-full bg-border" />

                  <p className="mb-4 font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-muted">
                    Key deliverables
                  </p>

                  <ul className="flex flex-col gap-3">
                    {deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-foreground sm:text-[13px]"
                      >
                        <FaCheck
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-growth"
                          size={11}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            )
          )}
        </div>
      </div>
    </section>
  );
}