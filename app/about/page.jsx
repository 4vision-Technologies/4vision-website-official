"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PROCESS_STEPS, TEAM } from "@/lib/data";
import { FaArrowRight } from "react-icons/fa";
import MemberPhoto from "@/Components/MemberPhoto";

export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="relative overflow-hidden px-4 pb-16 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse at top right, rgba(0,198,255,0.12), transparent 45%), radial-gradient(ellipse at bottom left, rgba(123,92,255,0.1), transparent 40%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.p
            className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#2B59FF]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            About Us
          </motion.p>
          <motion.h1
            className="font-display mb-6 text-4xl font-bold text-[#0B132B] sm:text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            Building Digital Products.
            <br />
            <span className="brand-text-gradient">Empowering Businesses.</span>
          </motion.h1>
          <motion.p
            className="mx-auto max-w-2xl text-lg text-[#5A6478]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            4Vision Technologies is a Bahawalpur-based software company building
            reliable apps and platforms for local and international clients,
            led by CEO Muhammad Ayaz Aslam, COO Mahtab Randhawa, and CTO Hanan Ali.
            Based in Gohar Town, Bahawalpur.
          </motion.p>
        </div>
      </section>

      <section className="border-y border-slate-100 bg-[#F4F7FC] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {[
            {
              name: "Muhammad Ayaz Aslam",
              role: "CEO",
              text: "Company vision, product direction, and leadership, aligning engineering and business around clear delivery.",
              image: "/images/ayaz.jpeg",
              initials: "AA",
            },
            {
              name: "Mahtab Randhawa",
              role: "COO",
              text: "Operations, client success, proposals, project coordination, and day-to-day commercial execution.",
              image: "/images/mahtab.jpeg",
              initials: "MR",
            },
            {
              name: "Hanan Ali",
              role: "CTO",
              text: "Engineering leadership, architecture, mobile and web delivery, and technical quality across products.",
              image: "/images/hanan.jpeg",
              initials: "HA",
            },
          ].map((f, i) => (
            <motion.div
              key={f.name}
              className="rounded-3xl border border-slate-200 bg-white p-8"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              {f.name === "Muhammad Ayaz Aslam" ? (
                <div className="relative mb-5 h-36 w-36 overflow-hidden rounded-2xl bg-[#EEF1F8] shadow-md ring-1 ring-black/5">
                  <Image
                    src="/images/ayaz.jpeg"
                    alt="Muhammad Ayaz Aslam"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="144px"
                  />
                </div>
              ) : (
                <div className="mb-5">
                  <MemberPhoto
                    src={f.image}
                    alt={f.name}
                    initials={f.initials}
                    className="h-36 w-36"
                  />
                </div>
              )}
              <h2 className="font-display text-2xl font-bold text-[#0B132B]">
                {f.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-[#2B59FF]">{f.role}</p>
              <p className="mt-4 leading-relaxed text-[#5A6478]">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display mb-10 text-center text-3xl font-bold text-[#0B132B] sm:text-4xl">
            How we work
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-3xl border border-slate-200 bg-white p-6"
              >
                <div className="font-display text-3xl font-bold text-[#2B59FF]">
                  {s.step}
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#0B132B]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6478]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0B132B] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display mb-8 text-center text-3xl font-bold sm:text-4xl">
            Core team
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {TEAM.map((m) => (
              <motion.div
                key={m.name}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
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
                <p className="mt-1 text-sm text-[#7EB6FF]">{m.role}</p>
                <p className="mt-2 text-sm text-white/60">{m.focus}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/Contact"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold"
            >
              Start a conversation <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
