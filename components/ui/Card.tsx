"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type CardProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  interactive?: boolean;
};

export function Card({ children, className = "", interactive = true, ...props }: CardProps) {
  return (
    <motion.div
      whileHover={interactive ? { y: -6, boxShadow: "0 24px 70px rgba(19, 32, 51, 0.14)" } : undefined}
      className={`rounded-lg border border-white/70 bg-white/78 p-6 shadow-soft backdrop-blur-xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
