"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { FiMenu, FiX } from "react-icons/fi";
import { navLinks, site } from "@/app/data/site";

function NavLinks({ onNavigate, className }: { onNavigate?: () => void; className: string }) {
  return (
    <>
      {navLinks.map((l) => (
        <a
          key={l.label}
          href={l.href}
          onClick={onNavigate}
          {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={className}
        >
          {l.label}
        </a>
      ))}
    </>
  );
}

function MenuButton({ open, onClick, light }: { open: boolean; onClick: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      className={`grid size-9 place-items-center rounded-full border md:hidden ${
        light ? "border-white/30 text-white" : "border-neutral-200"
      }`}
      aria-label={open ? "Tutup menu" : "Buka menu"}
      aria-expanded={open}
      onClick={onClick}
    >
      {open ? <FiX size={18} /> : <FiMenu size={18} />}
    </button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [whiteLogoOk, setWhiteLogoOk] = useState(true);
  const scrolledRef = useRef(false);

  // Setelah scroll melewati header putih, bar hijau muncul dan ikut menempel
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 140;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
        setOpen(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      {/* HEADER PUTIH (posisi awal, ikut tergulung ke atas) */}
      <header className="bg-white">
        <div className="mx-auto max-w-6xl px-5 pb-2 pt-3 md:pt-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <a href="#" className="flex items-center gap-3">
                <Image
                  src="/images/logo.png"
                  alt=""
                  width={28}
                  height={31}
                  priority
                  className="h-[31px] w-[28px] shrink-0 object-contain"
                />
                <span className="font-display text-base font-medium uppercase tracking-wide">
                  {site.name}
                </span>
              </a>
              <p className="mt-1.5 text-[11px] md:text-xs">
                Toko Pakaian Muslim Keluarga di <b>Palembang</b>, baju muslim pria &amp; anak
              </p>
            </div>

            <nav aria-label="Menu utama" className="hidden gap-8 pt-2 text-xs md:flex">
              <NavLinks className="transition-colors hover:text-brand" />
            </nav>

            <MenuButton open={open && !scrolled} onClick={() => setOpen((o) => !o)} />
          </div>

          <AnimatePresence>
            {open && !scrolled && (
              <motion.nav
                aria-label="Menu seluler"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden md:hidden"
              >
                <div className="mt-4 flex flex-col border-t border-neutral-200">
                  <NavLinks onNavigate={close} className="border-b border-neutral-100 py-3.5 text-sm" />
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* BAR HIJAU (muncul saat di-scroll, menempel di atas) */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            key="bar-hijau"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-x-0 top-0 z-50 bg-brand text-white shadow-lg"
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:py-4">
              <a href="#" className="flex items-center gap-3">
                <Image
                  src={whiteLogoOk ? "/images/logo-white.png" : "/images/logo.png"}
                  alt=""
                  width={24}
                  height={27}
                  onError={() => setWhiteLogoOk(false)}
                  className={`h-[27px] w-[24px] shrink-0 object-contain ${whiteLogoOk ? "" : "brightness-0 invert"}`}
                />
                <span className="font-display text-base font-medium uppercase tracking-wide">
                  {site.name}
                </span>
              </a>

              <nav aria-label="Menu utama (menempel)" className="hidden gap-8 text-xs md:flex">
                <NavLinks className="transition-opacity hover:opacity-70" />
              </nav>

              <MenuButton light open={open} onClick={() => setOpen((o) => !o)} />
            </div>

            <AnimatePresence>
              {open && (
                <motion.nav
                  aria-label="Menu seluler (menempel)"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden md:hidden"
                >
                  <div className="mx-auto flex max-w-6xl flex-col border-t border-white/15 px-5 pb-3">
                    <NavLinks onNavigate={close} className="border-b border-white/10 py-3.5 text-sm" />
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}