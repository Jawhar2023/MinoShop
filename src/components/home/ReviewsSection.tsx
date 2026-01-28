import { Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    id: 1,
    name: "Fatima Ben Salem",
    avatar: "F",
    rating: 5,
    text: "Très bonne qualité! My daughter loves her new doll set. The staff was so helpful and patient. Definitely coming back!",
    date: "2 weeks ago",
  },
  {
    id: 2,
    name: "Ahmed Khelifi",
    avatar: "A",
    rating: 5,
    text: "Magnifique boutique, des articles uniques à des prix raisonnables. Found the perfect birthday gift for my son!",
    date: "1 month ago",
  },
  {
    id: 3,
    name: "Sarah Mansour",
    avatar: "S",
    rating: 5,
    text: "Best baby shop in M'saken! Great selection of baby clothes and care products. Everything is high quality and reasonably priced.",
    date: "3 weeks ago",
  },
];

export function ReviewsSection() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-primary-soft/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 max-w-2xl mx-auto">
          <span className="inline-flex items-center rounded-full bg-primary-soft px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary mb-4">
            Google Reviews
          </span>
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground mb-3">
            Parents love Minoshop
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-gold text-gold" />
            ))}
            <span className="text-2xl font-bold text-foreground ml-2">5.0</span>
          </div>
          <p className="text-muted-foreground">
            Average rating based on recent Google reviews from families in M&apos;saken.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className="review-card group hover:-translate-y-2 transition-all duration-500"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                  {review.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mx-auto max-w-xl rounded-3xl border border-primary-soft bg-white/70 px-6 py-6 text-center shadow-soft backdrop-blur">
          <p className="text-muted-foreground mb-4">
            Had a lovely visit at Minoshop?{" "}
            <span className="font-semibold text-foreground">Share your experience on Google</span>{" "}
            so more parents can discover us.
          </p>
          <Button asChild variant="hero" size="lg" className="w-full sm:w-auto">
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJ9xGnYQD1_RIRGlh8-cwAtWY"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Star className="w-5 h-5" />
              Leave a Google Review
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
