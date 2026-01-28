import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { allProducts, Product } from "@/data/products";
import { useCart } from "@/hooks/use-cart";

// Get 6 featured products
const featuredProducts = allProducts.slice(0, 6);

export function FeaturedProducts() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white/50 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 lg:mb-16">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2 block">
              Most Loved Products
            </span>
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-primary font-medium hover:underline mt-4 lg:mt-0"
          >
            View All Products →
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast({
      title: "Added to Cart! 🛒",
      description: `${product.name} added to your cart.`,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast({
      title: "Added to Wishlist! ❤️",
      description: `${product.name} saved to your wishlist.`,
    });
  };

  return (
    <div
      className="product-card group"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-muted/30 overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        
        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
            product.badge === "Sale" 
              ? "bg-destructive text-destructive-foreground" 
              : product.badge === "New"
              ? "bg-mint text-mint-foreground"
              : product.badge === "Popular"
              ? "bg-secondary text-secondary-foreground"
              : "bg-gold text-gold-foreground"
          }`}>
            {product.badge}
          </span>
        )}

        {/* Quick Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          <Button variant="glass" size="icon" className="w-10 h-10" onClick={handleWishlist}>
            <Heart className="w-4 h-4" />
          </Button>
        </div>

        {/* Add to Cart Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button variant="hero" className="w-full" size="default" onClick={handleAddToCart}>
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {product.category.replace("-", " ")}
        </span>

        {/* Name */}
        <h3 className="font-heading font-bold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors duration-300">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold text-gold" />
            <span className="text-sm font-medium text-foreground">{product.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-foreground">{product.price} TND</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {product.originalPrice} TND
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
