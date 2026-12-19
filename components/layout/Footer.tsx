import Image from "next/image";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiMapPin, FiPhone } from "react-icons/fi";
import { SiShopee } from "react-icons/si";
import SmartLink from "@/components/ui/SmartLink";
import { collections, footerLinks, site, waLink } from "@/app/data/site";

// Ikon media sosial: klik langsung membuka WhatsApp, Instagram, dst. di tab baru
const socials = [
  { label: "WhatsApp", href: waLink(), icon: <FaWhatsapp size={20} /> },
  { label: "Instagram", href: site.instagram, icon: <FaInstagram size={20} /> },
  { label: "Shopee", href: site.shopee, icon: <SiShopee size={18} /> },
  { label: "Lokasi di Google Maps", href: site.mapsLink, icon: <FiMapPin size={20} /> },
];

const heading = "text-base font-semibold text-brand";
const link = "transition-colors hover:text-brand";

export default function Footer() {
  return (
    <footer>
      <div className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-10 sm:grid-cols-2 md:py-12 lg:grid-cols-4">
          {/* KOLOM 1: logo + alamat + jam buka */}
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpeg"
                alt=""
                width={40}
                height={44}
                className="h-[44px] w-[40px] shrink-0 object-contain mix-blend-multiply"
              />
              <span className="font-display text-xl font-medium uppercase tracking-wide">{site.name}</span>
            </div>

            <h3 className={`${heading} mt-6`}>Alamat Toko</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">{site.address}</p>

            <h3 className={`${heading} mt-5`}>Jam Operasional</h3>
            <p className="mt-2 text-sm text-neutral-700">{site.hours}</p>
          </div>

          {/* KOLOM 2: koleksi */}
          <div>
            <h3 className={heading}>Koleksi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-700">
              {collections.map((c) => (
                <li key={c.title}>
                  <SmartLink href="#katalog" className={link}>
                    {c.title}
                  </SmartLink>
                </li>
              ))}
            </ul>
            <SmartLink
              href={waLink()}
              external
              className="mt-5 inline-block text-sm font-semibold text-brand transition-opacity hover:opacity-70"
            >
              Tanya via Whatsapp →
            </SmartLink>
          </div>

          {/* KOLOM 3: navigasi */}
          <div>
            <h3 className={heading}>Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-700">
              {footerLinks.map((l) => (
                <li key={l.label}>
                  <SmartLink href={l.href} external={l.external} className={link}>
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 4: kontak + ikuti kami */}
          <div>
            <h3 className={heading}>Kontak</h3>
            <a
              href={`tel:${site.phoneDisplay.replace(/\s/g, "")}`}
              className={`mt-4 inline-flex items-center gap-3 text-sm text-neutral-700 ${link}`}
            >
              <FiPhone size={18} className="text-brand" aria-hidden="true" />
              {site.phoneDisplay}
            </a>

            <h3 className={`${heading} mt-7`}>Ikuti Kami</h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full bg-mint text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-brand px-5 py-4 text-center text-xs text-white md:text-sm">
        Copyright © 2026 {site.name}. All Rights Reserved.
      </div>
    </footer>
  );
}