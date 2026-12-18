export interface ChatMessage {
  id: string;
  from: "bot" | "user";
  text: string;
  href?: string;
}

export interface ChatState {
  open: boolean;
  messages: ChatMessage[];
}

const KEY = "al-ghuroba-chat-v1";
const EMPTY: ChatState = { open: false, messages: [] };

let cache: ChatState | null = null;
const listeners = new Set<() => void>();

function isValid(v: unknown): v is ChatState {
  return (
    typeof v === "object" &&
    v !== null &&
    typeof (v as ChatState).open === "boolean" &&
    Array.isArray((v as ChatState).messages)
  );
}

function read(): ChatState {
  if (cache) return cache;
  try {
    const raw = sessionStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    cache = isValid(parsed) ? parsed : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

export function getSnapshot(): ChatState {
  return read();
}

export function getServerSnapshot(): ChatState {
  return EMPTY;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setChat(next: ChatState) {
  cache = next;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // penyimpanan penuh/diblokir: chat tetap jalan, hanya tidak tersimpan saat refresh
  }
  listeners.forEach((l) => l());
}