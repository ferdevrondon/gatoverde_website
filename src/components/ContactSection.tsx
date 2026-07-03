import WhatsAppButton from "@/components/WhatsAppButton";
import { frauncesSerif } from "@/fonts/fonts";

export default function ContactSection() {
  return (
    <section id="contacto" className="py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        
        {/* Left content */}
        <div>
          <span className="text-sm uppercase tracking-[0.2em] text-green-700">
            Contacto
          </span>

          <h2 className={`${frauncesSerif.className} mt-3 text-4xl md:text-5xl`}>
            Hablemos
          </h2>

          <p className="mt-4 max-w-md text-neutral-500">
            Reserva tu sesión, pide un producto o cuéntanos cómo podemos acompañarte en tu bienestar.
          </p>

          {/* Info list */}
          <ul className="mt-8 space-y-4">
            
            {/* WhatsApp */}
            <li className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700">
                <span>📱</span>
              </div>

              <div>
                <p className="font-medium">WhatsApp</p>
                <a
                  href="https://wa.me/5215527522093?text=Hola%20Gato%20Verde"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 transition hover:text-green-700"
                >
                  +52 55 2752 2093
                </a>
              </div>
            </li>

            {/* Instagram */}
            <li className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700">
                <span>📷</span>
              </div>

              <div>
                <p className="font-medium">Instagram</p>
                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-500 transition hover:text-green-700"
                >
                  @miaugatoverde
                </a>
              </div>
            </li>

            {/* Schedule */}
            <li className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-green-50 text-green-700">
                <span>🕐</span>
              </div>

              <div>
                <p className="font-medium">Horario</p>
                <p className="text-neutral-500">
                  Lun – Sáb · 9:00 a 20:00
                </p>
              </div>
            </li>

          </ul>

          {/* CTA */}
          <div className="mt-8">
            <WhatsAppButton href="https://wa.me/5215527522093?text=Hola%20Gato%20Verde%2C%20quiero%20agendar">
              Escribir por WhatsApp
            </WhatsAppButton>
          </div>
        </div>

        {/* Map */}
        <div className="min-h-90 overflow-hidden rounded-3xl shadow-lg bg-[#F5F1E8]">
          <iframe
            title="Mapa"
           src="https://www.openstreetmap.org/export/embed.html?bbox=-99.14369076490404%2C19.438359852710718%2C-99.14079397916795%2C19.440610934813805&amp;layer=mapnik&amp;marker=19.43948595000943%2C-99.14224230000002"
            className="h-full w-full min-h-90 border-0"
            loading="lazy"
          />

          
        </div>


      </div>
    </section>
  );
}