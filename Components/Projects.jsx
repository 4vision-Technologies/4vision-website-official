"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaGooglePlay, FaAppStoreIos } from "react-icons/fa";
import { PROJECTS, STATS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

function Counter({ target, suffix }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done.current) {
          done.current = true;
          let n = 0;
          const step = Math.max(1, Math.ceil(target / 60));
          const id = setInterval(() => {
            n = Math.min(n + step, target);
            setVal(n);
            if (n >= target) clearInterval(id);
          }, 25);
        }
      },
      { threshold: 0.6 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function StoreLinks({ project }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {project.playStore && (
        <a
          href={project.playStore}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#2B59FF]"
        >
          <FaGooglePlay size={12} />
          Play Store
        </a>
      )}
      {project.appStore && (
        <a
          href={project.appStore}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B132B] transition hover:border-[#2B59FF] hover:text-[#2B59FF]"
        >
          <FaAppStoreIos size={14} />
          App Store
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="ambient section-pad bg-[#F7F8FC]">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <span className="pill mb-6">Portfolio</span>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl md:text-6xl">
              Live apps we shipped
            </h2>
            <p className="mt-4 max-w-xl text-[#5A6478]">
              Real products on Google Play and the App Store — Flutter builds with
              clear UX, solid delivery, and production polish.
            </p>
          </motion.div>
          <div className="flex gap-8">
            <div>
              <div className="font-display text-3xl font-bold text-[#2B59FF] sm:text-4xl">
                <Counter target={STATS.liveApps} suffix="" />
              </div>
              <div className="text-sm text-[#5A6478]">Live store apps</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[#2B59FF] sm:text-4xl">
                <Counter target={STATS.projects} suffix="+" />
              </div>
              <div className="text-sm text-[#5A6478]">Deliveries</div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="surface surface-lift flex flex-col overflow-hidden rounded-[1.75rem]"
            >
              <div
                className="relative flex items-center gap-4 px-5 py-5"
                style={{
                  background: `linear-gradient(145deg, ${project.color}22 0%, #0B132B08 100%)`,
                }}
              >
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5">
                  <Image
                    src={project.image}
                    alt={`${project.name} app icon`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-xs font-bold text-[#2B59FF]">
                    {project.id}
                  </span>
                  <h3 className="font-display truncate text-xl font-bold text-[#0B132B]">
                    {project.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#5A6478]">
                    {project.category}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                <p className="text-sm leading-relaxed text-[#5A6478]">
                  {project.description}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#2B59FF]">
                  {project.result}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: project.color }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <StoreLinks project={project} />
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="btn-ghost inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
          >
            View full portfolio <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
