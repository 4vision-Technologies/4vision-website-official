"use client";

import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import {
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiFirebase,
  SiPostgresql,
  SiDocker,
  SiDart,
  SiMongodb,
  SiGooglecloud,
  SiGit,
  SiFigma,
  SiTailwindcss,
  SiGraphql,
  SiRedis,
} from "react-icons/si";
import { TECH_ROW_1, TECH_ROW_2 } from "@/lib/data";

const ICONS = {
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiFirebase,
  SiPostgresql,
  SiDocker,
  SiDart,
  SiMongodb,
  SiGooglecloud,
  SiGit,
  SiFigma,
  SiTailwindcss,
  SiGraphql,
  SiRedis,
};

function TechCard({ tech }) {
  const Icon = ICONS[tech.icon];
  return (
    <div className="mx-2 flex-shrink-0 rounded-2xl border border-slate-200 bg-white px-5 py-3 transition hover:border-slate-400 hover:shadow-md md:mx-3 md:px-7 md:py-4">
      <div className="flex items-center gap-3">
        {Icon && <Icon size={28} color={tech.color} className="shrink-0" />}
        <span className="whitespace-nowrap text-base font-bold text-gray-800 md:text-lg">
          {tech.name}
        </span>
      </div>
    </div>
  );
}

export default function TechStack() {
  const [emblaRef1] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        playOnInit: true,
        speed: 0.8,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
        stopOnFocusIn: false,
      }),
    ]
  );

  const [emblaRef2] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        playOnInit: true,
        speed: 0.75,
        direction: "backward",
        stopOnInteraction: false,
        stopOnMouseEnter: false,
        stopOnFocusIn: false,
      }),
    ]
  );

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
          <motion.div
            className="w-full lg:w-[38%]"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-6 inline-block rounded-full border border-[#0B132B] px-5 py-2 text-sm font-semibold">
              Technology
            </span>
            <h2 className="font-display mb-4 text-4xl font-bold text-[#0B132B] sm:text-5xl">
              Our Technology Stack
            </h2>
            <p className="mb-8 text-[#5A6478]">
              Modern tools for scalable Flutter apps, web platforms, and backend
              systems — chosen for reliability, not hype.
            </p>
            <div className="flex gap-8">
              <div>
                <div className="font-display text-3xl font-bold text-[#2B59FF]">15+</div>
                <div className="text-sm text-[#5A6478]">Technologies</div>
              </div>
              <div>
                <div className="font-display text-3xl font-bold text-[#2B59FF]">5+</div>
                <div className="text-sm text-[#5A6478]">Years Experience*</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="w-full space-y-5 overflow-hidden lg:w-[62%]"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="overflow-hidden" ref={emblaRef1}>
              <div className="flex">
                {[...TECH_ROW_1, ...TECH_ROW_1].map((tech, i) => (
                  <TechCard key={`${tech.name}-${i}`} tech={tech} />
                ))}
              </div>
            </div>
            <div className="overflow-hidden" ref={emblaRef2}>
              <div className="flex">
                {[...TECH_ROW_2, ...TECH_ROW_2].map((tech, i) => (
                  <TechCard key={`${tech.name}-${i}`} tech={tech} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
