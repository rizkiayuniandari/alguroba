import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import TestiSlide from "@/components/ui/TestiSlide";
import WaveDivider from "@/components/ui/WaveDivider";
import { site, testimonials } from "@/app/data/site";

export default function Testimonials() {
  return (
    <section id="testimoni" className="relative bg-mint-soft pb-14 pt-24 md:pt-32">
      <WaveDivider position="top" className="text-white" />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <p className="text-sm text-brand">Testimoni</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            Kata mereka yang sudah <span className="text-brand">belanja</span>
          </h2>
        </Reveal>
      </div>

      <TestiSlide items={testimonials} />

      <Reveal className="mt-8 text-center">
        <Button href={site.testimonialsLink} variant="outline" small>
          Cek Testimoni Lainnya
        </Button>
      </Reveal>
    </section>
  );
}