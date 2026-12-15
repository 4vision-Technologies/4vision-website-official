"use client";

import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { TEAM } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import MemberPhoto from "@/Components/MemberPhoto";

function MemberCard({ member }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="surface mx-3 w-[240px] flex-shrink-0 rounded-3xl p-6 sm:w-[260px]"
    >
      <div className="mb-5">
        <MemberPhoto
          src={member.image}
          alt={member.name}
          initials={member.initials}
          className="h-28 w-28"
        />
      </div>
      <h3 className="font-display text-lg font-bold text-[#0B132B]">
        {member.name}
      </h3>
      <p className="mt-1 text-sm font-semibold text-[#2B59FF]">{member.role}</p>
      <p className="mt-2 text-sm leading-relaxed text-[#5A6478]">{member.focus}</p>
    </motion.div>
  );
}

export default function TeamMembers() {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        playOnInit: true,
        speed: 0.65,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: false,
      }),
    ]
  );

  const loop = [...TEAM, ...TEAM];

  return (
    <section className="ambient bg-[#F7F8FC] py-16 sm:py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-10 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="pill mb-6">Team</span>
          <h2 className="font-display text-4xl font-bold text-[#0B132B] sm:text-5xl md:text-6xl">
            Meet Our Team Members
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#5A6478]">
            Leadership and engineers who stay close to the work, sharp delivery,
            clear ownership, no bloated layers.
          </p>
        </motion.div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex py-4">
            {loop.map((member, i) => (
              <MemberCard key={`${member.name}-${i}`} member={member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
