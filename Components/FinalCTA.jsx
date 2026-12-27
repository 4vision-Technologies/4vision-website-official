"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa6";

import { BRAND } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const button =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-control px-6 py-3.5 text-sm font-semibold transition-colors focus-visible:outline-on-primary";

const WHATSAPP_MESSAGE = "Hi 4Vision Technologies, I’d like to start a project.";

export default function FinalCTA() {
  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="final-cta-title" className="section-pad bg-background">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto max-w-site rounded-panel bg-primary p-7 text-on-primary sm:p-12 lg:p-16"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h2 id="final-cta-title" className="text-display lg:col-span-7">
              Have an idea?
              <span className="block">Let’s build it right.</span>
            </h2>

            <p className="max-w-prose-tight text-lead lg:col-span-5">
              From mobile apps and web applications to Shopify stores and SEO,
              we help turn your idea into a product and grow it online.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-6 border-t border-current/25 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="text-sm font-medium">
              Based in {BRAND.city}, working with clients worldwide
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/Contact"
                className={`${button} group bg-on-primary text-primary hover:bg-background hover:text-foreground`}
              >
                Start your project
                <FaArrowRight aria-hidden="true" size={12} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border border-current/40 hover:border-current`}
              >
                <FaWhatsapp aria-hidden="true" size={16} />
                Chat on WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}