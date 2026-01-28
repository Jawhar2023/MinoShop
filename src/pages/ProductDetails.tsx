import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, Star, Minus, Plus, ArrowLeft, Truck, Shield, RefreshCcw, Quote } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { getProductById, getRelatedProducts, Product } from "@/data/products";
import { useCart } from "@/hooks/use-cart";

const productReviews = [
  { id: 1, name: "Sarah M.", rating: 5, text: "Amazing quality! My kids love it.", date: "1 week ago" },
  { id: 2, name: "Ahmed K.", rating: 5, text: "Exactly as described, fast delivery.", date: "2 weeks ago" },
  { id: 3, name: "Fatima B.", rating: 4, text: "Great product, would buy again.", date: "3 weeks ago" },
];

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  const product = getProductById(id || "1");
  
  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <Link to="/shop" className="text-primary hover:underline">Back to Shop</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const relatedProducts = getRelatedProducts(product, 5);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to Cart! 🛒",
      description: `${quantity}x ${product.name} added to your cart.`,
    });
  };

  const handleWishlist = () => {
    toast({
      title: "Added to Wishlist! ❤️",
      description: `${product.name} saved to your wishlist.`,
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <Link to="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>

          {/* Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Image */}
            <div className="relative aspect-square bg-gradient-to-br from-primary-soft to-secondary-soft rounded-[2rem] overflow-hidden group">
              {product.badge && (
                <span className={`absolute top-6 left-6 z-10 px-4 py-2 rounded-full text-sm font-semibold ${
                  product.badge === "Sale" ? "bg-destructive text-destructive-foreground" : 
                  product.badge === "New" ? "bg-mint text-mint-foreground" : 
                  "bg-gold text-gold-foreground"
                }`}>
                  {product.badge}
                </span>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Info */}
            <div className="flex flex-col">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
                {product.category.replace("-", " ")}
              </span>
              <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-muted"}`} />
                  ))}
                </div>
                <span className="font-semibold">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-4xl font-bold text-foreground">{product.price} TND</span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">{product.originalPrice} TND</span>
                )}
                {product.originalPrice && (
                  <span className="bg-destructive/10 text-destructive px-3 py-1 rounded-full text-sm font-semibold">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="font-semibold">Quantity:</span>
                <div className="flex items-center gap-2">
                  <Button variant="glass" size="icon" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                  <Button variant="glass" size="icon" onClick={() => setQuantity(quantity + 1)}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-8">
                <Button variant="hero" size="xl" className="flex-1" onClick={handleAddToCart}>
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button variant="glass" size="xl" onClick={handleWishlist}>
                  <Heart className="w-5 h-5" />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div className="text-center">
                  <Truck className="w-6 h-6 text-primary mx-auto mb-2" />
                  <span className="text-sm text-muted-foreground">Fast Delivery</span>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
                  <span className="text-sm text-muted-foreground">Quality Guarantee</span>
                </div>
                <div className="text-center">
                  <RefreshCcw className="w-6 h-6 text-primary mx-auto mb-2" />
                  <span className="text-sm text-muted-foreground">Easy Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Reviews */}
          <div className="mb-20">
            <h2 className="text-2xl font-heading font-bold text-foreground mb-8">
              Customer Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {productReviews.map((review) => (
                <div key={review.id} className="bg-white rounded-2xl p-6 shadow-soft">
                  <Quote className="w-8 h-8 text-primary/20 mb-3" />
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4">"{review.text}"</p>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{review.name}</span>
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-8">
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast({
      title: "Added to Cart! 🛒",
      description: `${product.name} added to your cart.`,
    });
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card group block">
      <div className="relative aspect-square bg-muted/30 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        {product.badge && (
          <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${
            product.badge === "Sale" ? "bg-destructive text-destructive-foreground" : 
            product.badge === "New" ? "bg-mint text-mint-foreground" : 
            "bg-gold text-gold-foreground"
          }`}>
            {product.badge}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button variant="hero" size="sm" className="w-full" onClick={handleQuickAdd}>
            <ShoppingCart className="w-3 h-3" />
            Add
          </Button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 my-1">
          <Star className="w-3 h-3 fill-gold text-gold" />
          <span className="text-xs font-medium">{product.rating}</span>
        </div>
        <span className="text-sm font-bold">{product.price} TND</span>
      </div>
    </Link>
  );
}
