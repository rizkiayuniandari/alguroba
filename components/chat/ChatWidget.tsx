"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMessageCircle, FiX } from "react-icons/fi";
import { collections, waLink } from "@/app/data/site";
import {
  getServerSnapshot,
  getSnapshot,
  setChat,
  subscribe,
  type ChatMessage,
} from "@/components/chat/ChatTemplate";

const GREETING =
  "Assalamu'alaikum kak 👋 Selamat datang di Al Ghuroba Store. Silakan pilih koleksi yang kakak minati:";
const REPLY = "Terima kasih kak 🙏 Klik tombol di bawah untuk mengirim pesan ini ke WhatsApp kami.";

function Bubble({ m }: { m: ChatMessage }) {
  const mine = m.from === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex ${mine ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
          mine ? "rounded-tr-sm bg-brand text-white" : "rounded-tl-sm bg-white text-neutral-900 shadow-sm"
        }`}
      >
        <p>{m.text}</p>
        {m.href && (
          <a
            href={m.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 rounded-lg bg-wa px-3 py-2 font-medium text-white transition hover:brightness-95"
          >
            <FaWhatsapp size={14} aria-hidden="true" />
            Lanjutkan di WhatsApp
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function ChatWidget() {
  const chat = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const listRef = useRef<HTMLDivElement>(null);

  // Selalu gulir ke pesan terbaru
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chat.messages.length, chat.open]);

  // Tutup dengan tombol Escape
  useEffect(() => {
    if (!chat.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setChat({ ...getSnapshot(), open: false });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chat.open]);

  const setOpen = (open: boolean) => setChat({ ...chat, open });

  const pick = (template: string) => {
    const n = chat.messages.length; // id unik: jumlah pesan selalu bertambah
    setChat({
      open: true,
      messages: [
        ...chat.messages,
        { id: `m${n}`, from: "user", text: template },
        { id: `m${n + 1}`, from: "bot", text: REPLY, href: waLink(template) },
      ],
    });
  };

  return (
    <>
      <AnimatePresence>
        {chat.open && (
          <motion.section
            key="panel"
            role="dialog"
            aria-label="Chat Al Ghuroba Store"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-[60] flex w-[calc(100vw_-_2rem)] max-w-[360px] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl max-h-[min(560px,calc(100dvh_-_7rem))]"
          >
            <header className="flex items-center gap-3 bg-brand px-4 py-3 text-white">
              <span className="grid size-9 place-items-center rounded-full bg-white/15 text-sm font-semibold">
                AG
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Al Ghuroba Store</p>
                <p className="text-[11px] text-white/80">Balasan cepat via WhatsApp</p>
              </div>
              <button
                type="button"
                aria-label="Tutup chat"
                onClick={() => setOpen(false)}
                className="grid size-8 place-items-center rounded-full hover:bg-white/15"
              >
                <FiX size={18} />
              </button>
            </header>

            <div ref={listRef} data-lenis-prevent className="min-h-[200px] flex-1 space-y-3 overflow-y-auto bg-mint-soft p-4">
              <Bubble m={{ id: "greeting", from: "bot", text: GREETING }} />
              {chat.messages.map((m) => (
                <Bubble key={m.id} m={m} />
              ))}
            </div>

            <div className="border-t border-neutral-200 bg-white p-3">
              <p className="mb-2 text-[11px] text-slate-500">Pilih koleksi:</p>
              <div className="flex flex-wrap gap-2">
                {collections.map((c) => (
                  <button
                    key={c.title}
                    type="button"
                    onClick={() => pick(c.chatTemplate)}
                    className="rounded-full border border-brand px-3 py-1.5 text-xs text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={chat.open ? "Tutup chat" : "Buka chat"}
        aria-expanded={chat.open}
        onClick={() => setOpen(!chat.open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-4 right-4 z-[60] grid size-14 place-items-center rounded-full bg-brand text-white shadow-xl"
      >
        {chat.open ? <FiX size={24} /> : <FiMessageCircle size={24} />}
      </motion.button>
    </>
  );
}