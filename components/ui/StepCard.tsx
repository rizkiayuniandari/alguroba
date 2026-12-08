"use client";

import { motion } from "motion/react";

interface StepCardProps {
  number: number;
  title: string;
  desc: string;
  index: number;
}

export default function StepCard({ number, title, desc, index }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, boxShadow: "0 14px 30px rgba(14,90,67,0.14)" }}
      className="rounded-xl border border-brand bg-white p-4"
    >
      <span className="grid size-9 place-items-center rounded-full bg-brand text-sm font-medium text-white">
        {number}
      </span>
      <div className="my-3 h-px bg-neutral-200" />
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{desc}</p>
    </motion.div>
  );
}
