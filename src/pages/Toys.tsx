import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, ShoppingCart, Star, Search } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { getToys, Product } from "@/data/products";
import { useCart } from "@/hooks/use-cart";

export default function Toys() {
  const [searchTerm, setSearchTerm] = useState("");
  const allToys = getToys();

  const toys = allToys.filter((product) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="relative bg-gradient-to-br from-primary-soft via-accent-soft to-secondary-soft rounded-[2rem] p-8 lg:p-16 mb-12 overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4yIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
            <div className="relative z-10 text-center">
              <span className="text-6xl mb-4 block animate-float-slow">🧸</span>
              <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground mb-4">
                Magical Toys
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                Educational toys, plush friends, and endless fun for your little ones.
              </p>
            </div>
          </div>

          {/* Search bar */}
          <div className="mb-8 flex justify-center">
            <div className="relative w-full max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search toys by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 rounded-full bg-muted/60 border-none focus-visible:ring-primary"
              />
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {toys.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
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
    <div className="product-card group">
      <div className="relative aspect-square bg-muted/30 overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        </Link>
        {product.badge && (
          <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${
            product.badge === "Sale" ? "bg-destructive text-destructive-foreground" : 
            product.badge === "New" ? "bg-mint text-mint-foreground" : 
            product.badge === "Popular" ? "bg-secondary text-secondary-foreground" :
            "bg-gold text-gold-foreground"
          }`}>
            {product.badge}
          </span>
        )}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="glass" size="icon" onClick={handleWishlist}>
            <Heart className="w-4 h-4" />
          </Button>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Button variant="hero" className="w-full" onClick={handleAddToCart}>
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </div>
      <div className="p-5">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Toys</span>
        <h3 className="font-heading font-bold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <Star className="w-4 h-4 fill-gold text-gold" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-sm text-muted-foreground">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">{product.price} TND</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{product.originalPrice} TND</span>
          )}
        </div>
      </div>
    </div>
  );
}
