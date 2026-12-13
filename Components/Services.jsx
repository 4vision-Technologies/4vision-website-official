"use client";

import { useState } from "react";
import { HOME_SERVICES } from "@/lib/data";

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="bg-white px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <span className="mb-6 inline-block rounded-full border border-[#0B132B] px-6 py-2.5 text-sm font-semibold">
            Our Services
          </span>
          <h2 className="font-display text-4xl font-bold leading-tight text-[#0B132B] sm:text-5xl md:text-6xl">
            Services We Can
            <br />
            Help You With
          </h2>
        </div>

        <div className="flex flex-col gap-4 md:h-[320px] md:flex-row md:items-stretch">
          {HOME_SERVICES.map((service, index) => {
            const isActive = active === index;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActive(index)}
                className={`relative overflow-hidden text-left text-white transition-all duration-500 ease-in-out ${
                  isActive
                    ? "flex-1 rounded-3xl md:flex-[2.5]"
                    : "flex-none rounded-[40px] hover:opacity-90 md:flex-[0.4]"
                }`}
                style={{
                  background: isActive
                    ? "linear-gradient(145deg, #0B132B 0%, #1a2a6c 45%, #2B59FF 100%)"
                    : "#0B132B",
                }}
              >
                {isActive && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-30"
                    style={{
                      background:
                        "radial-gradient(circle at 80% 20%, rgba(0,198,255,0.45), transparent 45%), radial-gradient(circle at 10% 90%, rgba(123,92,255,0.35), transparent 40%)",
                    }}
                  />
                )}
                <div className="relative flex h-full flex-col p-6 md:p-8">
                  <div className="flex items-start gap-3">
                    <span
                      className={`font-display font-medium transition-all duration-500 ${
                        isActive
                          ? "text-5xl md:text-6xl lg:text-7xl"
                          : "text-4xl md:text-6xl lg:text-7xl"
                      }`}
                    >
                      {service.id}
                    </span>
                    <h3
                      className={`mt-1 font-semibold transition-all duration-500 md:mt-2 ${
                        isActive
                          ? "block text-2xl opacity-100 md:text-3xl lg:text-4xl"
                          : "block text-xl opacity-100 md:hidden md:opacity-0"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>
                  <div
                    className={`mt-2 overflow-hidden transition-all duration-500 ${
                      isActive
                        ? "max-h-[400px] translate-y-0 opacity-100"
                        : "max-h-0 translate-y-4 opacity-0"
                    }`}
                  >
                    <p className="mt-4 text-base leading-relaxed text-white/85 md:text-lg">
                      {service.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
