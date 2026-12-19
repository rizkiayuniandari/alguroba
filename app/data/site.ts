const WA_NUMBER = "6282329303131";

const ADDRESS =
  "Jl. Nias No.592, 26 Ilir D. I, Kec. Ilir Bar. I, Kota Palembang, Sumatera Selatan 30121";
const MAP_QUERY = encodeURIComponent("Al Ghuroba Store, Jl. Nias No.592, Palembang");
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

export const site = {
  name: "Al Ghuroba Store",
  address: ADDRESS,
  hours: "Setiap hari, 08.00 – 17.30 WIB",

  youtubeId: "3FxqBgSp2fA",

  shopee: "https://shopee.co.id/alghuroba.id", 
  tokopedia: "https://shopee.co.id/alghuroba.id", 

  // "Kunjungi Toko Sekarang" membuka Google Maps
  mapsLink: MAPS_LINK,
  testimonialsLink: MAPS_LINK, // TODO: tombol "Cek Testimoni Lainnya" (ganti ke ulasan Google Maps/Shopee Anda)

  phoneDisplay: "+6282329303131", // TODO: nomor telepon yang tampil di footer
  instagramHandle: "@alghuroba.id", 
  instagram: "https://www.instagram.com/alghuroba.id", 
  shopeeHandle: "alghuroba.id", 
  tokopediaHandle: "alghuroba.id", 
  mapsEmbed: `https://maps.google.com/maps?q=${MAP_QUERY}&z=16&output=embed`,
};

