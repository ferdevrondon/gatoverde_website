import ProductCard from "@/components/ProductCard";
import { massages } from "@/data/massage";

import {frauncesSerif} from "@/fonts/fonts"


const whatsappBase = `https://wa.me/525527522093?text=${encodeURIComponent(
    `Miau! Gato Verde ~(=^‥^)/ \n Me gustaría reservar para:  `
  )}`;


export default function MassageSection() {
  return (
    <section id="masajes" className="py-20 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-sm uppercase tracking-[0.2em] text-green-700">
              Catálogo
            </span>

            <h2 className={`${frauncesSerif.className} mt-3 text-4xl md:text-5xl`}>
              Nuestros masajes
            </h2>
          </div>

          <p className="max-w-sm text-neutral-500">
            Cada sesión está diseñada para guiarte hacia un estado de calma profunda.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-10 md:grid-cols-3">
          {massages.map((item) => (
            <ProductCard
              key={item.title}
              title={item.title}
              description={item.description}
              duration={item.duration}
              whatsappUrl={
                whatsappBase + encodeURIComponent(item.title)
              }
              type="massage"
            />
          ))}
        </div>
      </div>
    </section>
  );
}