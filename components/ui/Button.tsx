"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type Variant = "primary" | "wa" | "shopee" | "tokopedia" | "outline" | "blue";

const styles: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  wa: "bg-wa text-white hover:brightness-95",
  shopee: "border border-shopee/70 bg-white text-neutral-900 hover:bg-orange-50",
  tokopedia: "border border-toped/70 bg-white text-neutral-900 hover:bg-green-50",
  outline: "border border-brand bg-transparent text-neutral-900 hover:bg-white",
  blue: "bg-blue-500 text-white hover:bg-blue-600",
};

interface ButtonProps {
  href: string;
  variant: Variant;
  children: ReactNode;
  icon?: ReactNode;
  full?: boolean;
  small?: boolean;
  compact?: boolean;
}

export default function Button({ href, variant, children, icon, full, small, compact }: ButtonProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`inline-flex items-center justify-center gap-2.5 rounded-lg font-medium transition-colors ${
        small || compact ? "px-5 py-2.5 text-xs" : "px-6 py-3.5 text-sm"
      } ${styles[variant]} ${full ? "w-full" : ""}`}
    >
      {icon}
      {children}
    </motion.a>
  );
}