"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import { HiOutlineEye, HiOutlineGlobeAlt, HiOutlineChip } from "react-icons/hi";
import { STATS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const cards = [
  {
    icon: HiOutlineEye,
    title: "Clarity first",
    text: "Scope, milestones, and ownership written down before build starts.",
  },
  {
    icon: HiOutlineChip,
    title: "Engineering led",
    text: "Flutter, web, and APIs delivered by people who own the outcome.",
  },
  {
    icon: HiOutlineGlobeAlt,
    title: "Local + global",
    text: "Based in Bahawalpur, serving Pakistan and international clients with the same bar.",
  },
];

export default function AboutUs() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="section-pad bg-background">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Heading comes first on mobile, sits on the right on desktop */}
          <motion.div
            className="lg:order-2 lg:col-span-7"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <span className="pill mb-6">Who We Are</span>
            <h2 className="mb-6 text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              About 4Vision Technologies
            </h2>
            <p className="mb-4 max-w-2xl text-lg leading-relaxed text-foreground">
              We are a focused software house for mobile apps, web platforms, and
              backend systems, lean by design, precise on scope, and serious about
              delivery quality.
            </p>
            <p className="mb-10 max-w-2xl leading-relaxed text-muted">
              From idea to launch, we blend product thinking with disciplined
              engineering so your users get software that looks sharp and works under
              real pressure.
            </p>

            <ul className="mb-10 border-t border-border">
              {cards.map(({ icon: Icon, title, text }, i) => (
                <motion.li
                  key={title}
                  className="group grid grid-cols-[auto_1fr] gap-x-4 border-b border-border py-5 sm:grid-cols-[auto_11rem_1fr]"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <Icon
                    aria-hidden
                    className="mt-0.5 text-primary transition-transform group-hover:scale-125"
                    size={22}
                  />
                  <h3 className="text-base font-bold text-foreground">{title}</h3>
                  <p className="col-start-2 text-sm leading-relaxed text-muted sm:col-start-3">
                    {text}
                  </p>
                </motion.li>
              ))}
            </ul>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 font-medium text-primary"
            >
              Learn More Now
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <motion.div
            className="lg:sticky lg:top-28 lg:order-1 lg:col-span-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <div className="rounded-xl bg-[#0f172a] p-7 text-white sm:p-10 dark:bg-surface">
              <h3 className="mb-5 text-2xl font-bold leading-snug sm:text-3xl">
                Building digital products that businesses can trust.
              </h3>
              <p className="mb-7 text-sm leading-relaxed text-white/70 sm:text-base">
                Led by CEO Muhammad Ayaz Aslam, with COO Mahtab Randhawa on operations
                and CTO Hanan Ali driving engineering.
              </p>
              <ul className="mb-9 space-y-3 text-sm text-white/85">
                {[
                  "Flutter apps shipped store-ready",
                  "Web platforms built to scale",
                  "Clear communication every milestone",
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                  >
                    <FaCheck aria-hidden size={12} className="text-[#38bdf8]" />
                    {item}
                  </motion.li>
                ))}
              </ul>
              <dl className="grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-6">
                {[
                  [`${STATS.projects}+`, "Projects"],
                  ["2", "Founders"],
                  [`${STATS.markets}+`, "Markets"],
                ].map(([n, l]) => (
                  <div key={l} className="flex flex-col-reverse px-3 first:pl-0">
                    <dt className="text-xs text-white/60">{l}</dt>
                    <dd className="font-mono text-2xl font-medium sm:text-3xl">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}