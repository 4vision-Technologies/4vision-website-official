"use client";

import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

import { BRAND } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

const WHATSAPP_MESSAGE = "Hi 4Vision Technologies, I’d like to discuss a project.";

export default function ContactUs() {
  const channels = [
    {
      label: "WhatsApp",
      value: "Chat with our team",
      href: `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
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
    <p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold tracking-[0.12em] text-primary">
      <span
        aria-hidden="true"
        className="h-px w-5 bg-primary/70"
      />
      Contact Us
    </p>

    <h2
      id="contact-title"
      className="text-title text-foreground text-balance leading-[1.1] tracking-[-0.035em]"
    >
      Let’s discuss
      <span className="block text-primary">your next project.</span>
    </h2>

    <p className="mt-6 max-w-prose-tight text-sm leading-7 text-muted sm:text-base sm:leading-8">
      Planning a mobile app, web application or Shopify store, or need
      support with SEO and digital marketing? Share your project goals,
      requirements and timeline with our team.
    </p>

    <Link
      href="/Contact"
      className="btn-primary group mt-8 inline-flex items-center gap-3 rounded-control px-6 py-3.5 text-sm font-semibold"
    >
      Send your project brief
      <FaArrowRight
        aria-hidden="true"
        size={12}
        className="transition-transform duration-200 group-hover:translate-x-1"
      />
    </Link>
  </div>

  <ul className="border-t border-border lg:col-span-7">
    {channels.map(({ label, value, href, icon: Icon, external }) => (
      <li key={label} className="border-b border-border">
        <a
          href={href}
          {...(external && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          className="group flex items-center gap-5 px-2 py-6 transition-colors duration-200 hover:bg-surface sm:px-5"
        >
          <Icon
            aria-hidden="true"
            size={19}
            className="shrink-0 text-muted transition-colors duration-200 group-hover:text-primary"
          />

          <span className="min-w-0 flex-1">
            <span className="block text-xs font-medium tracking-wide text-muted">
              {label}
            </span>

            <span className="mt-1 block break-words text-sm font-semibold text-foreground transition-colors duration-200 group-hover:text-primary sm:text-base">
              {value}
            </span>

            {external && (
              <span className="sr-only">(opens in a new tab)</span>
            )}
          </span>

          <FaArrowRight
            aria-hidden="true"
            size={12}
            className="shrink-0 -rotate-45 text-muted transition-transform duration-200 group-hover:rotate-0 group-hover:text-primary"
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