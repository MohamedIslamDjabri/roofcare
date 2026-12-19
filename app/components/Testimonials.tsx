import { Star } from "lucide-react";
import SectionHeading from "@/Components/SectionHeading";
import ReviewCard from "@/Components/ReviewCard";
import MotionReveal, {
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-16 lg:py-20 bg-surface-container-lowest border-b border-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <MotionReveal className="flex flex-col items-center gap-4">
          <SectionHeading
            eyebrow={siteData.testimonialsSection.eyebrow}
            title={siteData.testimonialsSection.title}
            description={siteData.testimonialsSection.description}
            align="center"
            tone="light"
            showRuleLines
          />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-sm font-semibold text-on-surface">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-4 h-4 text-amber-accent fill-amber-accent"
                />
              ))}
            </div>
            <span className="tabular-nums">
              {siteData.testimonialsSection.platformLabel} •{" "}
              {siteData.testimonialsSection.eyebrow}
            </span>
          </div>
        </MotionReveal>

        <MotionStagger
          staggerDelay={0.09}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {siteData.testimonialsSection.items.map((review) => (
            <MotionItem key={review.id} distance={20}>
              <ReviewCard review={review} />
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}
