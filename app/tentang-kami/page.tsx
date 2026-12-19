import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutStore from "@/components/sections/AboutStore";

export default function TentangKamiPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutStore />
      </main>
      <Footer />
    </>
  );
}