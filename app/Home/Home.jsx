"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiGlobe, FiSmartphone, FiTrendingUp } from "react-icons/fi";

import AboutUs from "@/Components/AboutUs";
import FeatureTouch from "@/Components/FeatureTouch";
import Services from "@/Components/Services";
import Projects from "@/Components/Projects";
import TechStack from "@/Components/TechStack";
import TeamMembers from "@/Components/TeamMembers";
import Testimonials from "@/Components/Testimonials";
import ContactUs from "@/Components/ContactUs";
import FinalCTA from "@/Components/FinalCTA";

import { SERVICES_MARQUEE } from "@/lib/data";
import { useIsDark } from "@/lib/useIsDark";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

/* =========================================
   ORIGINAL VANTA NETWORK ANIMATION
   Same settings. Only the background follows the theme.
========================================= */

function VantaNet() {
  const containerRef = useRef(null);
  const effectRef = useRef(null);
  const dark = useIsDark();

  useEffect(() => {
    let destroyed = false;

    const load = async () => {
      const THREE = await import("three");
      const { default: NET } = await import("vanta/dist/vanta.net.min");

      if (destroyed || !containerRef.current) return;

      effectRef.current = NET({
        el: containerRef.current,
        // Newer three.js has no VertexColors constant, which leaves the lines white.
        THREE: { ...THREE, VertexColors: true },
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: 0x2b59ff,
        backgroundColor: dark ? 0x090e1a : 0xfaf9f6,
        points: 12,
        maxDistance: 24,
        spacing: 16,
        showDots: true,
      });
    };

    load();

    return () => {
      destroyed = true;
      effectRef.current?.destroy();
      effectRef.current = null;
    };
  }, [dark]);

  return (
    <div ref={containerRef} className="absolute inset-0 h-full w-full opacity-40 sm:opacity-60 lg:[mask-image:linear-gradient(90deg,rgb(0_0_0/0.25)_20%,#000_70%)] dark:opacity-35 dark:sm:opacity-70 dark:[mask-image:none]" aria-hidden />
  );
}

/* =========================================
   ORIGINAL FALLING LINES ANIMATION
========================================= */

function FallingLines() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onMouseLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    canvas.parentElement?.addEventListener("mousemove", onMouseMove);
    canvas.parentElement?.addEventListener("mouseleave", onMouseLeave);

    const COUNT = window.innerWidth < 768 ? 14 : 28;

    const lines = Array.from({ length: COUNT }, () => {
      const h = 25 + Math.random() * 55;

      return {
        x: Math.random() * (canvas.width || window.innerWidth),
        y: -Math.random() * (canvas.height || window.innerHeight),
        h,
        w: 0.8 + Math.random() * 1,
        speed: 1.8 + Math.random() * 2.8,
        opacity: 0.04 + Math.random() * 0.09,
      };
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      lines.forEach((l) => {
        l.y += l.speed;

        if (l.y > canvas.height) {
          l.y = -l.h;
          l.x = Math.random() * canvas.width;
        }

        const dx = l.x - mx;
        const dy = l.y + l.h / 2 - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = dist < 140;

        const alpha = near
          ? Math.min(l.opacity + (1 - dist / 140) * 0.22, 0.4)
          : l.opacity;

        const width = near ? l.w * 1.8 : l.w;

        const grad = ctx.createLinearGradient(l.x, l.y, l.x, l.y + l.h);

        grad.addColorStop(0, "rgba(43,89,255,0)");
        grad.addColorStop(0.3, `rgba(43,89,255,${alpha})`);
        grad.addColorStop(0.7, `rgba(0,198,255,${alpha})`);
        grad.addColorStop(1, "rgba(123,92,255,0)");

        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x, l.y + l.h);
        ctx.strokeStyle = grad;
        ctx.lineWidth = width;
        ctx.lineCap = "round";
        ctx.stroke();
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.parentElement?.removeEventListener("mousemove", onMouseMove);
      canvas.parentElement?.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}

/* =========================================
   TYPEWRITER (original)
========================================= */

const WORDS = ["Mobile Apps", "Web Apps", "Shopify Stores", "AI Solutions", "Digital Products"];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (reducedMotion) {
      setText(WORDS[0]);
      return;
    }

    const word = WORDS[index];
    let timer;

    if (!deleting && text.length < word.length) {
      timer = setTimeout(() => {
        setText(word.slice(0, text.length + 1));
      }, 72);
    } else if (!deleting && text.length === word.length) {
      timer = setTimeout(() => {
        setDeleting(true);
      }, 2200);
    } else if (deleting && text.length > 0) {
      timer = setTimeout(() => {
        setText(word.slice(0, text.length - 1));
      }, 38);
    } else {
      setDeleting(false);
      setIndex((i) => (i + 1) % WORDS.length);
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, reducedMotion, mounted]);

  return (
    <span className="brand-text-gradient">
      {text}
      <motion.span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.85em] w-[4px] rounded-sm align-middle"
        style={{
          background: "linear-gradient(180deg,#00C6FF,#2B59FF)",
        }}
        animate={{
          opacity: mounted && !reducedMotion ? [1, 0] : 1,
        }}
        transition={{
          duration: 0.55,
          repeat: mounted && !reducedMotion ? Infinity : 0,
          repeatType: "reverse",
        }}
      />
    </span>
  );
}

