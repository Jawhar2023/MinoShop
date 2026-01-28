import { Star } from "lucide-react";

const reviews = [
  {
    name: "Fatima B.",
    text: "Très bonne qualité! My kids love everything we bought.",
    rating: 5,
  },
  {
    name: "Ahmed M.",
    text: "Magnifique boutique, des articles uniques à des prix raisonnables.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    text: "Best baby shop in M'saken! The staff is so helpful.",
    rating: 5,
  },
];

export function TrustSection() {
  return (
    <section className="py-16 bg-white/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {/* Rating Display */}
          <div className="flex items-center gap-4">
            <div className="text-5xl lg:text-6xl font-heading font-bold text-foreground">
              5.0
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">Based on Google Reviews</span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-16 bg-border" />

          {/* Quick Reviews */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {reviews.map((review, i) => (
              <div key={i} className="bg-white rounded-full px-4 py-2 shadow-soft flex items-center gap-2">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span className="text-sm font-medium text-foreground">{review.text.slice(0, 30)}...</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJ9xGnYQD1_RIRGlh8-cwAtWY"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium text-sm hover:underline whitespace-nowrap"
          >
            Leave a Review →
          </a>
        </div>

        <p className="text-center text-muted-foreground mt-6 font-medium">
          💕 Loved by parents in M'saken
        </p>
      </div>
    </section>
  );
}
