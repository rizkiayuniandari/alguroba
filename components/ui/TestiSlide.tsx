"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { FaStar } from "react-icons/fa";

interface Testimonial {
  name: string;
  text: string;
}

export default function TestiSlide({ items }: { items: Testimonial[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const ratio = max > 0 ? el.scrollLeft / max : 0;
    setActive(Math.round(ratio * (items.length - 1)));
  };

  const goTo = (i: number) => {
    const el = ref.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    el.scrollTo({ left: card.offsetLeft - pad, behavior: "smooth" });
  };

  return (
    <>
      <div
        ref={ref}
        onScroll={onScroll}
        data-lenis-prevent-touch
        className="relative mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-2 pl-[max(1.25rem,calc((100vw_-_72rem)/2_+_1.25rem))] pr-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="w-[250px] shrink-0 snap-start rounded-lg bg-brand p-4 text-white sm:w-[300px] lg:w-[360px]"
          >
            <div className="flex gap-0.5 text-yellow-400" aria-label="Bintang 5 dari 5">
              {[0, 1, 2, 3, 4].map((s) => (
                <FaStar key={s} size={11} aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-3 text-sm leading-snug">“{t.text}”</blockquote>
            <figcaption className="mt-5 text-[11px] text-white/80">{t.name}</figcaption>
          </motion.figure>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-1">
        {items.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-label={`Testimoni ${i + 1}`}
            aria-current={active === i}
            onClick={() => goTo(i)}
            className="grid h-6 place-items-center px-1"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                active === i ? "w-10 bg-brand" : "w-1.5 bg-dot"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}