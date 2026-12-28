
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Loading from "./Loading";

export default function LoadingProvider({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1100);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.50,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Loading />
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </MotionConfig>
  );
}
