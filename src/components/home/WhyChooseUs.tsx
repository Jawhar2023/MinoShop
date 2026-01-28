import { Check, Heart, Shield, Truck } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Only the finest products for your precious ones",
  },
  {
    icon: Heart,
    title: "Unique Selection",
    description: "Hand-picked items you won't find elsewhere",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Quick and safe delivery across Tunisia",
  },
  {
    icon: Check,
    title: "Trusted by Families",
    description: "Loved by hundreds of happy parents",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              Why Choose Minoshop?
            </span>
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              A Magical Experience for Your{" "}
              <span className="text-gradient-primary">Little Stars</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              At Minoshop, we believe every child deserves the best. That's why we carefully select each product to ensure quality, safety, and endless joy.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="flex items-start gap-4 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary-soft flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-soft via-secondary-soft to-mint-soft rounded-[3rem] rotate-3" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-soft via-secondary-soft to-mint-soft rounded-[3rem] -rotate-3 opacity-50" />
            
            {/* Stats */}
            <div className="relative bg-white rounded-[2.5rem] p-8 lg:p-12 shadow-elevated">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-heading font-bold text-primary mb-2">
                    500+
                  </div>
                  <div className="text-muted-foreground">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-heading font-bold text-secondary mb-2">
                    1000+
                  </div>
                  <div className="text-muted-foreground">Happy Families</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-heading font-bold text-gold mb-2">
                    5.0
                  </div>
                  <div className="text-muted-foreground">Star Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl lg:text-5xl font-heading font-bold text-mint mb-2">
                    3+
                  </div>
                  <div className="text-muted-foreground">Years of Love</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
