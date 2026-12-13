"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { BRAND } from "@/lib/data";

export default function WhatsAppButton() {
  const href = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
    "Hi 4Vision — I’d like to discuss a project."
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1ebe57]"
    >
      <FaWhatsapp size={28} />
    </motion.a>
  );
}
