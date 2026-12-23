"use client";

import Image from "next/image";
import { useState } from "react";

export default function MemberPhoto({
  src,
  alt,
  initials,
  className = "h-28 w-28",
  rounded = "rounded-2xl",
  imageClassName,
}) {
  const [failed, setFailed] = useState(!src);
  const zoomedCeo = src?.includes("ceo.jpeg");
  const photoClass =
    imageClassName ||
    (zoomedCeo
      ? "object-cover object-[center_12%] scale-[1.45] origin-top"
      : "object-cover object-top");

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center font-display text-2xl font-bold text-white shadow-md ${rounded} ${className}`}
        style={{
          background:
            "linear-gradient(135deg, #00C6FF 0%, #2B59FF 55%, #7B5CFF 100%)",
        }}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#EEF1F8] ring-1 ring-black/5 ${rounded} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className={photoClass}
        sizes="112px"
        unoptimized
        onError={() => setFailed(true)}
      />
    </div>
  );
}
