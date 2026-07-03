import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";
import { frauncesSerif } from "@/fonts/fonts";

interface ProductCardProps {
  title: string;
  description: string;
  duration: string;
  image?: string;
  whatsappUrl: string;
  type: "massage" | "product";
}

export default function ProductCard({
  title,
  description,
  duration,
  image,
  whatsappUrl,
  type,
}: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-2xl">
      {image && (
        <div className="aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt={title}
            width={1024}
            height={768}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className={`line-clamp-2 min-w-0 text-xl font-medium ${frauncesSerif.className}`}>{title}</h3>
{/* 
          {type === "massage" ? (
            <span className="shrink-0 rounded-full bg-[#77b868]/20 px-3 py-1 text-xs text-[#244d2e]">
              {duration}
            </span>
          ) : (
            <span className="shrink-0 text-sm font-bold text-neutral-800">
              {duration}
            </span>
          )} */}
        </div>

        <p className="mt-3 line-clamp-3 flex-1 text-sm text-neutral-600">
          {description}
        </p>

        <div className="mt-5">
          <WhatsAppButton
            href={whatsappUrl}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-green-600 bg-green-600/10 px-4 py-3 text-sm font-medium text-green-700 transition hover:bg-green-600 hover:text-white"
          />
        </div>
      </div>
    </article>
  );
}
