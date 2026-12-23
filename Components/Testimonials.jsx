
"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";

import {
  FaQuoteLeft,
  FaArrowLeft,
  FaArrowRight,
} from "react-icons/fa";

import { TESTIMONIALS } from "@/lib/data";

/* ---------------------------------------------
   Main testimonials section
--------------------------------------------- */

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  if (!TESTIMONIALS?.length) return null;

  const item = TESTIMONIALS[index];

  const total = TESTIMONIALS.length;

  const previous = () => {
    setIndex((current) => (current - 1 + total) % total);
  };

  const next = () => {
    setIndex((current) => (current + 1) % total);
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="ambient section-pad relative overflow-hidden bg-background"
      >
        {/* Background atmosphere */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#2B59FF]/[0.045] blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl">

          {/* Section introduction */}

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">

            {/* Left content */}

            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="pill mb-6 inline-flex">
                Client perspectives
              </span>

              <h2
                id="testimonials-heading"
                className="font-display max-w-xl text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                Built on trust.
                <br />

                <span className="text-[#2B59FF]">
                  Proven through work.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-muted sm:text-base sm:leading-8">
                Strong partnerships are built through clear
                communication, thoughtful execution, and
                dependable delivery. Here&apos;s what our
                clients have to say about working with us.
              </p>

              {/* Testimonial navigation */}

              <div className="mt-9 flex items-center gap-5">

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={previous}
                    aria-label="Previous testimonial"
                    disabled={total <= 1}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-200 hover:border-[#2B59FF] hover:bg-[#2B59FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B59FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FaArrowLeft
                      size={13}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    disabled={total <= 1}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B132B] text-white transition-all duration-200 hover:bg-[#2B59FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B59FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FaArrowRight
                      size={13}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div
                  className="flex items-baseline gap-1 font-mono text-sm"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <span className="font-bold text-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-muted">/</span>

                  <span className="text-muted">
                    {String(total).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right testimonial panel */}

            <motion.div
              className="relative lg:col-span-7"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="relative overflow-hidden rounded-2xl border border-border bg-background p-7 shadow-[0_15px_55px_rgba(11,19,43,0.045)] sm:p-10 lg:p-12">

                {/* Decorative quote icon */}

                <div className="mb-9 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2B59FF]/[0.08] text-[#2B59FF]">
                    <FaQuoteLeft
                      size={19}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-muted">
                    CLIENT FEEDBACK
                  </span>
                </div>

                {/* Animated testimonial */}

                <div
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={index}
                      initial={{
                        opacity: 0,
                        y: reducedMotion ? 0 : 14,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: reducedMotion ? 0 : -10,
                      }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <blockquote>
                        <p className="font-display text-xl font-semibold leading-[1.65] tracking-tight text-foreground sm:text-2xl lg:text-[1.7rem] lg:leading-[1.55]">
                          &ldquo;{item.quote}&rdquo;
                        </p>

                        <footer className="mt-10 border-t border-border pt-7">
                          <div className="flex items-center justify-between gap-4">

                            <div className="min-w-0">
                              <h3 className="truncate text-base font-bold text-foreground sm:text-lg">
                                {item.name}
                              </h3>

                              <p className="mt-1 text-sm leading-relaxed text-muted">
                                {item.title}
                              </p>
                            </div>

                            <div
                              aria-hidden="true"
                              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-[#2B59FF] sm:flex"
                            >
                              <FaArrowRight
                                size={13}
                                className="-rotate-45"
                              />
                            </div>
                          </div>
                        </footer>
                      </blockquote>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Testimonial progress indicators */}

                {total > 1 && (
                  <div className="mt-9 flex items-center gap-2 border-t border-border pt-6">
                    {TESTIMONIALS.map((testimonial, i) => (
                      <button
                        key={`${testimonial.name}-${i}`}
                        type="button"
                        aria-label={`Show testimonial ${i + 1}`}
                        aria-current={i === index ? "true" : undefined}
                        onClick={() => setIndex(i)}
                        className="group flex h-5 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B59FF] focus-visible:ring-offset-2"
                      >
                        <span
                          className={`block h-[3px] rounded-full transition-all duration-300 ${
                            i === index
                              ? "w-9 bg-[#2B59FF]"
                              : "w-4 bg-border group-hover:bg-muted"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Bottom decorative accent */}

                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-[#2B59FF] to-transparent"
                />
              </div>
            </motion.div>
          </div>

          {/* Bottom trust statement */}

          <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-medium leading-relaxed text-muted">
              Every successful project begins with a strong partnership.
            </p>

            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
              Relationships built to last
            </span>
          </div>

        </div>
      </section>
    </MotionConfig>
  );
}
