import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

// Hero images
import teddyBear from "@/assets/hero/teddy-bear.png";
import stackingBlocks from "@/assets/hero/stacking-blocks.png";
import babyOnesie from "@/assets/hero/baby-onesie.png";
import toyTrain from "@/assets/hero/toy-train.png";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary-soft/30 to-secondary-soft/30" />
      
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating toys */}
        <div className="absolute top-24 left-[10%] w-48 h-48 lg:w-64 lg:h-64 animate-float-slow">
          <div className="relative w-full h-full rounded-3xl bg-primary-soft p-4 shadow-card">
            <img
              src={teddyBear}
              alt="Teddy Bear"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="absolute top-32 right-[8%] w-40 h-40 lg:w-56 lg:h-56 animate-float-medium" style={{ animationDelay: "1s" }}>
          <div className="relative w-full h-full rounded-3xl bg-secondary-soft p-4 shadow-card">
            <img
              src={stackingBlocks}
              alt="Stacking Blocks"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="absolute bottom-32 left-[12%] w-36 h-36 lg:w-52 lg:h-52 animate-float-medium" style={{ animationDelay: "2s" }}>
          <div className="relative w-full h-full rounded-3xl bg-mint-soft p-4 shadow-card">
            <img
              src={babyOnesie}
              alt="Baby Onesie"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        <div className="absolute bottom-24 right-[10%] w-44 h-44 lg:w-60 lg:h-60 animate-float-slow" style={{ animationDelay: "0.5s" }}>
          <div className="relative w-full h-full rounded-3xl bg-primary-soft p-4 shadow-card">
            <img
              src={toyTrain}
              alt="Toy Train"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl">
        {/* Badge */}
        <div className="hero-badge mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          <span>The Happiest Shop on Earth</span>
          <span>❤️</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Welcome to Your{" "}
          <span className="text-gradient-primary">Child's Happy Place</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
          Discover magical toys, adorable clothes, and everything your little one deserves. Because every child's smile is priceless. ✨
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          <Button asChild variant="hero" size="lg">
            <Link to="/shop">
              <Sparkles className="w-5 h-5" />
              Explore the Magic
            </Link>
          </Button>
          <Button asChild variant="heroOutline" size="lg">
            <Link to="/shop">View Collection</Link>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
}
