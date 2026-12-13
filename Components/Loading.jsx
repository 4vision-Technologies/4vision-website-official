"use client";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
      <div className="relative flex items-center justify-center">
        <div
          className="absolute h-28 w-28 rounded-full border-2 border-transparent border-t-[#2B59FF] border-r-[#00C6FF] animate-spin-slow"
          aria-hidden
        />
        <div className="flex flex-col items-center gap-1 px-4">
          <span className="font-display text-2xl font-bold tracking-tight text-[#0B132B]">
            4VISION
          </span>
          <span className="text-[10px] font-semibold tracking-[0.35em] text-[#2B59FF]">
            TECHNOLOGIES
          </span>
        </div>
      </div>
    </div>
  );
}
