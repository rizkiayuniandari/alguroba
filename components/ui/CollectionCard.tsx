"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import { waLink } from "@/app/data/site";

interface CollectionCardProps {
  title: string;
  desc: string;
  cta: string;
  image: string;
  message: string;
  index: number;
}

export default function CollectionCard({ title, desc, cta, image, message, index }: CollectionCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(14,90,67,0.18)" }}
      className="group rounded-2xl bg-white p-4 shadow-md"
    >
      <div className="relative aspect-square overflow-hidden rounded-lg bg-neutral-200">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      <p className="mt-1.5 min-h-10 text-sm leading-relaxed text-slate-500">{desc}</p>
      <div className="mt-4">
        <Button href={waLink(message)} variant="primary" full>
          {cta}
        </Button>
      </div>
    </motion.article>
  );
}
