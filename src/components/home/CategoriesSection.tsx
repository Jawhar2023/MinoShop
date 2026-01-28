import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Product images for categories
import unicornToy from "@/assets/products/unicorn-toy.jpg";
import babyCare from "@/assets/products/baby-care.jpg";
import babyClothes from "@/assets/products/baby-clothes.jpg";

const categories = [
  {
    name: "Toys",
    description: "Educational, plush & fun toys",
    image: unicornToy,
    path: "/toys",
    bgColor: "bg-primary-soft",
    hoverColor: "hover:shadow-glow-pink",
  },
  {
    name: "Baby Care",
    description: "Premium care essentials",
    image: babyCare,
    path: "/baby-care",
    bgColor: "bg-secondary-soft",
    hoverColor: "hover:shadow-glow-blue",
  },
  {
    name: "Clothes",
    description: "Adorable outfits for all ages",
    image: babyClothes,
    path: "/clothes",
    bgColor: "bg-mint-soft",
    hoverColor: "hover:shadow-glow-blue",
  },
];

export function CategoriesSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
            Shop by Category
          </span>
          <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground mb-4">
            Explore Our Collections
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Find the perfect items for your little ones in our carefully curated categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={category.path}
              className={`category-card group ${category.bgColor} ${category.hoverColor}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[4/5] relative p-6 flex flex-col">
                {/* Image Container */}
                <div className="flex-1 flex items-center justify-center mb-6">
                  <div className="relative w-full h-full max-w-xs">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3"
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className="text-center">
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-2 flex items-center justify-center gap-2">
                    {category.name}
                    <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {category.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
