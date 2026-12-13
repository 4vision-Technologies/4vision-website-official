"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { BRAND, NAV_LINKS } from "@/lib/data";

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="relative overflow-hidden bg-[#0B132B] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-16">
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-[100px]"
        style={{ background: "radial-gradient(circle, #2B59FF, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-35 blur-[100px]"
        style={{ background: "radial-gradient(circle, #7B5CFF, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div className="flex flex-col gap-5">
            <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-3 py-2">
              <Image
                src="/logo-icon.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 object-contain"
              />
              <div className="flex flex-col justify-center leading-none">
                <div className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-[#0B132B]">
                  <span className="brand-text-gradient">4</span>
                  <span>VISION</span>
                </div>
                <div className="mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.34em] text-[#2B59FF]">
                  Technologies
                </div>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              {BRAND.tagline}
            </p>
            <div className="mt-1 flex flex-col gap-3 text-sm">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="flex items-center gap-3 text-white/85 hover:text-white"
              >
                <FiPhone className="shrink-0" />
                {BRAND.phone}
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 text-white/85 hover:text-white"
              >
                <FiMail className="shrink-0" />
                {BRAND.email}
              </a>
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/85 transition hover:text-white"
              >
                <FiMapPin className="mt-0.5 shrink-0" />
                {BRAND.address}
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/Contact"
                  className="text-sm text-white/75 transition hover:text-white"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-display text-lg font-semibold">
              Subscribe to Newsletter
            </h3>
            <p className="mb-4 text-sm text-white/65">
              Product notes, case studies, and launch updates — no spam.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmail("");
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail Address"
                className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#00C6FF]"
              />
              <button
                type="submit"
                className="btn-primary shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                Subscribe
              </button>
            </form>
            <div className="mt-5 flex gap-3">
              <a
                href={BRAND.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-white/10"
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href={BRAND.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 hover:bg-white/10"
              >
                <FiGithub size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:items-center">
          <p>© 2026 4Vision Technologies. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/Contact" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/Contact" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
