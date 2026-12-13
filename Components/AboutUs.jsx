"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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
    text: "Based in Bahawalpur — serving Pakistan and international clients with the same bar.",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="ambient section-pad bg-white">
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          className="relative"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0B132B] p-8 text-white shadow-[0_24px_60px_rgba(11,19,43,0.25)] sm:p-10">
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
            <p className="relative mb-6 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              Founded by an engineer and an operator — technical delivery led by
              Muhammad Ayaz Aslam, business and client work led by Mahtab Randhawa.
            </p>
            <ul className="relative mb-8 space-y-2.5 text-sm text-white/80">
              {[
                "Flutter apps shipped store-ready",
                "Web platforms built to scale",
                "Clear communication every milestone",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                    <FaCheck size={10} className="text-[#00C6FF]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="relative grid gap-3 sm:grid-cols-3">
              {[
                [`${STATS.projects}+`, "Projects"],
                ["2", "Founders"],
                [`${STATS.markets}+`, "Markets"],
              ].map(([n, l]) => (
                <div
                  key={l}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur-sm"
                >
                  <div className="font-display text-2xl font-bold">{n}</div>
                  <div className="text-xs text-white/60">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="pill mb-6">Who We Are</span>
          <h2 className="font-display mb-5 text-4xl font-bold leading-tight tracking-tight text-[#0B132B] sm:text-5xl">
            ABOUT 4VISION
            <br />
            TECHNOLOGIES
          </h2>
          <p className="mb-4 text-base leading-relaxed text-[#5A6478]">
            We are a focused software house for mobile apps, web platforms, and
            backend systems — lean by design, precise on scope, and serious about
            delivery quality.
          </p>
          <p className="mb-8 text-base leading-relaxed text-[#5A6478]">
            From idea to launch, we blend product thinking with disciplined
            engineering so your users get software that looks sharp and works under
            real pressure.
          </p>

          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {cards.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="surface surface-lift rounded-2xl p-4"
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
