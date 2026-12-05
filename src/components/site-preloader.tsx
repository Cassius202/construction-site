"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import ScrambleText from "./effects/ScrambleText";

export function SitePreloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timeout = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#0a0a0a] text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          aria-label="Loading Caesar Constructions"
          role="status"
        >
          <div className="flex flex-col items-center">
            <ScrambleText
              text="Caesar Construction"
              duration={1}
              classString="font-sans text-center text-xl font-bold tracking-[-0.05em] text-white lg:text-2xl"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
