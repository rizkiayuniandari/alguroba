import { FaWhatsapp } from "react-icons/fa";
import { FiPackage, FiPlay } from "react-icons/fi";
import { SiShopee } from "react-icons/si";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { aboutStore, site, waLink } from "@/app/data/site";

export default function AboutStore() {
  const id = site.youtubeId; // video yang sama dengan beranda
  // autoplay wajib mute; controls=1 agar pengunjung bisa menyalakan suara
  const src = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=1&modestbranding=1&rel=0&playsinline=1`;

  return (
    <section aria-labelledby="judul-tentang-kami" className="px-5 pb-16 pt-8 md:pb-20 md:pt-10">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <h1 id="judul-tentang-kami" className="text-2xl font-bold text-brand md:text-3xl">
            {aboutStore.title}
          </h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-6">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#d9d9d9]">
            {id ? (
              <iframe
                src={src}
                title="Video Tentang Al Ghuroba Store"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-neutral-800">
                <FiPlay size={40} strokeWidth={1.2} aria-hidden="true" />
              </div>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-5">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Button href={waLink()} variant="primary" compact full icon={<FaWhatsapp size={18} />}>
              Hubungi Whatsapp
            </Button>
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
            <Button
              href={site.tokopedia}
              variant="tokopedia"
              compact
              full
              icon={
                <span className="grid size-5 place-items-center rounded bg-toped text-white">
                  <FiPackage size={11} />
                </span>
              }
            >
              Telusuri Tokopedia
            </Button>
            <Button href={site.mapsLink} variant="blue" compact full>
              Kunjungi Toko Kami
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mx-auto mt-8 max-w-3xl space-y-4 text-center text-xs leading-relaxed md:text-sm">
          {aboutStore.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}