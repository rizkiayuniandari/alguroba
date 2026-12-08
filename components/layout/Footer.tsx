import { FaInstagram } from "react-icons/fa";
import { FiPackage } from "react-icons/fi";
import { SiShopee } from "react-icons/si";
import { footerLinks, site } from "@/app/data/site";

const socials = [
  { label: site.instagramHandle, href: site.instagram, icon: <FaInstagram size={16} /> },
  { label: site.shopeeHandle, href: site.shopee, icon: <SiShopee size={15} /> },
  { label: site.tokopediaHandle, href: site.tokopedia, icon: <FiPackage size={16} /> },
];

export default function Footer() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-7 md:grid-cols-3 md:gap-10 md:py-8">
        <ul className="space-y-3 text-xs">
          {socials.map((s) => (
            <li key={s.href + s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 transition-opacity hover:opacity-70"
              >
                {s.icon}
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <ul className="space-y-2 text-xs">
          {footerLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-opacity hover:opacity-70">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="space-y-3 text-xs leading-relaxed">
          <p>{site.address}</p>
          <p>{site.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}