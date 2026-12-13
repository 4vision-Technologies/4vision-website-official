"use client";

import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "@/lib/data";

export default function WhatsAppButton() {
  const href = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    "Hi 4Vision — I’d like to discuss a project."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe57]"
    >
      <FaWhatsapp size={28} />
    </a>
  );
}
