import Image from "next/image";
import { Expand } from "lucide-react";
import type { GalleryItem } from "@/types";

interface GalleryCardProps {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
}

export default function GalleryCard({ item, onOpen }: GalleryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative text-left bg-brand-charcoal border border-outline/40 rounded-md overflow-hidden flex flex-col w-full h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-inverse-primary hover:border-brand-red hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(0,0,0,0.35)] transition-all duration-300 ease-out cursor-pointer"
      aria-label={`${item.title} — ${item.categoryLabel}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-charcoal">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
          referrerPolicy="no-referrer"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/80 via-brand-charcoal/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 ease-out w-11 h-11 rounded-full bg-surface-container-lowest/95 text-on-surface flex items-center justify-center shadow-lg">
            <Expand className="w-4 h-4 text-brand-red" />
          </span>
        </div>
      </div>

      <div className="p-3.5 flex flex-col gap-1 border-t border-outline/30 bg-[#1F2429] transition-colors duration-200 group-hover:bg-[#252B31]">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-inverse-primary">
          {item.categoryLabel}
        </span>
        <span className="font-headline text-sm font-semibold text-inverse-on-surface leading-snug transition-colors duration-200 group-hover:text-white">
          {item.title}
        </span>
      </div>
    </button>
  );
}
