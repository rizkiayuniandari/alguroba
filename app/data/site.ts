const WA_NUMBER = "628xxxxxxxxxx";

const ADDRESS =
  "Jl. Nias No.592, 26 Ilir D. I, Kec. Ilir Bar. I, Kota Palembang, Sumatera Selatan 30121";
const MAP_QUERY = encodeURIComponent("Al Ghuroba Store, Jl. Nias No.592, Palembang");
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export const site = {
  name: "Al Ghuroba Store",
  address: ADDRESS,
  hours: "Setiap hari, 08.00 – 17.30 WIB",

  // TODO: isi ID video YouTube. Contoh: dari https://youtu.be/ABC123xyz isi "ABC123xyz".
  // Kalau dikosongkan, hero menampilkan kotak abu-abu dengan ikon play (seperti desain).
  // Link: https://www.youtube.com/watch?v=3FxqBgSp2fA  ->  ID-nya adalah bagian setelah "v="
  youtubeId: "3FxqBgSp2fA",

  shopee: "https://shopee.co.id/alghuroba.id", // TODO: ganti dengan link toko Shopee
  tokopedia: "https://www.tokopedia.com/", // TODO: ganti dengan link toko Tokopedia

  // "Kunjungi Toko Sekarang" membuka Google Maps
  mapsLink: MAPS_LINK,
  testimonialsLink: MAPS_LINK, // TODO: tombol "Cek Testimoni Lainnya" (ganti ke ulasan Google Maps/Shopee Anda)

  phoneDisplay: "+62 xxxxxx", // TODO: nomor telepon yang tampil di footer
  instagramHandle: "@alghuroba.id", // TODO
  instagram: "https://www.instagram.com/alghuroba.id", // TODO
  shopeeHandle: "alghuroba.id", // TODO
  tokopediaHandle: "alghuroba.id", // TODO
  mapsEmbed: `https://maps.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`,
};

export const waLink = (text?: string) =>
  `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const navLinks = [
  { label: "Whatsapp", href: waLink(), external: true },
  { label: "Shopee", href: site.shopee, external: true },
  { label: "Tokopedia", href: site.tokopedia, external: true },
  { label: "Tentang Kami", href: "#cara-belanja", external: false }, // TODO: arahkan ke section "Tentang Kami" jika sudah ada
  { label: "Lokasi", href: "#lokasi", external: false },
  { label: "FAQ", href: "#faq", external: false },
];

export const footerLinks = [
  { label: "Tentang Kami", href: "#cara-belanja" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

// CONTOH. Ganti dengan testimoni pelanggan yang sebenarnya.
export const testimonials = [
  { name: "Muhammad Zaky", text: "Kualitas bahan bagus dan tempatnya bersih dan nyaman" },
  { name: "Dedy Irawan", text: "Alhamdulillah.. Pertama sekali mampir barang lengkap dan harga bersahabat" },
  { name: "Muhammad Fajri", text: "Tempat nyaman dan enak, barangnya keren keren dan harga terjangkau" },
];

export const steps = [
  { title: "Pilih Kategori", desc: "Tentukan koleksi pria, wanita, atau anak yang kamu cari." },
  { title: "Hubungi Kami", desc: "Tanya via WhatsApp, pesan di Shopee, atau langsung ke toko." },
  { title: "Terima atau bawa pulang", desc: "Barang dikirim ke rumahmu, atau ambil sendiri di toko." },
];

export const collections = [
  {
    title: "Koleksi Pria",
    desc: "Koko, gamis pria, dan sarung untuk ibadah maupun acara.",
    cta: "Tanya Koleksi Pria",
    image: "/images/koleksi-pria.jpg",
    message: "Halo Al Ghuroba, saya ingin tanya koleksi pria.",
  },
  {
    title: "Koleksi Anak",
    desc: "Pakaian dan set anak dengan bahan lembut, dan nyaman untuk bergerak.",
    cta: "Tanya Koleksi Anak",
    image: "/images/koleksi-anak.jpg",
    message: "Halo Al Ghuroba, saya ingin tanya koleksi anak.",
  },
  {
    title: "Koleksi Couple",
    desc: "Satu model, dua ukuran. Cocok untuk salat berjamaah atau acara keluarga.",
    cta: "Tanya Koleksi Couple",
    image: "/images/koleksi-couple.jpg",
    message: "Halo Al Ghuroba, saya ingin tanya koleksi couple.",
  },
];

// Section FAQ tidak ada di desain, tapi menu "FAQ" butuh tujuan. Isi dan ubah sesuai toko.
export const faqs = [
  { q: "Di mana lokasi toko baju muslim Al-Ghuroba store di Palembang?", a: "Al-Ghuroba store berlokasi di Jl. Nias No.592, 26 Ilir D. I, Kec. Ilir Bar. I, Kota Palembang, Sumatera Selatan 30121."},
  { q: "Jam buka Al-Ghuroba store jam berapa?", a: "Toko buka setiap hari, pukul 08.00 - 17.30 WIB. Untuk hari libur dan hari besar, cek informasi terbaru lewat WhatsApp."},
  { q: "Apa saja koleksi busana muslim yang dijual di Al Ghuroba Store?", a: "Kami menjual busana muslim untuk pria, wanita, dan anak seperti, gamis, koko, hijab, mukena, baju muslim anak, terseedia dalam ukuran (S_XXL). Cocok juga untuk baju kompak keluarga."},
  { q: "Bagaimana cara memesan baju muslim di Al-Ghuroba Store?", a: "Tanya via WhatsApp, pesan di Shopee atau Tokopedia, atau datang langsung ke toko. Stok bisa berubah sewaktu-waktu, jadi konfirmasi dulu lewat WhatsApp sebelum berkunjung." },
  { q: "Metode pembayaran apa saja yang diterima?", a: "Kami menerima (transfer bank, e-wallet, QRIS, dan tunai di toko). Pembayaran di Shopee mengikuti metode yang tersedia di aplikasi." },
  { q: " Apakah Al Ghuroba Store melayani pengiriman ke luar Palembang, dan berapa lama sampainya?", a: "Ya, pesanan dikirim dari Palembang ke seluruh Indonesia lewat (JNE, J&T, dll). Pesanan dikemas dalam (1x24 jam), dengan estimasi tiba (1-2 hari untuk Sumatera Selatan, 2-5 hari untuk luar pulau)." },
  { q: "Apakah baju bisa ditukar jika ukuran tidak pas atau barang rusak?", a: "Bisa, maksimal [x] hari setelah barang diterima, dengan syarat belum dipakai, belum dicuci, dan label masih lengkap. Jika barang rusak atau tidak sesuai, hubungi kami lewat WhatsApp dengan foto dan video unboxing." },
];
