"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";
import { TESTIMONIALS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = TESTIMONIALS[index];

  return (
    <section className="ambient section-pad bg-white">
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="pill mb-6">Testimonials</span>
          <h2 className="font-display mb-4 text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-[#5A6478]">
            Trusted by founders and operators who care about clarity, craft, and
            on-time delivery.
          </p>
        </motion.div>

        <div className="surface relative overflow-hidden rounded-[2rem] px-6 py-12 sm:px-12">
          <FaQuoteLeft className="mx-auto mb-6 text-[#2B59FF]" size={26} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-[#0B132B] sm:text-xl">
                “{item.quote}”
              </p>
              <h4 className="font-display text-lg font-bold text-[#0B132B]">
                {item.name}
              </h4>
              <p className="text-sm text-[#5A6478]">{item.title}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? "w-8 bg-[#2B59FF]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
