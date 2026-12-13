"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { NAV_LINKS } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <motion.nav
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-[rgba(11,19,43,0.08)] bg-white/90 shadow-[0_12px_40px_rgba(11,19,43,0.08)] backdrop-blur-xl"
            : "border-[rgba(11,19,43,0.06)] bg-white/80 backdrop-blur-md"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6">
          <Link
            href="/"
            className="group relative z-10 flex items-center gap-3"
            aria-label="4Vision Technologies"
          >
            <Image
              src="/logo-icon.png"
              alt=""
              width={48}
              height={48}
              className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
              priority
            />
            <div className="flex flex-col justify-center leading-none">
              <span className="font-display text-[1.35rem] font-bold tracking-[-0.03em] text-[#0B132B] sm:text-[1.55rem]">
                <span className="brand-text-gradient">4</span>
                <span>VISION</span>
              </span>
              <span className="mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-[#2B59FF] sm:text-[0.68rem] sm:tracking-[0.38em]">
                Technologies
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-[rgba(11,19,43,0.06)] bg-[#F7F8FC] p-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-[#0B132B]/80 transition hover:bg-white hover:text-[#2B59FF] hover:shadow-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Link
              href="/Contact"
              className="btn-primary rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              Contact Us
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-xl p-2 text-[#0B132B] hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <HiOutlineX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
          </button>
        </div>

        <div
          className={`overflow-hidden transition-all duration-400 md:hidden ${
            open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-1 border-t border-slate-100 px-4 py-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-[#0B132B] hover:bg-[#F7F8FC] hover:text-[#2B59FF]"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/Contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 block rounded-full px-4 py-3 text-center font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </motion.nav>
    </div>
  );
}
