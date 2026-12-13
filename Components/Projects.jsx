"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { PROJECTS } from "@/lib/data";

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
          const step = Math.ceil(target / 60);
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

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="projects" className="bg-[#F4F7FC] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-6 inline-block rounded-full border border-[#0B132B] bg-white px-6 py-2.5 text-sm font-semibold">
              Portfolio
            </span>
            <h2 className="font-display text-4xl font-bold text-[#0B132B] sm:text-5xl md:text-6xl">
              Projects We Completed
            </h2>
            <p className="mt-4 max-w-xl text-[#5A6478]">
              Sample case studies showing the kinds of products we build across
              mobile, web, and SaaS. Replace with client-approved work when ready.
            </p>
          </div>
          <div className="flex gap-8">
            <div>
              <div className="font-display text-3xl font-bold text-[#2B59FF] sm:text-4xl">
                <Counter target={50} suffix="+" />
              </div>
              <div className="text-sm text-[#5A6478]">Deliveries*</div>
            </div>
            <div>
              <div className="font-display text-3xl font-bold text-[#2B59FF] sm:text-4xl">
                <Counter target={12} suffix="+" />
              </div>
              <div className="text-sm text-[#5A6478]">Industries*</div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              className={`relative border-b border-slate-100 last:border-b-0 transition-colors ${
                hovered === project.id ? "bg-[#F4F7FC]" : ""
              }`}
            >
              <Link
                href="/portfolio"
                className="flex flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-8 sm:py-8"
              >
                <span className="font-display text-3xl font-bold text-[#2B59FF]">
                  {project.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-xl font-bold text-[#0B132B] sm:text-2xl">
                      {project.name}
                    </h3>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#5A6478] ring-1 ring-slate-200">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-sm text-[#5A6478] sm:text-base">{project.description}</p>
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
                </div>
                <FaArrowRight
                  className={`shrink-0 text-[#2B59FF] transition ${
                    hovered === project.id ? "translate-x-1" : ""
                  }`}
                />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B132B] bg-white px-7 py-3 text-sm font-bold text-[#0B132B] transition hover:border-[#2B59FF] hover:text-[#2B59FF]"
          >
            View All Projects <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
