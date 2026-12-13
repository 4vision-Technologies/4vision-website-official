"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { BRAND } from "@/lib/data";

export default function ContactUs() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="bg-[#F4F7FC] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="mb-6 inline-block rounded-full border border-[#0B132B] bg-white px-6 py-2.5 text-sm font-semibold">
            Contact
          </span>
          <h2 className="font-display mb-4 text-4xl font-bold text-[#0B132B] sm:text-5xl">
            Contact & Build Together
          </h2>
          <p className="mb-8 max-w-md text-[#5A6478]">
            Tell us what you are building. We will reply with clarifying questions
            and a clear next step — not a generic pitch deck dump.
          </p>

          <div className="space-y-4">
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[#0B132B] transition hover:border-[#2B59FF]"
            >
              <FiPhone className="text-[#2B59FF]" size={20} />
              {BRAND.phone}
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[#0B132B] transition hover:border-[#2B59FF]"
            >
              <FiMail className="text-[#2B59FF]" size={20} />
              {BRAND.email}
            </a>
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[#0B132B]">
              <FiMapPin className="text-[#2B59FF]" size={20} />
              {BRAND.address}
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-4 grid gap-4 sm:grid-cols-2">
            <input
              required
              name="firstName"
              placeholder="Full Name"
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
            />
            <input
              required
              name="lastName"
              placeholder="Last Name"
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
            />
          </div>
          <input
            type="email"
            required
            name="email"
            placeholder="Email Address"
            className="mb-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
          />
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Enter Message"
            className="mb-5 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
          />
          <button
            type="submit"
            className="btn-primary w-full rounded-full py-3.5 text-sm font-bold"
          >
            {sent ? "Message Sent (Demo)" : "Send Message"}
          </button>
          {sent && (
            <p className="mt-3 text-center text-sm text-[#5A6478]">
              Demo form only — wire this to your inbox when domain email is ready.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
