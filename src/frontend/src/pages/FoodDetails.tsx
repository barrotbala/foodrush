import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { foodItems, mockReviews, restaurants } from "@/data/mockData";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function FoodDetails() {
  const { id } = useParams({ from: "/food/$id" });
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  const item = foodItems.find((f) => f.id === id);
  const restaurant = item
    ? restaurants.find((r) => r.id === item.restaurantId)
    : null;

  if (!item) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground">Item not found.</p>
        <Link to="/">
          <Button className="mt-4">Back to Home</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addItem(item);
    toast.success(`${qty}x ${item.name} added to cart!`);
  };

  return (
    <main className="fade-in max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="img-zoom-wrap rounded-2xl overflow-hidden shadow-card h-72 md:h-auto">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <div className="mb-2">
            <span className="text-xs font-medium uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-full">
              {item.category}
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold mt-3 mb-2">
            {item.name}
          </h1>
          {restaurant && (
            <p className="text-muted-foreground text-sm mb-3">
              by {restaurant.name}
            </p>
          )}

          <div className="flex items-center gap-3 mb-4">
            <span className="flex items-center gap-1 font-medium">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              {item.rating.toFixed(1)}
            </span>
            <span className="text-2xl font-bold text-primary font-display">
              ₹{item.price}
            </span>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6">
            {item.description}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium">Quantity:</span>
            <div className="flex items-center gap-3 border border-border rounded-xl overflow-hidden">
              <button
                type="button"
                data-ocid="food.qty_decrement.button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 hover:bg-secondary transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-2 font-bold text-lg min-w-[2rem] text-center">
                {qty}
              </span>
              <button
                type="button"
                data-ocid="food.qty_increment.button"
                onClick={() => setQty((q) => q + 1)}
                className="px-3 py-2 hover:bg-secondary transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <Button
            data-ocid="food.add_button"
            size="lg"
            className="rounded-xl font-bold text-base bg-primary hover:bg-primary/90"
            onClick={handleAddToCart}
          >
            Add to Cart — ₹{item.price * qty}
          </Button>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold mb-5">
          Customer Reviews
        </h2>
        <div className="space-y-4">
          {mockReviews.map((rev) => (
            <div key={rev.id} className="bg-card rounded-xl p-4 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">{rev.author}</span>
                <span className="text-xs text-muted-foreground">
                  {rev.date}
                </span>
              </div>
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={`star-${rev.id}-${i}`}
                    className={`w-4 h-4 ${i < rev.rating ? "fill-amber-400 text-amber-400" : "text-border"}`}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
