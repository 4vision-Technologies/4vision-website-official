"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
} from "react-icons/si";
import { HiOutlineCube } from "react-icons/hi";
import { DETAILED_SERVICES } from "@/lib/data";
import { FaArrowRight, FaCheck } from "react-icons/fa";

const ICONS = {
  SiFlutter,
  SiNextdotjs,
  SiNodedotjs,
  HiOutlineCube,
};

export default function ServicesPage() {
  return (
    <main className="bg-white">
      <section className="px-4 pb-12 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#2B59FF]">
            Services
          </p>
          <h1 className="font-display mb-5 text-4xl font-bold text-[#0B132B] sm:text-5xl md:text-6xl">
            What we ship for clients
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-[#5A6478]">
            Start with what we can confidently deliver: Flutter apps, web
            platforms, APIs, and custom systems — then expand with trusted partners.
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {DETAILED_SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.title}
                className="rounded-[2rem] border border-slate-200 bg-[#F4F7FC] p-8"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <div
                  className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, #00C6FF 0%, #2B59FF 55%, #7B5CFF 100%)",
                  }}
                >
                  {Icon && <Icon size={26} />}
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0B132B]">
                  {service.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[#5A6478]">
                      <FaCheck className="mt-1 shrink-0 text-[#2B59FF]" size={14} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <div className="mx-auto mt-14 max-w-3xl rounded-[2rem] bg-[#0B132B] px-8 py-10 text-center text-white">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">
            Need a scoped proposal?
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-white/70">
            Share your timeline, budget range, and decision-maker. We respond with
            clarifying questions and a written outline of deliverables.
          </p>
          <Link
            href="/Contact"
            className="btn-primary mt-7 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold"
          >
            Contact Us <FaArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
