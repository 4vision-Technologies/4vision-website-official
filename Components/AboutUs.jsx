"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { HiOutlineEye, HiOutlineGlobeAlt, HiOutlineChip } from "react-icons/hi";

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
    text: "Serving Pakistan SMEs and international clients with the same bar.",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="bg-white px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0B132B] p-8 text-white sm:p-10">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-60 blur-3xl"
              style={{ background: "linear-gradient(135deg,#00C6FF,#2B59FF)" }}
            />
            <div
              className="pointer-events-none absolute -bottom-12 left-8 h-36 w-36 rounded-full opacity-50 blur-3xl"
              style={{ background: "linear-gradient(135deg,#2B59FF,#7B5CFF)" }}
            />
            <p className="relative mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#7EB6FF]">
              About 4Vision
            </p>
            <h2 className="font-display relative mb-5 text-3xl font-bold leading-tight sm:text-4xl">
              Building digital products that businesses can trust.
            </h2>
            <p className="relative mb-8 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              Founded by an engineer and an operator — technical delivery led by
              Muhammad Ayaz Aslam, business and client work led by Mahtab Randhawa.
            </p>
            <div className="relative grid gap-4 sm:grid-cols-3">
              {[
                ["50+", "Projects*"],
                ["2", "Founders"],
                ["4+", "Markets"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center"
                >
                  <div className="font-display text-2xl font-bold">{n}</div>
                  <div className="text-xs text-white/60">{l}</div>
                </div>
              ))}
            </div>
            <p className="relative mt-4 text-[11px] text-white/40">
              *Illustrative figures for website demo — replace with verified stats.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="mb-6 inline-block rounded-full border border-[#0B132B] px-5 py-2 text-sm font-semibold">
            Who We Are
          </span>
          <h2 className="font-display mb-5 text-4xl font-bold leading-tight text-[#0B132B] sm:text-5xl">
            ABOUT 4VISION
            <br />
            TECHNOLOGIES
          </h2>
          <p className="mb-4 text-base leading-relaxed text-[#5A6478]">
            We are a focused software partner for mobile apps, web platforms, and
            backend systems — starting lean, shipping clearly scoped work, and
            growing through referrals and consistent delivery.
          </p>
          <p className="mb-8 text-base leading-relaxed text-[#5A6478]">
            From idea to launch, we combine practical product thinking with solid
            engineering so your users get something that works in the real world.
          </p>

          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {cards.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-[#F4F7FC] p-4"
              >
                <Icon className="mb-3 text-[#2B59FF]" size={22} />
                <h3 className="mb-1 text-sm font-bold text-[#0B132B]">{title}</h3>
                <p className="text-xs leading-relaxed text-[#5A6478]">{text}</p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="group inline-flex items-center gap-2 font-semibold text-[#2B59FF]"
          >
            Learn More Now
            <FaArrowRight className="transition group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
