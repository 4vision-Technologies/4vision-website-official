"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { HOME_SERVICES } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="section-pad bg-background">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <span className="pill mb-6">Our Services</span>
            <h2 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl">
              Services We Can
              <br />
              Help You With
            </h2>
          </motion.div>

          <div className="flex flex-col gap-3 md:h-[380px] md:flex-row">
            {HOME_SERVICES.map((service, index) => {
              const isActive = active === index;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  // Opens on mouse hover; click and keyboard use the button
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(index)}
                  className={`relative min-w-0 overflow-hidden rounded-xl text-white md:basis-0 md:[transition:flex-grow_600ms_cubic-bezier(0.22,1,0.36,1),background-color_300ms] motion-reduce:md:transition-none ${
                    isActive
                      ? "bg-[#1d4ed8] md:grow-[3]"
                      : "bg-[#0f172a] md:grow-[0.5] dark:bg-surface"
                  }`}
                >
                  <div className="flex h-full flex-col p-6 md:p-7">
                    <span
                      aria-hidden
                      className="font-mono text-4xl font-medium text-white/90 md:text-5xl"
                    >
                      {service.id}
                    </span>

                    <h3
                      className={`mt-4 text-xl font-bold md:mt-auto ${
                        isActive ? "md:text-2xl" : "md:self-center md:text-lg"
                      }`}
                    >
                      {/* The after element makes the whole panel clickable */}
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={`service-${service.id}`}
                        onClick={() => setActive(index)}
                        onFocus={() => setActive(index)}
                        className="cursor-pointer text-left after:absolute after:inset-0"
                      >
                        {/* Rotate the text only, so the click area stays full size */}
                        <span
                          className={
                            isActive ? "" : "md:inline-block md:rotate-180 md:[writing-mode:vertical-rl]"
                          }
                        >
                          {service.title}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`service-${service.id}`}
                      className={`grid transition-all duration-500 ${
                        isActive
                          ? "visible grid-rows-[1fr] opacity-100"
                          : "invisible grid-rows-[0fr] opacity-0 md:hidden"
                      }`}
                    >
                      <div className="overflow-hidden">
                        {/* Fixed width stops text re-wrapping while the panel grows */}
                        <p className="pt-3 leading-relaxed text-white/85 md:w-[17rem] lg:w-[26rem]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}