import Reveal from "@/components/ui/Reveal";
import StepCard from "@/components/ui/StepCard";
import WaveDivider from "@/components/ui/WaveDivider";
import { steps } from "@/app/data/site";

export default function HowToShop() {
  return (
    <section id="cara-belanja" className="relative bg-mint px-5 pb-16 pt-24 md:pt-32">
      <WaveDivider position="top" className="text-white" />

      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="text-sm text-brand">Cara Belanja</p>
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">Mudah - Hanya 3 Cara</h2>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <StepCard key={s.title} number={i + 1} title={s.title} desc={s.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
