import { Quote, Star } from "lucide-react";
import type { TestimonialItem } from "@/types";

interface ReviewCardProps {
  review: TestimonialItem;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="relative bg-surface-container-low border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-5 h-full transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand-red/50 hover:shadow-[0_12px_26px_rgba(24,28,32,0.08)]">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <Quote
            className="w-7 h-7 text-brand-red shrink-0 rotate-180"
            aria-hidden="true"
          />
          <div
            className="flex items-center gap-0.5"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="w-4 h-4 text-amber-accent fill-amber-accent"
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        <blockquote className="text-[15px] text-on-surface leading-relaxed">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="flex items-center gap-3 pt-4 border-t border-outline-variant/60">
        <div
          className="w-10 h-10 rounded-full bg-brand-charcoal text-inverse-on-surface font-headline font-bold text-xs flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          {review.initials}
        </div>
        <div className="flex flex-col">
          <cite className="not-italic font-headline text-sm font-bold text-on-surface">
            {review.name}
          </cite>
          <div
            className="flex items-center gap-0.5 mt-0.5"
            aria-hidden="true"
          >
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="w-3 h-3 text-amber-accent fill-amber-accent"
              />
            ))}
          </div>
        </div>
      </footer>
    </article>
  );
}
