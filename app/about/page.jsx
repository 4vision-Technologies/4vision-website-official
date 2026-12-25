"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { PROCESS_STEPS, TEAM } from "@/lib/data";
import { FaArrowRight } from "react-icons/fa";
import MemberPhoto from "@/Components/MemberPhoto";

export default function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-background">
        <section className="px-4 pb-16 pt-16 sm:px-6 md:pb-24 md:pt-28 lg:px-8">
          <div className="mx-auto max-w-5xl text-center">
            <motion.p
              className="mb-5 text-sm font-medium text-primary"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              About Us
            </motion.p>
            <motion.h1
              className="mb-7 text-4xl font-bold leading-[1.1] text-foreground sm:text-5xl md:text-6xl"
              initial={{ y: 28 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Building Digital Products.
              <br />
              <span className="text-primary">Empowering Businesses.</span>
            </motion.h1>
            <motion.p
              className="mx-auto max-w-2xl text-lg leading-relaxed text-muted"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              4Vision Technologies is a Bahawalpur-based software company building
              reliable apps and platforms for local and international clients,
              led by CEO Muhammad Ayaz Aslam, COO Mahtab Randhawa, and CTO Hanan Ali.
              Based in Gohar Town, Bahawalpur.
            </motion.p>
          </div>
        </section>

        <section className="border-y border-border bg-surface px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-3 md:gap-8">
            {[
              {
                name: "Muhammad Ayaz Aslam",
                role: "CEO",
                text: "Company vision, product direction, and leadership, aligning engineering and business around clear delivery.",
                image: "/images/ceo.jpeg",
              },
              {
                name: "Mahtab Randhawa",
                role: "COO",
                text: "Operations, client success, proposals, project coordination, and day-to-day commercial execution.",
                image: "/images/mahtab.jpeg",
              },
              {
                name: "Hanan Ali",
                role: "CTO",
                text: "Engineering leadership, architecture, mobile and web delivery, and technical quality across products.",
                image: "/images/hanan.jpeg",
              },
            ].map((f, i) => (
              <motion.article
                key={f.name}
                className="group mx-auto w-full max-w-sm"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-background">
                  <Image
                    src={f.image}
                    alt={f.name}
                    fill
                    priority={i === 0}
                    className={
                      f.image?.includes("ceo.jpeg")
                        ? "object-cover object-[center_12%] scale-[1.45] origin-top"
                        : "object-cover object-top"
                    }
                    sizes="(min-width: 768px) 33vw, 384px"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-border-strong pb-3">
                  <h2 className="text-xl font-bold text-foreground">{f.name}</h2>
                  <p className="font-mono text-sm font-medium text-primary">{f.role}</p>
                </div>
                <p className="mt-4 leading-relaxed text-muted">{f.text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-3xl font-bold text-foreground sm:text-4xl">
              How we work
            </h2>
            <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {PROCESS_STEPS.map((s, i) => (
                <li key={s.step} className="relative border-t border-border pt-6">
                  {/* Line draws step by step to show the sequence */}
                  <motion.span
                    aria-hidden
                    className="absolute inset-x-0 -top-px h-0.5 origin-left bg-primary"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.35 }}
                  />
                  <span className="font-mono text-sm font-medium text-primary">{s.step}</span>
                  <h3 className="mt-3 text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#0f172a] px-4 py-16 text-white sm:px-6 md:py-24 lg:px-8 dark:bg-surface">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-3xl font-bold sm:text-4xl">Core team</h2>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {TEAM.map((m, i) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
                  className="border-t border-white/15 pt-6"
                >
                  <div className="mb-4">
                    <MemberPhoto
                      src={m.image}
                      alt={m.name}
                      initials={m.initials}
                      className="h-24 w-24"
                    />
                  </div>
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="mt-1 text-sm text-[#38bdf8]">{m.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{m.focus}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-14 border-t border-white/15 pt-10 text-center">
              <Link
                href="/Contact"
                className="btn-primary group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium"
              >
                Start a conversation
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}