
"use client";

import Image from "next/image";

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
      role="status"
      aria-label="Loading 4Vision Technologies"
    >
      <div className="relative flex items-center justify-center">

        {/* Rotating SVG Ring */}
        <svg
          className="loader-ring"
          width="144"
          height="144"
          viewBox="0 0 144 144"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="loaderGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#2B59FF" />
              <stop offset="50%" stopColor="#00D4C8" />
              <stop offset="100%" stopColor="#7B5CFF" />
            </linearGradient>
          </defs>

          <circle
            cx="72"
            cy="72"
            r="65"
            fill="none"
            stroke="url(#loaderGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="300 110"
          />
        </svg>

        {/* Center Logo */}
        <Image
          src="/logo-icon.webp"
          alt="4Vision Technologies"
          width={88}
          height={88}
          className="absolute h-20 w-20 object-contain"
          priority
        />

      </div>

      <style jsx>{`
        .loader-ring {
          display: block;
          animation: rotateLoader 1s linear infinite;
          transform-origin: center;
          will-change: transform;
        }

        @keyframes rotateLoader {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
