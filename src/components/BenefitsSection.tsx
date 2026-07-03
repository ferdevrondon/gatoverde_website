import { frauncesSerif } from "@/fonts/fonts";

const benefits = [
  {
    icon: "🌿",
    title: "Ingredientes naturales",
    description: "Seleccionados con criterio botánico.",
  },
  {
    icon: "✋",
    title: "Atención personalizada",
    description: "Cada sesión adaptada a tu cuerpo.",
  },
  {
    icon: "🌱",
    title: "Productos seleccionados",
    description: "Marcas y formulaciones de confianza.",
  },
  {
    icon: "🧘",
    title: "Bienestar integral",
    description: "Cuerpo, mente y descanso en equilibrio.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="text-sm uppercase tracking-[0.2em] text-green-700">
            Por qué Gato Verde
          </span>

          <h2 className={`mt-3 text-4xl md:text-5xl ${frauncesSerif.className}`}>
            Beneficios
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-neutral-200 bg-white p-7 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-green-50 text-2xl">
                {item.icon}
              </div>

              <h3 className={`mt-5 text-lg font-medium ${frauncesSerif.className}`}>
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-neutral-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}