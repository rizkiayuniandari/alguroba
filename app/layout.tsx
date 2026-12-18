import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ChatWidget from "@/components/chat/ChatWidget";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "Al Ghuroba Store | Toko Pakaian Muslim Keluarga di Palembang",
  description:
    "Toko pakaian muslim keluarga di Palembang. Koleksi baju muslim pria, anak, dan couple. Kirim ke seluruh Indonesia.",
};

export const viewport: Viewport = {
  themeColor: "#0e5a43",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${oswald.variable}`}>
      <body className="font-sans">
        <SmoothScroll>
          {children}
          <ChatWidget />
        </SmoothScroll>
      </body>
    </html>
  );
}