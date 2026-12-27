"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { HOME_SERVICES } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const PER_ROW = 4;
const ROWS = Array.from(
  { length: Math.ceil(HOME_SERVICES.length / PER_ROW) },
  (_, row) => HOME_SERVICES.slice(row * PER_ROW, (row + 1) * PER_ROW)
);

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="services"
        aria-labelledby="services-title"
        className="section-pad overflow-hidden bg-background"
      >
        <div className="mx-auto grid w-full max-w-[95rem] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-8 xl:gap-10">
          {/* Left: Section introduction */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-4 lg:pt-3"
          >
            <span className="pill mb-6 inline-flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-growth" />
              Our services
            </span>

            <h2
              id="services-title"
              className="max-w-lg text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem]"
            >
              Digital services that
              <span className="block text-primary">move business forward.</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-8 text-muted sm:text-lg">
              Mobile and web app development, UI/UX design, AI, Shopify, SEO and
              digital marketing, from first idea to online growth.
            </p>

            <div className="mt-9 border-t border-border pt-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                What we bring together
              </p>

              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-sm font-medium text-foreground">
                <span>Strategy</span>
                <span className="text-primary">/</span>
                <span>Design</span>
                <span className="text-primary">/</span>
                <span>Engineering</span>
                <span className="text-primary">/</span>
                <span>Growth</span>
              </div>
            </div>

            <p className="mt-8 max-w-xs text-sm leading-6 text-muted">
              Explore our services and find the right expertise for your next
              project.
            </p>
          </motion.div>

          {/* Right: Interactive services */}
          <div className="min-w-0 lg:col-span-8">
            <div
              role="group"
              className="flex flex-col gap-3"
              aria-label="Explore our services"
            >
              {ROWS.map((row, rowIndex) => (
                <div
                  key={row[0].id}
                  className="flex flex-col gap-3 md:h-[430px] md:flex-row"
                >
                  {row.map((service, i) => {
                    const index = rowIndex * PER_ROW + i;
                    const isActive = active === index;

                    return (
                      <motion.article
                        key={service.id}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.5,
                          delay: i * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onPointerEnter={(event) => {
                          if (
                            event.pointerType === "mouse" &&
                            window.matchMedia("(min-width: 768px)").matches
                          ) {
                            setActive(index);
                          }
                        }}
                        style={{ flexGrow: isActive ? 3 : 0.85 }}
                        className={`group relative min-h-[88px] min-w-0 overflow-hidden border transition-[background-color,border-color,flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:min-h-0 md:basis-0 motion-reduce:transition-none ${
                          isActive
                            ? "border-primary bg-primary text-on-primary"
                            : "border-border bg-surface text-foreground hover:border-primary/50"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isActive}
                          aria-controls={`service-panel-${service.id}`}
                          aria-label={`${service.title}${
                            service.isNew ? ", new service" : ""
                          }. ${isActive ? "Currently selected" : "View service details"}`}
                          onClick={() => setActive(index)}
                          onFocus={() => setActive(index)}
                          className="flex h-full w-full cursor-pointer flex-col p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:p-6"
                        >
                          {/* Service number and indicator */}
                          <div className="flex items-center justify-between">
                            <span
                              className={`font-mono text-3xl font-medium tabular-nums tracking-tight sm:text-4xl ${
                                isActive ? "text-on-primary" : "text-muted/70"
                              }`}
                            >
                              {service.id}
                            </span>

                            <span
                              className={`flex h-9 w-9 items-center justify-center border transition-all duration-300 ${
                                isActive
                                  ? "rotate-0 border-white/30 bg-white/10 text-on-primary"
                                  : "-rotate-45 border-border text-muted group-hover:border-primary group-hover:text-primary"
                              }`}
                            >
                              <FaArrowRight size={12} aria-hidden="true" />
                            </span>
                          </div>

                          {service.isNew && (
                            <span
                              className={`mt-3 self-start border border-current px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.13em] ${
                                isActive ? "text-on-primary" : "text-growth"
                              }`}
                            >
                              New
                            </span>
                          )}

                          {/* Service title */}
                          <div
                            className={`mt-5 transition-all duration-500 md:mt-auto ${
                              isActive
                                ? "md:mb-1"
                                : "md:origin-bottom-left md:-rotate-90 md:translate-x-2 md:translate-y-0"
                            }`}
                          >
                            <h3
                              className={`font-bold leading-tight tracking-tight ${
                                isActive
                                  ? "text-xl sm:text-2xl"
                                  : "text-lg md:whitespace-nowrap md:text-base"
                              }`}
                            >
                              {service.title}
                            </h3>
                          </div>

                          {/* Expanded description */}
                          <div
                            id={`service-panel-${service.id}`}
                            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                              isActive
                                ? "visible grid-rows-[1fr] opacity-100"
                                : "invisible grid-rows-[0fr] opacity-0"
                            }`}
                            aria-hidden={!isActive}
                          >
                            <div className="min-h-0 overflow-hidden">
                              <p
                                className={`max-w-md pt-4 text-sm leading-7 ${
                                  isActive ? "text-on-primary/85" : "text-muted"
                                }`}
                              >
                                {service.description}
                              </p>

                              <div className="mt-6 flex items-center gap-2 border-t border-white/20 pt-4">
                                <span className="h-1 w-1 rounded-full bg-current" />
                                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-on-primary/75">
                                  Our expertise
                                </span>
                              </div>
                            </div>
                          </div>
                        </button>
                      </motion.article>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Service navigation indicator */}
            <div
              role="group"
              className="mt-5 flex flex-wrap items-center justify-between gap-4"
              aria-label="Selected service"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                Explore capabilities
              </p>

              <div className="flex items-center gap-2">
                {HOME_SERVICES.map((service, index) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Select ${service.title}`}
                    aria-pressed={active === index}
                    className={`h-1.5 cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      active === index
                        ? "w-8 bg-primary"
                        : "w-3 bg-border-strong hover:bg-primary/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}