/* =========================================
   SERVICES MARQUEE
========================================= */

function MarqueeStrip() {
  return (
    <motion.section
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="marquee-strip relative w-full select-none overflow-hidden border-y border-foreground bg-foreground py-5 dark:border-border dark:bg-surface sm:py-6"
      aria-label="Our services"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-foreground to-transparent dark:from-surface sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-foreground to-transparent dark:from-surface sm:w-28" />

      <div className="animate-marquee flex w-max">
        {[0, 1].map((group) => (
          <ul key={group} className="flex shrink-0 items-center" aria-hidden={group === 1 || undefined}>
            {SERVICES_MARQUEE.map((service) => (
              <li key={service} className="flex items-center">
                <span className="whitespace-nowrap px-7 font-display text-base font-semibold tracking-[-0.01em] text-background dark:text-muted sm:px-9 sm:text-xl">
                  {service}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#38bdf8] dark:bg-border-strong" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </motion.section>
  );
}

/* =========================================
   HOME
========================================= */

const EXPERTISE = [
  { name: "Web App Development", Icon: FiGlobe },
  { name: "Mobile App Development", Icon: FiSmartphone },
  { name: "AI, SEO & Marketing", Icon: FiTrendingUp },
];

/* Same values as your motion variants file. Reduced motion is handled by MotionConfig. */
const easeOut = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut } },
};
const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: easeOut } },
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: easeOut } },
};
const stagger = (delayChildren) => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren } },
});
const viewportOnce = { once: true, amount: 0.25 };

/* The loader covers the first visit, so the entrance waits until it lifts. */
let firstVisit = true;

const lift = {
  whileHover: { y: -3, scale: 1.02 },
  whileTap: { scale: 0.97 },
};

export default function Home() {
  const [delay] = useState(() => (firstVisit ? 1.15 : 0.05));

  useEffect(() => {
    firstVisit = false;
  }, []);

  return (
    <>
      {SITE_URL && <link rel="canonical" href={SITE_URL} />}

      <section
        id="home"
        className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-background lg:min-h-[calc(100svh-4.5rem)]"
      >
        <VantaNet />
        <FallingLines />
        {/* Soft fade behind the text only */}
        <div className="pointer-events-none absolute inset-0 bg-background/25 lg:bg-transparent lg:bg-linear-to-r lg:from-background/80 lg:via-background/55 lg:via-40% lg:to-transparent lg:to-65%" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-background" />

        <motion.div
          variants={stagger(delay)}
          initial="hidden"
          animate="show"
          className="relative z-10 mx-auto flex w-full max-w-site flex-1 flex-col justify-center px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        >
          <motion.p variants={fadeUp} className="label-tech mb-6 flex items-center gap-3">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inset-0 animate-ping rounded-full bg-growth opacity-50" />
              <span className="relative h-2 w-2 rounded-full bg-growth" />
            </span>
            4Vision Technologies
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display text-[clamp(2.125rem,1rem+5.4vw,5.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-foreground"
          >
            <span className="block">We Build </span>
            <span className="block min-h-[1.08em] whitespace-nowrap">
              <span aria-hidden="true">
                <Typewriter />
              </span>
              <span className="sr-only">Mobile Apps, Web Apps and Shopify Stores </span>
            </span>
            <span className="block max-w-[15ch]">That Move Business Forward.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-8 max-w-prose-tight text-lead text-muted">
            We design and develop mobile apps, web applications and Shopify
            stores, and help your business grow with AI, SEO and digital
            marketing.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <motion.div {...lift} className="flex">
              <Link
                href="/Contact"
                className="btn-primary group inline-flex w-full min-h-13 items-center justify-center gap-3 rounded-control px-7 font-medium"
              >
                Start Your Project
                <FiArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </motion.div>
            <motion.div {...lift} className="flex">
              <Link
                href="/portfolio"
                className="btn-ghost inline-flex w-full min-h-13 items-center justify-center rounded-control bg-background px-7 font-medium"
              >
                View Our Portfolio
              </Link>
            </motion.div>
          </motion.div>

          <motion.p variants={fadeUp} className="label-tech mt-12 hidden items-center gap-3 md:flex">
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-7 w-px bg-primary"
            />
            Explore What We Do
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger(delay + 0.5)}
          initial="hidden"
          animate="show"
          className="relative z-10 border-t border-border bg-background"
        >
          <ul className="mx-auto grid max-w-site divide-y divide-border px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
            {EXPERTISE.map(({ name, Icon }) => (
              <motion.li
                key={name}
                variants={scaleIn}
                className="group flex items-center gap-4 py-5 sm:justify-center sm:px-4 sm:py-7"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-border bg-surface text-primary transition-colors dark:bg-transparent group-hover:border-primary">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="font-display text-base font-semibold text-foreground">{name}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </section>

      <MarqueeStrip />

      <AboutUs />
      <FeatureTouch />
      <Services />
      <Projects />
      <TechStack />
      <TeamMembers />
      <Testimonials />
      <ContactUs />
      <FinalCTA />
    </>
  );
}