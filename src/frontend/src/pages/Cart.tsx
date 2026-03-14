import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import { Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

const DELIVERY_FEE = 40;

export function Cart() {
  const { items, removeItem, updateQty, subtotal } = useCart();
  const navigate = useNavigate();
  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 fade-in">
      <h1 className="font-display text-3xl font-bold mb-8">Your Cart 🛒</h1>

      {items.length === 0 ? (
        <div
          data-ocid="cart.empty_state"
          className="text-center py-20 bg-card rounded-2xl shadow-card"
        >
          <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h2 className="font-display text-xl font-semibold mb-2">
            Your cart is empty
          </h2>
          <p className="text-muted-foreground text-sm mb-6">
            Add some delicious items to get started
          </p>
          <Link to="/">
            <Button className="rounded-xl">Browse Menu</Button>
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-3">
            {items.map((item, idx) => (
              <div
                key={item.id}
                data-ocid={`cart.item.${idx + 1}`}
                className="flex items-center gap-4 bg-card rounded-2xl p-4 shadow-card"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm mb-0.5 truncate">
                    {item.name}
                  </h3>
                  <p className="text-primary font-bold">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, -1)}
                    className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="font-bold w-6 text-center">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, 1)}
                    className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <p className="font-bold text-sm w-16 text-right">
                  ₹{item.price * item.qty}
                </p>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="text-destructive hover:text-destructive/70 transition-colors ml-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-card rounded-2xl p-5 shadow-card h-fit sticky top-20">
            <h2 className="font-display font-semibold text-lg mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="font-medium">₹{DELIVERY_FEE}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-base">
                <span>Total</span>
                <span className="text-primary">₹{total}</span>
              </div>
            </div>
            <Button
              data-ocid="cart.checkout_button"
              className="w-full mt-5 rounded-xl font-bold"
              size="lg"
              onClick={() => navigate({ to: "/payment" })}
            >
              Proceed to Payment →
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              🔒 Secure checkout
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
