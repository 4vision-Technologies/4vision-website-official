"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { BRAND } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function FinalCTA() {
  return (
    <section className="section-pad bg-white px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] px-8 py-14 text-center text-white sm:px-12 sm:py-16"
        style={{
          background:
            "linear-gradient(135deg, #0B132B 0%, #152447 45%, #1a2a6c 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full opacity-50 blur-3xl"
          style={{ background: "radial-gradient(circle,#00C6FF,transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle,#7B5CFF,transparent 70%)" }}
        />

        <div className="relative z-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-[#7EB6FF]">
            Based in {BRAND.city}
          </p>
          <h2 className="font-display mx-auto max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ready to build something that feels premium?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Tell us about your app or platform. We&apos;ll reply with clear next
            steps from Gohar Town, Bahawalpur — serving clients worldwide.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/Contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
            >
              Start a project <FaArrowRight size={12} />
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/10"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
