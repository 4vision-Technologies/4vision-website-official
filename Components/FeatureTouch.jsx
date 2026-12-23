"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import {
  HiOutlineClipboardCheck,
  HiOutlineLightningBolt,
  HiOutlineBadgeCheck,
} from "react-icons/hi";
import { FaCheck } from "react-icons/fa";
import { fadeUp, viewportOnce } from "@/lib/motion";

const FEATURES = [
  {
    icon: HiOutlineClipboardCheck,
    eyebrow: "Scoped delivery",
    title: "Plan with precision",
    text: "Clear milestones, written deliverables, and no vague promises, so everyone knows what ships and when.",
    points: ["Discovery before estimates", "Exclusions documented upfront"],
  },
  {
    icon: HiOutlineLightningBolt,
    eyebrow: "Build quality",
    title: "Ship in clean cycles",
    text: "Iterative builds with demos and approvals. You see progress early, not only at the finish line.",
    points: ["Milestone demos & reviews", "Quality checks every release"],
  },
  {
    icon: HiOutlineBadgeCheck,
    eyebrow: "After launch",
    title: "Stay supported",
    text: "Monitoring, fixes, and optional retainers so your product stays sharp after go-live.",
    points: ["Release & store support", "Maintenance when you need it"],
  },
];

export default function FeatureTouch() {
  const trackRef = useRef(null);
  // The line fills as the visitor scrolls through the three stages
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section aria-labelledby="craft-title" className="section-pad bg-surface">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="pill mb-5">How we work</span>
          <h2
            id="craft-title"
            className="text-4xl font-bold leading-tight text-foreground sm:text-5xl"
          >
            Product craft, without the chaos.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            A calm, clear process, the same polish you expect from a premium
            product experience, applied to how we build software.
          </p>
        </motion.div>

        <ol ref={trackRef} className="relative lg:col-span-7">
          <span
            aria-hidden
            className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 bg-border"
          />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-6 left-6 top-6 -ml-px w-0.5 origin-top bg-primary"
          />

          {FEATURES.map(({ icon: Icon, eyebrow, title, text, points }) => (
            <li
              key={title}
              className="relative grid grid-cols-[3rem_1fr] gap-5 pb-12 last:pb-0 sm:gap-8 sm:pb-16"
            >
              {/* Stage marker lights up when its stage is reached */}
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border-strong bg-surface text-primary">
                <Icon aria-hidden size={22} />
                <motion.span
                  aria-hidden
                  className="absolute -inset-px flex items-center justify-center rounded-full bg-primary text-on-primary"
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -35% 0px" }}
                  transition={{ duration: 0.35 }}
                >
                  <Icon size={22} />
                </motion.span>
              </span>

              <motion.div
                initial={{ opacity: 0, x: 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-xl border border-border bg-background p-6 transition-colors hover:border-primary sm:p-8"
              >
                <p className="mb-2 font-mono text-sm font-medium text-primary">
                  {eyebrow}
                </p>
                <h3 className="text-2xl font-bold text-foreground">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{text}</p>
                <ul className="mt-5 flex flex-col gap-2.5 border-t border-border pt-5">
                  {points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm text-foreground">
                      <FaCheck aria-hidden size={12} className="shrink-0 text-growth" />
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}