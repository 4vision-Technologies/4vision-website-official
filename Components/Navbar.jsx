"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { NAV_LINKS } from "@/lib/data";

/* The <html> class is the source of truth for the theme. */
function subscribeTheme(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const isDarkNow = () => document.documentElement.classList.contains("dark");

function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, isDarkNow, () => false);

  const toggle = () => {
    const next = !isDarkNow();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* Storage blocked: the theme still applies for this visit. */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      className="flex h-11 w-11 items-center justify-center rounded-control text-muted transition-colors hover:bg-surface hover:text-foreground"
    >
      <FiMoon className="dark:hidden" size={19} aria-hidden="true" />
      <FiSun className="hidden dark:block" size={19} aria-hidden="true" />
    </button>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef(null);
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* While the menu is open: lock scroll, block the page behind, allow Escape. */
  useEffect(() => {
    if (!open) return;

    const behind = document.querySelectorAll("#main-content, footer");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpenPath(null);
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    };
    const onResize = (e) => e.matches && close();

    document.body.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-background transition-colors duration-200 ${
        scrolled || open ? "border-border" : "border-transparent"
      }`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="mx-auto flex h-16 max-w-site items-center justify-between gap-4 px-4 sm:px-6 lg:h-[4.5rem] lg:px-8"
      >
        <Link
          href="/"
          onClick={() => setOpenPath(null)}
          className="flex items-center gap-2.5"
          aria-label="4Vision Technologies home"
        >
          <Image
            src="/logo-icon.webp"
            alt=""
            width={44}
            height={44}
            className="h-10 w-10 object-contain"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-[-0.03em] text-foreground">
              <span className="text-primary">4</span>VISION
            </span>
            <span className="mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-muted">
              Technologies
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.name} className="flex">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="relative flex items-center text-sm font-medium text-muted transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-brand hover:text-foreground hover:after:scale-x-100 aria-[current=page]:text-foreground aria-[current=page]:after:scale-x-100"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/Contact"
            className="btn-primary hidden rounded-control px-5 py-2.5 text-sm font-medium lg:block"
          >
            Contact Us
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpenPath(open ? null : pathname)}
            className="flex h-11 w-11 items-center justify-center rounded-control text-foreground hover:bg-surface lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <FiX size={22} aria-hidden="true" /> : <FiMenu size={22} aria-hidden="true" />}
          </button>
        </div>
      </motion.div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-border bg-background px-4 pb-8 sm:px-6 lg:hidden"
        >
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.name} className="border-b border-border">
                <Link
                  href={link.href}
                  onClick={() => setOpenPath(null)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="block py-5 font-display text-2xl font-semibold text-foreground aria-[current=page]:text-primary"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/Contact"
            onClick={() => setOpenPath(null)}
            className="btn-primary mt-auto block shrink-0 rounded-control px-5 py-3.5 text-center font-medium"
          >
            Contact Us
          </Link>
        </nav>
      )}
    </header>
  );
}