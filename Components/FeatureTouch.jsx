"use client";

import { motion } from "framer-motion";
import {
  HiOutlineClipboardCheck,
  HiOutlineLightningBolt,
  HiOutlineBadgeCheck,
} from "react-icons/hi";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const FEATURES = [
  {
    icon: HiOutlineClipboardCheck,
    eyebrow: "Scoped delivery",
    title: "Plan with precision",
    text: "Clear milestones, written deliverables, and no vague promises — so everyone knows what ships and when.",
    points: [
      "Discovery before estimates",
      "Exclusions documented upfront",
    ],
  },
  {
    icon: HiOutlineLightningBolt,
    eyebrow: "Build quality",
    title: "Ship in clean cycles",
    text: "Iterative builds with demos and approvals. You see progress early, not only at the finish line.",
    points: [
      "Milestone demos & reviews",
      "Quality checks every release",
    ],
  },
  {
    icon: HiOutlineBadgeCheck,
    eyebrow: "After launch",
    title: "Stay supported",
    text: "Monitoring, fixes, and optional retainers so your product stays sharp after go-live.",
    points: [
      "Release & store support",
      "Maintenance when you need it",
    ],
  },
];

export default function FeatureTouch() {
  return (
    <section className="ambient section-pad bg-[#F7F8FC]">
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="pill mb-5">How we work</span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
            Product craft, without the chaos.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5A6478] sm:text-lg">
            A calm, clear process — the same polish you expect from a premium
            product experience, applied to how we build software.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-5 lg:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {FEATURES.map(({ icon: Icon, eyebrow, title, text, points }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              className="surface surface-lift rounded-[1.75rem] p-7 sm:p-8"
            >
              <div
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #00C6FF 0%, #2B59FF 55%, #7B5CFF 100%)",
                }}
              >
                <Icon size={22} />
              </div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#2B59FF]">
                {eyebrow}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0B132B]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A6478] sm:text-base">
                {text}
              </p>
              <ul className="mt-5 space-y-2.5">
                {points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 text-sm text-[#0B132B]/85"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B59FF]" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
