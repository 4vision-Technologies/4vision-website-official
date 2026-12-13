"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "@/lib/data";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const wa = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    "Hi 4Vision — I’d like to discuss a project."
  )}`;

  return (
    <main className="bg-white">
      <section className="px-4 pb-10 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#2B59FF]">
            Contact
          </p>
          <h1 className="font-display mb-5 text-4xl font-bold text-[#0B132B] sm:text-5xl md:text-6xl">
            Let’s talk about your next build
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-[#5A6478]">
            Prefer WhatsApp for a quick intro, or send a short brief below. We
            clarify need, budget, timeline, and decision-maker before estimating.
          </p>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-5">
          <motion.div
            className="space-y-4 lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F4F7FC] px-5 py-4"
            >
              <FiPhone className="text-[#2B59FF]" size={20} />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-[#5A6478]">
                  Phone
                </div>
                <div className="font-semibold text-[#0B132B]">{BRAND.phone}</div>
              </div>
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F4F7FC] px-5 py-4"
            >
              <FiMail className="text-[#2B59FF]" size={20} />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-[#5A6478]">
                  Email
                </div>
                <div className="font-semibold text-[#0B132B]">{BRAND.email}</div>
              </div>
            </a>
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#F4F7FC] px-5 py-4 transition hover:border-[#2B59FF]"
            >
              <FiMapPin className="text-[#2B59FF]" size={20} />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-[#5A6478]">
                  Location
                </div>
                <div className="font-semibold text-[#0B132B]">{BRAND.address}</div>
              </div>
            </a>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold text-white transition hover:bg-[#1ebe57]"
            >
              <FaWhatsapp size={20} /> Chat on WhatsApp
            </a>
          </motion.div>

          <motion.form
            className="rounded-[2rem] border border-slate-200 bg-[#F4F7FC] p-6 sm:p-8 lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const name = fd.get("name");
              const company = fd.get("company");
              const email = fd.get("email");
              const budget = fd.get("budget");
              const message = fd.get("message");
              const subject = encodeURIComponent(`Project inquiry — ${name}`);
              const body = encodeURIComponent(
                `Name: ${name}\nCompany/Project: ${company}\nEmail: ${email}\nBudget: ${budget || "—"}\n\n${message}`
              );
              window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
              setSent(true);
            }}
          >
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
              <input
                required
                name="name"
                placeholder="Full Name"
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
              />
              <input
                required
                name="company"
                placeholder="Company / Project"
                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
              />
            </div>
            <input
              type="email"
              required
              name="email"
              placeholder="Email Address"
              className="mb-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
            />
            <input
              name="budget"
              placeholder="Budget range (optional)"
              className="mb-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
            />
            <textarea
              required
              name="message"
              rows={6}
              placeholder="What do you want to build?"
              className="mb-5 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#2B59FF]"
            />
            <button
              type="submit"
              className="btn-primary w-full rounded-full py-3.5 text-sm font-bold"
            >
              {sent ? "Message Sent (Demo)" : "Send Message"}
            </button>
            {sent && (
              <p className="mt-3 text-center text-sm text-[#5A6478]">
                Thanks — we&apos;ll reply at {BRAND.email} shortly.
              </p>
            )}
          </motion.form>
        </div>
      </section>
    </main>
  );
}
