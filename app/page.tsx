import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import HowToShop from "@/components/sections/HowToShop";
import Catalog from "@/components/sections/Catalog";
import Location from "@/components/sections/Location";
import Testimonials from "@/components/sections/Testimonials"
import Faq from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowToShop />
        <Catalog />
        <Location />
        <Testimonials />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
