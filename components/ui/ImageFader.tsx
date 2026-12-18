"use client";

import { useEffect, useMemo, useState } from "react";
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

export default function ImageFader({
  images,
  alt,
  index = 0,
  interval = 3500,
}: ImageFaderProps) {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  const safeImages = useMemo(
    () => (Array.isArray(images) ? images.filter(Boolean) : []),
    [images]
  );
  const count = safeImages.length;

  useEffect(() => {
    if (count < 2 || reduceMotion) {
      setActive(0);
      return;
    }

    const delay = Math.max(500, interval + index * 600);
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % count);
    }, delay);

    return () => clearInterval(timer);
  }, [count, reduceMotion, interval, index]);

  const activeIndex = count > 0 ? active % count : 0;

  if (count === 0) {
    return null;
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
    >
      {safeImages.map((src, i) => (
        <Image
          key={`${i}-${src}`}
          src={src}
          alt=""
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className={`object-cover transition-opacity duration-1000 ${
            i === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}