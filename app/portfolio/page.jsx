"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/data";
import { FaArrowRight, FaGooglePlay, FaAppStoreIos } from "react-icons/fa";

export default function PortfolioPage() {
  return (
    <main className="bg-white">
      <section className="ambient px-4 pb-10 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="pill mb-5">Portfolio</span>
          <h1 className="font-display mb-5 text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl md:text-6xl">
            Live products on the stores
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-[#5A6478]">
            Real Flutter apps shipping on Google Play and the App Store —
            health, family habits, real estate, mobility, and games.
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.id}
              className="surface overflow-hidden rounded-[2rem]"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div
                className="flex items-end gap-5 p-6 sm:p-8"
                style={{
                  background: `linear-gradient(145deg, ${project.color} 0%, #0B132B 100%)`,
                }}
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white shadow-lg ring-2 ring-white/30 sm:h-24 sm:w-24">
                  <Image
                    src={project.image}
                    alt={`${project.name} app icon`}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="min-w-0 pb-1">
                  <span className="text-sm font-bold text-white/70">
                    {project.id}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-white/75">
                    {project.category}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="leading-relaxed text-[#5A6478]">
                  {project.description}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#2B59FF]">
                  {project.result}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-[#F7F8FC] px-3 py-1 text-xs font-semibold text-[#0B132B] ring-1 ring-slate-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.playStore && (
                    <a
                      href={project.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2B59FF]"
                    >
                      <FaGooglePlay size={14} />
                      Google Play
                    </a>
                  )}
                  {project.appStore && (
                    <a
                      href={project.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"
                    >
                      <FaAppStoreIos size={16} />
                      App Store
                    </a>
                  )}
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
