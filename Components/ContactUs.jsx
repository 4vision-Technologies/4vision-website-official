"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import { BRAND } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function ContactUs() {
  const channels = [
    {
      label: "WhatsApp",
      value: "Start a chat",
      href: `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent("Hi 4Vision, I’d like to discuss a project.")}`,
      icon: FaWhatsapp,
      external: true,
    },
    { label: "Email", value: BRAND.email, href: `mailto:${BRAND.email}`, icon: FiMail },
    { label: "Phone", value: BRAND.phone, href: `tel:${BRAND.phoneRaw}`, icon: FiPhone },
    { label: "Office", value: BRAND.address, href: BRAND.mapsUrl, icon: FiMapPin, external: true },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section id="contact" aria-labelledby="contact-title" className="section-pad bg-background">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto grid max-w-site gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <span className="pill mb-6">Contact us</span>
            <h2 id="contact-title" className="text-title text-foreground">
              Let’s talk about
              <span className="block text-primary">your next build.</span>
            </h2>
            <p className="mt-6 max-w-prose-tight leading-8 text-muted">
              We clarify need, budget, timeline, and decision-maker before estimating.
            </p>
            <Link
              href="/Contact"
              className="btn-primary group mt-8 inline-flex items-center gap-3 rounded-control px-6 py-3.5 text-sm font-semibold"
            >
              Send a project brief
              <FaArrowRight aria-hidden="true" size={12} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ul className="border-t border-border lg:col-span-7">
            {channels.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label} className="border-b border-border">
                <a
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center gap-5 px-2 py-6 transition-colors hover:bg-surface sm:px-5"
                >
                  <Icon aria-hidden="true" size={20} className="shrink-0 text-primary" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="mt-1 block break-words font-semibold text-foreground">{value}</span>
                  </span>
                  <FaArrowRight
                    aria-hidden="true"
                    size={12}
                    className="shrink-0 -rotate-45 text-muted transition-transform group-hover:rotate-0"
                  />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>
    </MotionConfig>
  );
}