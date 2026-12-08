import { FaWhatsapp } from "react-icons/fa";
import { SiShopee } from "react-icons/si";
import { FiPlay } from "react-icons/fi";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { site, waLink } from "@/app/data/site";

export default function Hero() {
  const id = site.youtubeId;
  // autoplay wajib mute agar diizinkan browser; loop butuh parameter playlist = id video
  const src = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&rel=0&playsinline=1`;

  return (
    <section aria-label="Video toko" className="bg-white">
      <div className="relative h-[min(56.25vw,520px)] w-full overflow-hidden bg-[#d9d9d9]">
        {id ? (
          <iframe
            src={src}
            title="Video Al Ghuroba Store"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="pointer-events-none absolute left-0 top-1/2 aspect-video w-full -translate-y-1/2"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-neutral-800">
            <FiPlay size={40} strokeWidth={1.2} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="px-5 pb-24 pt-8 text-center md:pb-32">
        <Reveal>
          <a
            href={site.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-link underline underline-offset-2"
          >
            Kunjungi Toko Sekarang
          </a>
        </Reveal>

        <Reveal delay={0.1} className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button href={waLink()} variant="primary" icon={<FaWhatsapp size={18} />}>
            Hubungi Whatsapp
          </Button>
          <Button
            href={site.shopee}
            variant="shopee"
            icon={
              <span className="grid size-6 place-items-center rounded-md bg-shopee text-white">
                <SiShopee size={13} />
              </span>
            }
          >
            Telusuri Shopee
          </Button>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-4 text-xs">Balasan cepat · Kirim ke seluruh Indonesia</p>
        </Reveal>
      </div>
    </section>
  );
}