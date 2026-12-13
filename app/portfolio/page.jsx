"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/data";
import { FaArrowRight } from "react-icons/fa";

export default function PortfolioPage() {
  return (
    <main className="bg-white">
      <section className="px-4 pb-10 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#2B59FF]">
            Portfolio
          </p>
          <h1 className="font-display mb-5 text-4xl font-bold text-[#0B132B] sm:text-5xl md:text-6xl">
            Selected product work
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-[#5A6478]">
            A curated look at products we build across mobile, web, and SaaS —
            designed for clarity, performance, and business impact.
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              className="overflow-hidden rounded-[2rem] border border-slate-200 bg-[#F4F7FC]"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div
                className="flex h-44 items-end p-6 sm:h-52"
                style={{
                  background: `linear-gradient(145deg, ${project.color} 0%, #0B132B 100%)`,
                }}
              >
                <div>
                  <span className="text-sm font-bold text-white/70">{project.id}</span>
                  <h2 className="font-display text-3xl font-bold text-white">
                    {project.name}
                  </h2>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-sm font-semibold text-[#2B59FF]">{project.category}</p>
                <p className="mt-3 leading-relaxed text-[#5A6478]">
                  {project.description}
                </p>
                {project.result && (
                  <p className="mt-3 text-sm font-semibold text-[#2B59FF]">
                    Outcome: {project.result}
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0B132B] ring-1 ring-slate-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/Contact"
            className="btn-primary inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold"
          >
            Discuss your project <FaArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}
