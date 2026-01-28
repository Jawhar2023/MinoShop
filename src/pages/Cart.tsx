import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export default function Cart() {
  const { items, count, subtotal, tax, total, updateQuantity, removeItem } = useCart();

  const hasItems = items.length > 0;

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-20 bg-gradient-to-b from-primary-soft/40 to-background">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="text-center mb-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-mint/20 text-mint">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
              Shopping Cart
            </h1>
            <p className="text-muted-foreground">
              Review your items and proceed to checkout.
            </p>
          </div>

          {!hasItems ? (
            <div className="mx-auto max-w-3xl rounded-3xl border border-dashed border-muted bg-card/60 px-6 py-10 text-center backdrop-blur">
              <p className="text-lg text-muted-foreground mb-4">
                Your cart is empty for now.
              </p>
              <p className="text-sm text-muted-foreground mb-6">
                Browse our magical toys, baby care, and clothes to start adding products to your cart.
              </p>
              <Button asChild variant="hero" size="lg">
                <Link to="/shop">Go to Shop</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[2fr,1fr] items-start">
              {/* Items list */}
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex flex-col gap-4 rounded-3xl border bg-card px-4 py-4 shadow-soft lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-20 w-20 overflow-hidden rounded-2xl bg-muted">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-semibold text-foreground">
                          {item.product.name}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-emerald-600">
                          {item.product.price.toFixed(2)} TND
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Subtotal:{" "}
                          {(item.product.price * item.quantity).toFixed(2)} TND
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end">
                      {/* Quantity controls */}
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              Math.max(0, item.quantity - 1)
                            )
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 rounded-full"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Remove */}
                      <button
                        type="button"
                        className="inline-flex items-center justify-center text-destructive hover:text-destructive/80"
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order summary */}
              <aside className="rounded-3xl border bg-card px-6 py-6 shadow-soft">
                <h2 className="mb-4 text-lg font-heading font-semibold text-foreground">
                  Order Summary
                </h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">
                      {subtotal.toFixed(2)} TND
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tax (10%)</span>
                    <span className="font-medium">{tax.toFixed(2)} TND</span>
                  </div>
                </div>

                <div className="mt-4 border-t pt-4">
                  <div className="flex justify-between text-base font-semibold">
                    <span>Total</span>
                    <span className="text-emerald-600">
                      {total.toFixed(2)} TND
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <Button variant="hero" size="lg" className="w-full">
                    Proceed to Checkout
                  </Button>
                  <Button asChild variant="outline" size="lg" className="w-full">
                    <Link to="/shop">Continue Shopping</Link>
                  </Button>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}