export const waLink = (text?: string) =>
  `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const navLinks = [
  { label: "Tentang Kami", href: "/tentang-kami", external: false },
  { label: "Whatsapp", href: waLink(), external: true },
  { label: "Shopee", href: site.shopee, external: true },
  { label: "Lokasi", href: "#lokasi", external: false },
  { label: "FAQ", href: "#faq", external: false },
];

export const footerLinks = [
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
];

export const aboutStore = {
  title: "Tentang Kami",
  paragraphs: [
    "Al Ghuroba Store adalah toko fashion muslim di Palembang, Sumatera Selatan, yang berdiri sejak 14 September 2020. Kami hadir untuk memenuhi kebutuhan masyarakat akan busana muslim pria dan anak laki-laki dengan menghadirkan beragam pilihan pakaian yang memadukan kenyamanan, fungsionalitas, dan gaya modern. Koleksi kami mencakup berbagai produk fashion muslim, mulai dari jubah, kurta, baju koko, celana sirwal, peci, hingga perlengkapan muslim lainnya. Setiap koleksi dihadirkan untuk memberikan pilihan busana yang dapat menunjang penampilan muslim dalam berbagai aktivitas, baik untuk beribadah, kegiatan sehari-hari, maupun acara khusus.",
    "Sebagai toko pakaian muslim pria di Palembang, Al Ghuroba Store berkomitmen menyediakan pilihan produk yang sesuai dengan kebutuhan dan preferensi pelanggan. Kami percaya bahwa busana muslim tidak hanya menjadi bagian dari penampilan, tetapi juga mencerminkan kenyamanan, kesederhanaan, dan identitas seorang muslim. Oleh karena itu, kami terus berupaya menghadirkan koleksi fashion muslim dengan beragam model dan pilihan yang relevan dengan perkembangan tren saat ini tanpa meninggalkan nilai-nilai berpakaian islami. Melalui pelayanan yang ramah serta kemudahan berbelanja secara langsung maupun online.",
    "Al Ghuroba Store ingin menjadi salah satu destinasi terpecaya bagi masyarakat yang mencari abju muslim pria, jubah, kurt, dan perlengkapan fashion muslim di Palembang dan sekitarnya.",
  ],
};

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
    images: [
      "/katalog-pria/Utama Jubah.jpg",
      "/katalog-pria/2 Transisi Kemko.jpg",
      "/katalog-pria/3 Kemko Closeup.jpg",
      "/katalog-pria/4 Kurta.jpg",
    ],
    message: "Halo Al Ghuroba, saya ingin tanya koleksi pria.",
    chatTemplate:
      "Assalamu'alaikum kak, saya tertarik dengan Koleksi Pria. Boleh dikirimkan katalog dan info harga terbaru? Terima kasih 🙏",
    catalogLink: "https://drive.google.com/drive/folders/16ekkXdw_iTEKbbvZqoFUBoeIhf7NXn6T?usp=sharing",
  },
  {
    title: "Koleksi Anak",
    desc: "Pakaian dan set anak dengan bahan lembut, dan nyaman untuk bergerak.",
    cta: "Tanya Koleksi Anak",
    images: [
      "/katalog-anak/Utama.jpg",
      "/katalog-anak/2.jpg",
      "/katalog-anak/3.jpg",
      "/katalog-anak/4.jpg",
      "/katalog-anak/5.jpg",
    ],
    message: "Halo Al Ghuroba, saya ingin tanya koleksi anak.",
    chatTemplate:
      "Assalamu'alaikum kak, saya tertarik dengan Koleksi Anak. Boleh minta katalog, pilihan ukuran, dan harganya? Terima kasih 🙏",
    catalogLink: "https://drive.google.com/drive/folders/1QUcrqao1a9-hr_Pm-YJVTCiZpGw28y4Y?usp=sharing",
  },
  {
    title: "Koleksi Couple",
    desc: "Satu model, dua ukuran. Cocok untuk salat berjamaah atau acara keluarga.",
    cta: "Tanya Koleksi Couple",
    // 4 foto yang berganti otomatis di kartu -> simpan di public/images/koleksi-couple/ (1.jpg sampai 4.jpg)
    images: [
      "/katalog-couple/Utama.jpg",
      "/katalog-couple/2.jpg",
      "/katalog-couple/3.jpg",
      "/katalog-couple/4.jpg",
    ],
    message: "Halo Al Ghuroba, saya ingin tanya koleksi couple.",
    chatTemplate:
      "Assalamu'alaikum kak, saya tertarik dengan Koleksi Couple Ayah dan Anak. Boleh minta katalog, pilihan model dan ukuran, serta harganya? Terima kasih 🙏",
    catalogLink: "https://drive.google.com/drive/folders/1n1Kmahsl6ua7zg7ZQ0OjllCINZueOUWL?usp=sharing",
  },
];

export const faqs = [
  { q: "Di mana lokasi toko baju muslim Al-Ghuroba store di Palembang?", a: "Al-Ghuroba store berlokasi di Jl. Nias No.592, 26 Ilir D. I, Kec. Ilir Bar. I, Kota Palembang, Sumatera Selatan 30121."},
  { q: "Jam buka Al-Ghuroba store jam berapa?", a: "Toko buka setiap hari, pukul 08.00 - 17.30 WIB. Untuk hari libur dan hari besar, cek informasi terbaru lewat WhatsApp."},
  { q: "Apa saja koleksi busana muslim yang dijual di Al Ghuroba Store?", a: "Kami menjual busana muslim untuk pria, wanita, dan anak seperti, gamis, koko, hijab, mukena, baju muslim anak, terseedia dalam ukuran (S-XXL). Cocok juga untuk baju kompak keluarga."},
  { q: "Bagaimana cara memesan baju muslim di Al-Ghuroba Store?", a: "Tanya via WhatsApp, pesan di Shopee atau Tokopedia, atau datang langsung ke toko. Stok bisa berubah sewaktu-waktu, jadi konfirmasi dulu lewat WhatsApp sebelum berkunjung." },
  { q: "Metode pembayaran apa saja yang diterima?", a: "Kami menerima (transfer bank, e-wallet, QRIS, dan tunai di toko). Pembayaran di Shopee mengikuti metode yang tersedia di aplikasi." },
  { q: " Apakah Al Ghuroba Store melayani pengiriman ke luar Palembang, dan berapa lama sampainya?", a: "Ya, pesanan dikirim dari Palembang ke seluruh Indonesia lewat (JNE, J&T, dll). Pesanan dikemas dalam (1x24 jam), dengan estimasi tiba (1-2 hari untuk Sumatera Selatan, 2-5 hari untuk luar pulau)." },
  { q: "Apakah baju bisa ditukar jika ukuran tidak pas atau barang rusak?", a: "Bisa, maksimal [x] hari setelah barang diterima, dengan syarat belum dipakai, belum dicuci, dan label masih lengkap. Jika barang rusak atau tidak sesuai, hubungi kami lewat WhatsApp dengan foto dan video unboxing." },
];
