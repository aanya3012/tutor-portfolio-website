"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

type SharedProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type ButtonProps =
  | (SharedProps & HTMLMotionProps<"button"> & { href?: never })
  | (SharedProps & HTMLMotionProps<"a"> & { href: string });

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-600 text-white shadow-glow hover:bg-brand-700 focus-visible:ring-brand-500",
  secondary:
    "border border-brand-100 bg-white/80 text-brand-700 shadow-soft hover:border-brand-200 hover:bg-white focus-visible:ring-brand-500",
  ghost: "text-ink hover:bg-brand-50 focus-visible:ring-brand-500"
};

export function Button({ children, variant = "primary", className = "", href, ...props }: ButtonProps) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className={`${base} ${styles[variant]} ${className}`}
        {...(props as HTMLMotionProps<"a">)}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`${base} ${styles[variant]} ${className}`}
      {...(props as HTMLMotionProps<"button">)}
    >
      {children}
    </motion.button>
  );
}
