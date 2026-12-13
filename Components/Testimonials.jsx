"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = TESTIMONIALS[index];

  return (
    <section className="bg-white px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <span className="mb-6 inline-block rounded-full border border-[#0B132B] px-6 py-2.5 text-sm font-semibold">
          Testimonials
        </span>
        <h2 className="font-display mb-4 text-4xl font-bold text-[#0B132B] sm:text-5xl">
          What Our Clients Say
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-[#5A6478]">
          Sample feedback illustrating the tone we aim for — swap in real quotes
          with permission.
        </p>

        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[#F4F7FC] px-6 py-12 sm:px-12">
          <FaQuoteLeft className="mx-auto mb-6 text-[#2B59FF]" size={28} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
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
                  i === index ? "w-8 bg-[#2B59FF]" : "w-2.5 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
