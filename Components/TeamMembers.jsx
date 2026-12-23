
"use client";

import { useMemo } from "react";
import {
  motion,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";

import { TEAM } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";
import MemberPhoto from "@/Components/MemberPhoto";

/* ---------------------------------------------
   Team member card
--------------------------------------------- */

function MemberCard({ member, duplicate = false, reducedMotion }) {
  return (
    <motion.article
      aria-hidden={duplicate ? true : undefined}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full w-[270px] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-background p-6 transition-colors duration-300 hover:border-border-strong sm:w-[290px] sm:p-7"
    >
      {/* Top accent */}

      <div
        aria-hidden="true"
        className="absolute left-0 top-0 h-[2px] w-0 bg-[#2B59FF] transition-all duration-500 group-hover:w-full"
      />

      {/* Member image */}

      <div className="relative mb-7 flex items-center justify-between">
        <div className="relative">
          <div className="absolute -inset-2 rounded-full border border-border transition-colors duration-300 group-hover:border-[#2B59FF]/40" />

          <MemberPhoto
            src={member.image}
            alt={member.name}
            initials={member.initials}
            className="relative h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
          />
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-all duration-300 group-hover:border-[#2B59FF] group-hover:bg-[#2B59FF] group-hover:text-white"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      </div>

      {/* Member information */}

      <div className="flex flex-1 flex-col">
        <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
          {member.name}
        </h3>

        <p className="mt-2 text-sm font-semibold text-[#2B59FF]">
          {member.role}
        </p>

        <div className="my-5 h-px w-full bg-border" />

        <p className="text-sm leading-7 text-muted">
          {member.focus}
        </p>
      </div>

      {/* Bottom indicator */}

      <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
        <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
          4Vision Technologies
        </span>

        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#2B59FF]/50 transition-colors group-hover:bg-[#2B59FF]"
        />
      </div>
    </motion.article>
  );
}

/* ---------------------------------------------
   Team carousel
--------------------------------------------- */

function TeamCarousel({ reducedMotion }) {
  const autoScrollPlugin = useMemo(
    () =>
      AutoScroll({
        playOnInit: !reducedMotion,
        speed: 0.55,
        stopOnInteraction: true,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    [reducedMotion]
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      align: "start",
      containScroll: false,
    },
    [autoScrollPlugin]
  );

  const duplicatedTeam = [...TEAM, ...TEAM];

  return (
    <div className="relative">
      {/* Carousel viewport */}

      <div
        ref={emblaRef}
        className="overflow-hidden"
        aria-label="Our team members"
      >
        <div className="flex items-stretch py-5">
          {duplicatedTeam.map((member, index) => (
            <div
              key={`${member.name}-${index}`}
              className="flex shrink-0 px-2.5"
            >
              <MemberCard
                member={member}
                duplicate={index >= TEAM.length}
                reducedMotion={reducedMotion}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Edge gradients */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-14"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-14"
      />
    </div>
  );
}

/* ---------------------------------------------
   Main team section
--------------------------------------------- */

export default function TeamMembers() {
  const reducedMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="team"
        aria-labelledby="team-heading"
        className="ambient relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
      >
        {/* Background atmosphere */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#2B59FF]/[0.035] blur-[100px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          {/* Section introduction */}

          <div className="mb-10 grid gap-7 lg:mb-14 lg:grid-cols-12 lg:items-end lg:gap-12">

            {/* Heading */}

            <motion.div
              className="lg:col-span-7"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              <span className="pill mb-6 inline-flex">
                The people behind the work
              </span>

              <h2
                id="team-heading"
                className="font-display max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              >
                Good work starts
                <br className="hidden sm:block" />
                with <span className="text-[#2B59FF]">great people.</span>
              </h2>
            </motion.div>

            {/* Description */}

            <motion.div
              className="lg:col-span-5 lg:pb-1"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                Meet the people behind 4Vision Technologies.
                A focused team combining technical expertise,
                thoughtful collaboration, and clear ownership
                to turn ideas into dependable digital products.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[#2B59FF]"
                />

                <span className="text-xs font-semibold uppercase tracking-[0.13em] text-muted">
                  Our people, our strength
                </span>
              </div>
            </motion.div>
          </div>

          {/* Carousel */}

          <TeamCarousel reducedMotion={reducedMotion} />

          {/* Bottom section footer */}

          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-muted">
              A team committed to building meaningful digital experiences.
            </p>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-foreground">
                {String(TEAM.length).padStart(2, "0")}
              </span>

              <span className="text-xs font-medium text-muted">
                Team members
              </span>
            </div>
          </div>

        </div>
      </section>
    </MotionConfig>
  );
}
