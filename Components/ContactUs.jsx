"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { BRAND } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function ContactUs() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="ambient section-pad bg-[#F7F8FC]">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="pill mb-6">Contact</span>
          <h2 className="font-display mb-4 text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
            Contact & Build Together
          </h2>
          <p className="mb-8 max-w-md text-[#5A6478]">
            Share what you want to build. We reply with smart questions and a clear
            next step — not a generic sales dump.
          </p>

          <div className="space-y-3">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="surface surface-lift flex items-center gap-3 rounded-2xl px-5 py-4 text-[#0B132B]"
            >
              <FiPhone className="text-[#2B59FF]" size={20} />
              {BRAND.phone}
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="surface surface-lift flex items-center gap-3 rounded-2xl px-5 py-4 text-[#0B132B]"
            >
              <FiMail className="text-[#2B59FF]" size={20} />
              {BRAND.email}
            </a>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="surface surface-lift flex items-center gap-3 rounded-2xl px-5 py-4 text-[#0B132B]"
            >
              <FiMapPin className="text-[#2B59FF]" size={20} />
              {BRAND.address}
            </a>
          </div>
        </motion.div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const firstName = fd.get("firstName");
            const lastName = fd.get("lastName");
            const email = fd.get("email");
            const message = fd.get("message");
            const subject = encodeURIComponent(
              `Project inquiry from ${firstName} ${lastName}`
            );
            const body = encodeURIComponent(
              `Name: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`
            );
            window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
            setSent(true);
          }}
          className="surface rounded-[2rem] p-6 sm:p-8"
        >
          <div className="mb-4 grid gap-4 sm:grid-cols-2">
            <input
              required
              name="firstName"
              maxLength={80}
              placeholder="Full Name"
              className="rounded-xl border border-[rgba(11,19,43,0.08)] bg-[#F7F8FC] px-4 py-3 text-sm outline-none transition focus:border-[#2B59FF] focus:bg-white"
            />
            <input
              required
              name="lastName"
              maxLength={80}
              placeholder="Last Name"
              className="rounded-xl border border-[rgba(11,19,43,0.08)] bg-[#F7F8FC] px-4 py-3 text-sm outline-none transition focus:border-[#2B59FF] focus:bg-white"
            />
          </div>
          <input
            type="email"
            required
            name="email"
            maxLength={120}
            placeholder="Email Address"
            className="mb-4 w-full rounded-xl border border-[rgba(11,19,43,0.08)] bg-[#F7F8FC] px-4 py-3 text-sm outline-none transition focus:border-[#2B59FF] focus:bg-white"
          />
          <textarea
            required
            name="message"
            maxLength={2000}
            rows={5}
            placeholder="Tell us about your project"
            className="mb-5 w-full resize-none rounded-xl border border-[rgba(11,19,43,0.08)] bg-[#F7F8FC] px-4 py-3 text-sm outline-none transition focus:border-[#2B59FF] focus:bg-white"
          />
          <button
            type="submit"
            className="btn-primary w-full rounded-full py-3.5 text-sm font-bold"
          >
            {sent ? "Opening Mail…" : "Send Message"}
          </button>
          {sent && (
            <p className="mt-3 text-center text-sm text-[#5A6478]">
              Thanks — we&apos;ll get back to you at {BRAND.email}.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
