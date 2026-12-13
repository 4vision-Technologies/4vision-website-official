"use client";

import Image from "next/image";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
      <div className="relative flex items-center justify-center">
        <div
          className="absolute h-36 w-36 rounded-full border-2 border-transparent border-t-[#2B59FF] border-r-[#00D4C8] border-b-[#7B5CFF] animate-spin-slow"
          aria-hidden
        />
        <Image
          src="/logo-icon.png"
          alt="4Vision Technologies"
          width={88}
          height={88}
          className="h-20 w-20 object-contain"
          priority
        />
      </div>
    </div>
  );
}
