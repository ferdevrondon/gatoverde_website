import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import { frauncesSerif } from "@/fonts/fonts";

export default function HeroSection() {
  return (
    <section id='hero' className='relative'>
      <div className='mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 md:grid-cols-2 md:items-center md:pb-28 md:pt-24'>
        {/* Content */}
        <div>
          <span className='text-sm uppercase tracking-[0.2em] text-green-700'>
            Bienestar · Naturaleza · Equilibrio
          </span>

          <h1 className={`${frauncesSerif.className} mt-4 text-5xl leading-[1.05] font-light md:text-7xl`}>
            Gato <span className='italic text-[#329450]'>Verde</span>
          </h1>

          <p className='mt-5 text-lg text-neutral-700 md:text-xl'>
            Bienestar natural para tu cuerpo y mente.
          </p>

          <p className='mt-3 max-w-md text-neutral-500'>
            Descubre nuestros masajes terapéuticos y productos naturales
            diseñados para ayudarte a sentirte mejor cada día.
          </p>

          <div className='mt-8 flex flex-wrap gap-3'>
            <WhatsAppButton href='https://wa.me/5215527522093?text=Hola%2C%20quiero%20reservar%20una%20sesi%C3%B3n%20de%20masaje' />

            <a
              href='#masajes'
              className='rounded-full border border-neutral-300 px-6 py-3 font-extrabold transition hover:bg-green-950 hover:text-white'>
              Ver catálogo
            </a>
          </div>
        </div>

        {/* Image */}
        <div className='relative'>
          <div className='absolute -inset-4 rounded-4xl bg-green-300/20 blur-3xl' />

        <Image
        src={'/img/product_main.jpg'}
        width={420}
        height={420}
        alt="product"
        className='relative aspect-4/5 w-full rounded-4xl object-cover shadow-2xl'
        />
          <div className='absolute -bottom-6 -left-6 hidden rounded-2xl bg-white px-5 py-4 shadow-xl sm:block'>
            <p className='text-xs text-neutral-500'>Sesiones desde</p>

            <p className='text-2xl font-semibold text-green-700'>60 min</p>
          </div>
        </div>
      </div>
    </section>
  );
}
