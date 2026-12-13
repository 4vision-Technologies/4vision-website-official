"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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

function VantaNet() {
  const containerRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let destroyed = false;

    const load = async () => {
      const THREE = await import("three");
      const { default: NET } = await import("vanta/dist/vanta.net.min");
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

const WORDS = ["Digital Products", "Flutter Apps", "Web Platforms", "Reliable APIs"];

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[index];
    let t;
    if (!deleting && text.length < word.length)
      t = setTimeout(() => setText(word.slice(0, text.length + 1)), 72);
    else if (!deleting && text.length === word.length)
      t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && text.length > 0)
      t = setTimeout(() => setText(word.slice(0, text.length - 1)), 38);
    else {
      setDeleting(false);
      setIndex((i) => (i + 1) % WORDS.length);
    }
    return () => clearTimeout(t);
  }, [text, deleting, index]);

  return (
    <span className="brand-text-gradient">
      {text}
      <motion.span
        className="ml-1 inline-block h-[0.85em] w-[4px] align-middle rounded-sm"
        style={{ background: "linear-gradient(180deg,#00C6FF,#2B59FF)" }}
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.55, repeat: Infinity, repeatType: "reverse" }}
      />
    </span>
  );
}

function MarqueeStrip() {
  return (
    <div
      className="marquee-strip relative w-full overflow-hidden py-4 select-none"
      style={{
        background: "linear-gradient(135deg, #0B132B 0%, #152447 50%, #1a1f5c 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16"
        style={{ background: "linear-gradient(to right, #0B132B, transparent)" }}
      />
      <div
        className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16"
        style={{ background: "linear-gradient(to left, #1a1f5c, transparent)" }}
      />
      <div className="animate-marquee flex w-max items-center">
        {[...SERVICES_MARQUEE, ...SERVICES_MARQUEE].map((s, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="whitespace-nowrap px-6 text-sm font-bold tracking-wide text-white sm:text-base">
              {s}
            </span>
            <span className="text-[10px] text-white/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section
        id="home"
        className="relative flex min-h-[calc(100svh-5.5rem)] flex-col justify-center overflow-hidden bg-white"
      >
        <VantaNet />
        <FallingLines />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40"
          style={{ background: "linear-gradient(to bottom, transparent, #ffffff)" }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-6 py-16 text-center sm:px-10 sm:py-20">
          <motion.p
            className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#2B59FF] sm:text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            4Vision Technologies
          </motion.p>

          <motion.h1
            className="font-display mb-6 w-full text-[clamp(2rem,6vw,4.75rem)] font-bold leading-[1.1] tracking-tight text-[#0B132B]"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            We Build Innovative
            <br />
            <Typewriter />
          </motion.h1>

          <motion.p
            className="mb-10 max-w-2xl text-[clamp(1rem,1.8vw,1.15rem)] font-medium leading-relaxed text-[#5A6478]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Bahawalpur-based software partners building premium Flutter apps, web
            platforms, and backend systems for ambitious businesses — locally and
            worldwide.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/Contact"
                className="btn-primary inline-flex rounded-full px-8 py-3.5 text-sm font-bold sm:text-base"
              >
                Get Started
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/portfolio"
                className="btn-ghost inline-flex rounded-full px-8 py-3.5 text-sm font-bold sm:text-base"
              >
                Our Work
              </Link>
            </motion.div>
          </motion.div>
        </div>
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
