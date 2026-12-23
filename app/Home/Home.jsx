
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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

/* =========================================
   ORIGINAL VANTA NETWORK ANIMATION
   Preserved without changing its settings.
========================================= */

function VantaNet() {
  const containerRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let destroyed = false;

    const load = async () => {
      const THREE = await import("three");
      const { default: NET } = await import(
        "vanta/dist/vanta.net.min"
      );

      if (destroyed || !containerRef.current) return;

      effectRef.current = NET({
        el: containerRef.current,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: 0x2b59ff,
        backgroundColor: 0xffffff,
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
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}

/* =========================================
   ORIGINAL FALLING LINES ANIMATION
   Preserved without changing its behavior.
========================================= */

function FallingLines() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const mouseRef = useRef({
    x: -9999,
    y: -9999,
  });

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

      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const onMouseLeave = () => {
      mouseRef.current = {
        x: -9999,
        y: -9999,
      };
    };

    canvas.parentElement?.addEventListener(
      "mousemove",
      onMouseMove
    );

    canvas.parentElement?.addEventListener(
      "mouseleave",
      onMouseLeave
    );

    const COUNT = window.innerWidth < 768 ? 14 : 28;

    const lines = Array.from(
      { length: COUNT },
      () => {
        const h = 25 + Math.random() * 55;

        return {
          x: Math.random() * (
            canvas.width || window.innerWidth
          ),
          y: -Math.random() * (
            canvas.height || window.innerHeight
          ),
          h,
          w: 0.8 + Math.random() * 1,
          speed: 1.8 + Math.random() * 2.8,
          opacity: 0.04 + Math.random() * 0.09,
        };
      }
    );

    const draw = () => {
      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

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
          ? Math.min(
              l.opacity + (1 - dist / 140) * 0.22,
              0.4
            )
          : l.opacity;

        const width = near ? l.w * 1.8 : l.w;

        const grad = ctx.createLinearGradient(
          l.x,
          l.y,
          l.x,
          l.y + l.h
        );

        grad.addColorStop(
          0,
          "rgba(43,89,255,0)"
        );

        grad.addColorStop(
          0.3,
          `rgba(43,89,255,${alpha})`
        );

        grad.addColorStop(
          0.7,
          `rgba(0,198,255,${alpha})`
        );

        grad.addColorStop(
          1,
          "rgba(123,92,255,0)"
        );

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

      canvas.parentElement?.removeEventListener(
        "mousemove",
        onMouseMove
      );

      canvas.parentElement?.removeEventListener(
        "mouseleave",
        onMouseLeave
      );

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
   TYPEWRITER
========================================= */

const WORDS = [
  "Digital Products",
  "Flutter Apps",
  "Web Platforms",
  "Reliable APIs",
];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const reducedMotion = useReducedMotion();

  useEffect(() => {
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
  }, [text, deleting, index, reducedMotion]);

  return (
    <span className="brand-text-gradient">
      {text}

      {!reducedMotion && (
        <motion.span
          aria-hidden="true"
          className="ml-1 inline-block h-[0.85em] w-[4px] rounded-sm align-middle"
          style={{
            background:
              "linear-gradient(180deg,#00C6FF,#2B59FF)",
          }}
          animate={{
            opacity: [1, 0],
          }}
          transition={{
            duration: 0.55,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      )}
    </span>
  );
}

/* =========================================
   SERVICES MARQUEE
========================================= */

function MarqueeStrip() {
  return (
    <div
      className="marquee-strip relative w-full overflow-hidden border-y border-white/10 py-5 select-none"
      style={{
        background:
          "linear-gradient(135deg, #0B132B 0%, #152447 50%, #1a1f5c 100%)",
      }}
      aria-label="Our services"
    >
      <div
        className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 sm:w-28"
        style={{
          background:
            "linear-gradient(to right, #0B132B, transparent)",
        }}
      />

      <div
        className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 sm:w-28"
        style={{
          background:
            "linear-gradient(to left, #1a1f5c, transparent)",
        }}
      />

      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="flex shrink-0 items-center"
            aria-hidden={group === 1 ? "true" : undefined}
          >
            {SERVICES_MARQUEE.map((service, index) => (
              <span
                key={`${group}-${index}`}
                className="inline-flex items-center"
              >
                <span className="whitespace-nowrap px-6 text-sm font-semibold tracking-wide text-white/90 sm:text-base">
                  {service}
                </span>

                <span className="text-[10px] text-sky-400">
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   REUSABLE ANIMATION SETTINGS
========================================= */

function useHeroMotion() {
  const reducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : {
          opacity: 0,
          y: 22,
        },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: 0.65,
      delay: reducedMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return {
    fadeUp,
    reducedMotion,
  };
}

/* =========================================
   HERO SECTION
========================================= */

export default function Home() {
  const { fadeUp, reducedMotion } = useHeroMotion();

  return (
    <>
      <section
        id="home"
        className="relative flex min-h-[calc(100svh-5.5rem)] flex-col justify-center overflow-hidden bg-white"
      >
        {/* Original background animations */}
        <VantaNet />
        <FallingLines />

        {/* Original bottom fade */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40"
          style={{
            background:
              "linear-gradient(to bottom, transparent, #ffffff)",
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-24 text-center sm:px-10 lg:py-28">

          {/* Brand eyebrow */}
          <motion.div
            {...fadeUp(0)}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#DCE5F5] bg-white/75 px-4 py-2.5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] backdrop-blur-xl"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-40" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#334155] sm:text-xs">
              4Vision Technologies
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            {...fadeUp(0.1)}
            className="font-display mb-7 w-full max-w-5xl text-[clamp(2.5rem,6.5vw,5.5rem)] font-bold leading-[1.08] tracking-[-0.055em] text-[#0B132B]"
          >
            We Build

            <br />

            <span className="inline-block min-h-[1.15em]">
              <Typewriter />
            </span>

            <br />

            That Move Business Forward.
          </motion.h1>

          {/* Description */}
          <motion.p
            {...fadeUp(0.2)}
            className="mb-10 max-w-[650px] text-[clamp(1rem,1.5vw,1.125rem)] font-medium leading-[1.85] tracking-[-0.01em] text-[#64748B]"
          >
            We partner with ambitious businesses to design
            and engineer modern web platforms, mobile
            applications, and reliable backend systems
            built for real-world growth.
          </motion.p>

          {/* Primary actions */}
          <motion.div
            {...fadeUp(0.3)}
            className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <motion.div
              className="w-full sm:w-auto"
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -3, scale: 1.02 }
              }
              whileTap={
                reducedMotion
                  ? undefined
                  : { scale: 0.97 }
              }
            >
              <Link
                href="/Contact"
                className="btn-primary group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full px-8 text-sm font-bold tracking-wide shadow-[0_8px_25px_rgba(29,78,216,0.20)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(29,78,216,0.28)] sm:w-auto sm:text-base"
              >
                Start a Project

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </Link>
            </motion.div>

            <motion.div
              className="w-full sm:w-auto"
              whileHover={
                reducedMotion
                  ? undefined
                  : { y: -3, scale: 1.02 }
              }
              whileTap={
                reducedMotion
                  ? undefined
                  : { scale: 0.97 }
              }
            >
              <Link
                href="/portfolio"
                className="btn-ghost group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-full border-[#CBD5E1] bg-white/55 px-8 text-sm font-bold tracking-wide backdrop-blur-md transition-all duration-300 hover:border-[#2B59FF] hover:bg-white sm:w-auto sm:text-base"
              >
                Explore Our Work

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Service expertise */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-16 flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
          >
            {[
              "Web Engineering",
              "Mobile Development",
              "Backend Systems",
            ].map((item, index) => (
              <span
                key={item}
                className="flex items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] sm:text-xs"
              >
                {index !== 0 && (
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-[#2B59FF]/50"
                  />
                )}

                {item}
              </span>
            ))}
          </motion.div>

          {/* Subtle scroll indicator */}
          <motion.div
            {...fadeUp(0.5)}
            className="mt-12 hidden flex-col items-center gap-2 text-[#94A3B8] sm:flex"
          >
            <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
  Explore What We Do
</span>

            <motion.div
              aria-hidden="true"
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, 5, 0] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-7 w-px bg-gradient-to-b from-[#2B59FF] to-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* Services ticker */}
      <MarqueeStrip />

      {/* Existing sections - preserved */}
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
