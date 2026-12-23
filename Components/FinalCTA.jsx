
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaWhatsapp,
} from "react-icons/fa6";
import { BRAND } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function FinalCTA() {
  return (
    <section className="section-pad bg-background px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B132B]"
      >
        {/* Background atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 12% 0%, rgba(43,89,255,0.25), transparent 42%), radial-gradient(ellipse at 100% 100%, rgba(0,198,255,0.13), transparent 38%)",
          }}
        />

        {/* Subtle grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom right, black, transparent 75%)",
          }}
        />

        <div className="relative grid gap-10 px-7 py-12 sm:px-10 sm:py-14 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-16 lg:px-16 lg:py-20">
          {/* Main message */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#55D6A5]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                Based in {BRAND.city} · Working worldwide
              </span>
            </div>

            <h2 className="font-display max-w-3xl text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.5rem]">
              Have an idea?
              <span className="mt-1 block text-[#83A7FF]">
                Let&apos;s build it right.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              From the first conversation to the final release, we help turn
              ambitious ideas into reliable digital products. Tell us what
              you&apos;re planning, and let&apos;s explore the next step.
            </p>
          </div>

          {/* Action panel */}
          <div className="relative rounded-2xl border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
              Start a conversation
            </p>

            <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Let&apos;s discuss your project.
            </h3>

            <p className="mt-2 text-sm leading-6 text-white/55">
              Share your goals and we&apos;ll help you figure out a clear way
              forward.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <Link
                href="/Contact"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#2B59FF] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#416BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83A7FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111D3B]"
              >
                Start a project
                <FaArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <a
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white/90 transition duration-300 hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#83A7FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111D3B]"
              >
                <FaWhatsapp size={16} />
                Chat on WhatsApp
                <FaArrowUpRightFromSquare
                  size={11}
                  className="ml-1 text-white/45"
                />
              </a>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-xs leading-5 text-white/45">
                No pressure. Just a conversation about what you want to build.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
