import CollectionCard from "@/components/ui/CollectionCard";
import Reveal from "@/components/ui/Reveal";
import WaveDivider from "@/components/ui/WaveDivider";
import { collections } from "@/app/data/site";

export default function Catalog() {
  return (
    <section id="katalog" className="relative bg-mint px-5 pb-28 pt-8 md:pb-36">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="text-sm text-brand">Katalog</p>
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">
            Koleksi Baju Muslim Pria, Anak &amp; Couple
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {collections.map((c, i) => (
            <CollectionCard key={c.title} {...c} index={i} />
          ))}
        </div>
      </div>

      <WaveDivider position="bottom" className="text-white" />
    </section>
  );
}
