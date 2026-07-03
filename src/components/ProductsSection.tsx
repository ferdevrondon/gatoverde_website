import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { frauncesSerif } from "@/fonts/fonts";


const whatsappBase = `https://wa.me/525527522093?text=${encodeURIComponent(
    `Miau! Gato Verde ~(=^‥^)/ \n Me gustaría conocer más sobre tu  `
  )}`;

export default function ProductsSection() {
  return (
    <section id="productos" className="py-20 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header */}
        <div className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-sm uppercase tracking-[0.2em] text-green-700">
              TIENDA NATURAL
            </span>

             <h2 className={`${frauncesSerif.className} mt-3 text-4xl md:text-5xl`}>
             Productos Naturales
            </h2>
          </div>

          <p className="max-w-sm text-neutral-500">
           Productos diseñados y personalizados para mejorar tu calidad de vida.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-10 md:grid-cols-3">
          {products.map((item) => (
            <ProductCard
              key={item.title}
              title={item.title}
              description={item.description}
              duration={item.duration}
              whatsappUrl={
                whatsappBase + encodeURIComponent(item.title)
              }
              type="product"
            />
          ))}
        </div>
      </div>
    </section>
  );
}