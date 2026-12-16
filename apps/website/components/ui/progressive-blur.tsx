"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface ProgressiveBlurProps {
  children: ReactNode;
  className?: string;
}

export function ProgressiveBlur({
  children,
  className,
}: ProgressiveBlurProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0.65, filter: "blur(12px)", y: 12 }
      }
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
