"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { SiFlutter, SiNextdotjs, SiNodedotjs } from "react-icons/si";
import { HiOutlineCube } from "react-icons/hi";
import { DETAILED_SERVICES } from "@/lib/data";
import { FaArrowRight, FaCheck } from "react-icons/fa";

const ICONS = {
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  HiOutlineCube,
};

const EASE = [0.22, 1, 0.36, 1];

export default function ServicesPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-background">
        <section className="px-4 pb-14 pt-16 sm:px-6 md:pb-20 md:pt-28 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-sm font-medium text-primary">Services</p>
            <motion.h1
              className="max-w-3xl text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl md:text-6xl"
              initial={{ y: 28 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              What we ship for clients
            </motion.h1>
            <motion.p
              className="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              Start with what we can confidently deliver: Flutter apps, web
              platforms, APIs, and custom systems, then expand with trusted partners.
            </motion.p>
          </div>
        </section>

        <section aria-label="Our services" className="px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {DETAILED_SERVICES.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <motion.article
                  key={service.title}
                  className="group relative grid gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-14"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  {/* Base rule, with an accent that sweeps across on hover */}
                  <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-border-strong" />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex items-start gap-5 md:col-span-6">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-surface text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-on-primary">
                      {Icon && <Icon aria-hidden size={26} />}
                    </span>
                    <h2 className="text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                      {service.title}
                    </h2>
                  </div>
                  <ul className="space-y-3 md:col-span-6">
                    {service.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-muted">
                        <FaCheck aria-hidden className="mt-1.5 shrink-0 text-growth" size={13} />
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}

            <motion.div
              className="mt-10 grid items-center gap-8 rounded-xl bg-[#0f172a] p-8 text-white sm:p-12 lg:grid-cols-[1fr_auto] dark:bg-surface"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-2xl font-bold sm:text-4xl">Need a scoped proposal?</h2>
                <p className="mt-3 max-w-xl leading-relaxed text-white/70">
                  Share your timeline, budget range, and decision-maker. We respond with
                  clarifying questions and a written outline of deliverables.
                </p>
              </div>
              <Link
                href="/Contact"
                className="btn-primary group inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium"
              >
                Contact Us
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}