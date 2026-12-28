"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";
import { BRAND, NAV_LINKS } from "@/lib/data";

const CURRENT_YEAR = 2026;

const FOOTER_LINKS = [...NAV_LINKS, { name: "Contact Us", href: "/contact" }];

const SOCIALS = [
  { name: "Instagram", href: BRAND.instagram, Icon: FiInstagram },
  { name: "LinkedIn", href: BRAND.linkedin, Icon: FiLinkedin },
  { name: "GitHub", href: BRAND.github, Icon: FiGithub },
];

const linkClass = "text-muted transition-colors hover:text-primary";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [year, setYear] = useState(2026);

  /* Computed after mount so prerendering never reads the clock during render. */
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const subscribe = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent("Newsletter subscription");
    const body = encodeURIComponent(`Please subscribe this address: ${email}`);

    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-site px-4 pb-24 pt-16 sm:px-6 md:pb-10 lg:px-8 lg:pt-24">
        <div className="grid gap-10 border-b border-border pb-14 lg:grid-cols-12 lg:items-end">
          <p className="max-w-2xl text-balance font-display text-title text-foreground lg:col-span-8">
            {BRAND.tagline}
          </p>

          <address className="space-y-2 not-italic lg:col-span-4">
            <a
              href={`mailto:${BRAND.email}`}
              className="block break-all text-lead font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary hover:decoration-primary"
            >
              {BRAND.email}
            </a>

            <a
              href={`tel:${BRAND.phoneRaw}`}
              className={`label-tech block !text-base ${linkClass}`}
            >
              {BRAND.phone}
            </a>

            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`block text-sm ${linkClass}`}
            >
              {BRAND.address}
            </a>
          </address>
        </div>

        <div className="grid gap-12 py-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="4Vision Technologies home"
            >
              <Image
                src="/logo-icon.webp"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />

              <span className="font-display text-xl font-bold tracking-[-0.03em] text-foreground">
                <span className="text-primary">4</span>VISION
              </span>
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="mb-4 text-sm font-semibold text-foreground">
              Quick Links
            </h2>

            <ul className="space-y-3 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={linkClass}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-6">
            <h2 className="mb-2 text-sm font-semibold text-foreground">
              Subscribe to Newsletter
            </h2>

            <p className="mb-4 text-sm text-muted">
              Product notes, case studies, and launch updates, no spam.
            </p>

            <form
              onSubmit={subscribe}
              className="flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>

              <input
                id="newsletter-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail Address"
                className="min-w-0 flex-1 rounded-control border border-border-strong bg-background px-4 py-2.5 text-base text-foreground placeholder:text-muted sm:text-sm"
              />

              <button
                type="submit"
                className="btn-primary shrink-0 rounded-control px-5 py-2.5 text-sm font-medium"
              >
                Subscribe
              </button>
            </form>

            <p className="mt-2 text-xs text-muted">
              Opens your email app to send the request.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-border pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>

            © {year} 4Vision Technologies. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:mr-20">
            <Link href="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>

            <Link href="/terms" className={linkClass}>
              Terms & Conditions
            </Link>

            <div className="flex gap-1">
              {SOCIALS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`flex h-11 w-11 items-center justify-center rounded-control hover:bg-background ${linkClass}`}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}