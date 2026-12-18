"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";

interface ImageFaderProps {
  images: string[];
  alt: string;
  /** urutan kartu; dipakai agar tiap kartu berganti gambar di waktu yang berbeda */
  index?: number;
  /** jeda dasar antar gambar (ms) */
  interval?: number;
}

// Gambar berganti sendiri dengan efek pudar (fade), tanpa slide dan tanpa klik.
export default function ImageFader({ images, alt, index = 0, interval = 3500 }: ImageFaderProps) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Pengguna yang memilih "reduce motion" hanya melihat gambar pertama
    if (reduceMotion || images.length < 2) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % images.length), interval + index * 600);
    return () => clearInterval(timer);
  }, [reduceMotion, images.length, interval, index]);

  return (
    <div
      role="img"
      aria-label={alt}
      className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
    >
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className={`object-cover transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}