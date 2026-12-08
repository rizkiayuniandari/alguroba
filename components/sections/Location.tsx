import { FaWhatsapp } from "react-icons/fa";
import { SiShopee } from "react-icons/si";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { site, waLink } from "@/app/data/site";

export default function Location() {
  return (
    <section id="lokasi" className="bg-white px-5 pb-20 pt-6">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-sm text-earth">Lokasi</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            <span className="text-earth">Kunjungi</span> toko kami
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <Reveal className="h-full">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-200 lg:aspect-auto lg:h-full lg:min-h-[360px]">
              <iframe
                src={site.mapsEmbed}
                title="Lokasi Al Ghuroba Store"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col gap-3">
            <div className="rounded-xl border border-neutral-200 p-4">
              <p className="text-sm font-semibold">{site.name}</p>
              <p className="mt-2 text-xs leading-relaxed">{site.address}</p>
              <p className="mt-3 text-xs">{site.hours}</p>
            </div>

            <Button href={waLink()} variant="wa" full icon={<FaWhatsapp size={18} />}>
              Hubungi Whatsapp
            </Button>

            <p className="text-center text-xs text-link">Tidak Bisa Datang?</p>

            <Button
              href={site.shopee}
              variant="shopee"
              full
              icon={
                <span className="grid size-5 place-items-center rounded bg-shopee text-white">
                  <SiShopee size={11} />
                </span>
              }
            >
              Belanja Online di Shopee
            </Button>
            <Button href={site.tokopedia} variant="tokopedia" full>
              Belanja Online di Tokopedia
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
