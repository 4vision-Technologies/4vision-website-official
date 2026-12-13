"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { NAV_LINKS } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-10 flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="4Vision Technologies"
            width={160}
            height={56}
            className="h-11 w-auto sm:h-12"
            priority
          />
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative text-sm font-semibold text-[#0B132B] transition-colors hover:text-[#2B59FF] lg:text-base"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-[#00C6FF] via-[#2B59FF] to-[#7B5CFF] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href="/Contact"
            className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold shadow-sm transition"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-[#0B132B] hover:bg-slate-100 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <HiOutlineX size={24} /> : <HiOutlineMenuAlt3 size={24} />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-400 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 px-4 py-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-4 py-3 font-semibold text-[#0B132B] hover:bg-slate-50 hover:text-[#2B59FF]"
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
    </nav>
  );
}
