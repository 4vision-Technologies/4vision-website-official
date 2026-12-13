"use client";

import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { TEAM } from "@/lib/data";

function MemberCard({ member }) {
  return (
    <div className="mx-3 w-[240px] flex-shrink-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md sm:w-[260px]">
      <div
        className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl font-display text-2xl font-bold text-white"
        style={{
          background: "linear-gradient(135deg, #00C6FF 0%, #2B59FF 55%, #7B5CFF 100%)",
        }}
      >
        {member.initials}
      </div>
      <h3 className="font-display text-lg font-bold text-[#0B132B]">{member.name}</h3>
      <p className="mt-1 text-sm font-semibold text-[#2B59FF]">{member.role}</p>
      <p className="mt-2 text-sm text-[#5A6478]">{member.focus}</p>
    </div>
  );
}

export default function TeamMembers() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        playOnInit: true,
        speed: 0.7,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: false,
      }),
    ]
  );

  const loop = [...TEAM, ...TEAM, ...TEAM];

  return (
    <section className="bg-[#F4F7FC] py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="mb-6 inline-block rounded-full border border-[#0B132B] bg-white px-6 py-2.5 text-sm font-semibold">
            Team
          </span>
          <h2 className="font-display text-4xl font-bold text-[#0B132B] sm:text-5xl md:text-6xl">
            Meet Our Team Members
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#5A6478]">
            Founders plus trusted specialists — keep delivery lean until pipeline
            is predictable.
          </p>
        </motion.div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex py-2">
            {loop.map((member, i) => (
              <MemberCard key={`${member.name}-${i}`} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
