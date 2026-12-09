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
    <section aria-label="Beranda" className="bg-white px-5 pb-12 pt-8 md:pb-16 md:pt-12">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-12">
        {/* KIRI: teks dan tombol */}
        <Reveal className="text-center">
          <h1>
            <span className="block text-xl text-brand md:text-2xl lg:text-3xl">
              Toko Pakaian Muslim Keluarga di
            </span>
            <span className="mt-1 block text-2xl font-bold text-brand md:text-3xl lg:text-4xl">
              Palembang
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed md:text-sm">
            Lagi cari baju muslim di Palembang? Mulai dari jubah premium sampai kemko, kurta, sirwal,
            peci, dan couple series ayah &amp; anak, semua ada di Al Ghuroba Store.
          </p>

          <div className="mt-6 flex gap-3">
            <div className="flex-1">
              <Button href={waLink()} variant="primary" compact full icon={<FaWhatsapp size={18} />}>
                Hubungi Whatsapp
              </Button>
            </div>
            <div className="flex-1">
              <Button
                href={site.shopee}
                variant="shopee"
                compact
                full
                icon={
                  <span className="grid size-5 place-items-center rounded bg-shopee text-white">
                    <SiShopee size={11} />
                  </span>
                }
              >
                Telusuri Shopee
              </Button>
            </div>
          </div>

          <div className="mt-3">
            <Button href={site.mapsLink} variant="blue" compact full>
              Kunjungi Toko Kami
            </Button>
          </div>
        </Reveal>

        {/* KANAN: video */}
        <Reveal delay={0.1}>
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#d9d9d9] md:aspect-[3/2]">
            {id ? (
              <iframe
                src={src}
                title="Video Al Ghuroba Store"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                className="pointer-events-none absolute left-1/2 top-0 h-full w-full -translate-x-1/2 md:w-[118.5%]"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-neutral-800">
                <FiPlay size={40} strokeWidth={1.2} aria-hidden="true" />
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}