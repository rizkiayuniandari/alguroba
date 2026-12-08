"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiChevronDown } from "react-icons/fi";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/app/data/site";

export default function Faq() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white px-5 pb-24 pt-4">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="text-sm text-brand">FAQ</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">Pertanyaan yang sering ditanyakan</h2>
        </Reveal>

        <div className="mt-6 divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((f, i) => {
            const open = active === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setActive(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium"
                >
                  {f.q}
                  <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
                    <FiChevronDown size={18} aria-hidden="true" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-sm leading-relaxed text-slate-500">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
