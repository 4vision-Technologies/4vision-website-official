"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "@/lib/data";

export default function WhatsAppButton() {
  const href = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    "Hi 4Vision, I’d like to discuss a project."
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#090e1a] shadow-[var(--shadow-lift)]"
    >
      <FaWhatsapp size={28} aria-hidden="true" />
    </motion.a>
  );
}