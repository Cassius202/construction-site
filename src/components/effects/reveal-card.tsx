"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function RevealCard({ children, className, index }: {
  children: ReactNode;
  className: string;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      className={className}
      initial={{ y: reduceMotion ? 0 : 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.32, delay: reduceMotion ? 0 : index * 0.06, ease: "easeOut" }}
    >
      {children}
    </motion.li>
  );
}
