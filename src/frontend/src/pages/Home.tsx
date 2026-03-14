import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { categories, foodItems, restaurants } from "@/data/mockData";
import type { FoodItem } from "@/data/mockData";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Clock, Star } from "lucide-react";
import { toast } from "sonner";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1 text-sm font-medium">
      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
      {rating.toFixed(1)}
    </span>
  );
}

export function Home() {
  const { addItem } = useCart();

  const handleAdd = (item: FoodItem) => {
    addItem(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <main className="fade-in">
      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.22 0.06 38) 0%, oklch(0.55 0.21 40) 50%, oklch(0.72 0.18 50) 100%)",
          minHeight: "420px",
        }}
      >
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
          style={{ background: "oklch(0.9 0.1 55)" }}
        />
        <div
          className="absolute -bottom-10 left-1/3 w-60 h-60 rounded-full opacity-10"
          style={{ background: "oklch(0.8 0.15 45)" }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col items-start gap-6">
          <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
            🎉 Free delivery on orders above ₹299
          </Badge>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-2xl">
            Delicious Food Delivered To Your Doorstep
          </h1>
          <p className="text-white/80 text-lg max-w-md">
            Order from the best restaurants in your city. Fresh, fast, and
            always satisfying.
          </p>
          <Link to="/" data-ocid="home.hero.primary_button">
            <Button
              size="lg"
              className="bg-white text-primary font-bold hover:bg-white/90 hover:scale-105 active:scale-100 transition-all duration-200 rounded-full px-8 shadow-lg"
            >
              Order Now 🍽️
            </Button>
          </Link>

          <div className="flex gap-8 mt-4">
            {[
              { val: "500+", label: "Restaurants" },
              { val: "50K+", label: "Happy Customers" },
              { val: "30 min", label: "Avg. Delivery" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-white font-display font-bold text-xl">
                  {s.val}
                </div>
                <div className="text-white/60 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 py-10"
        data-ocid="home.categories.section"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">
            What's on your mind?
          </h2>
          <button
            type="button"
            className="flex items-center gap-1 text-sm text-primary font-medium hover:gap-2 transition-all"
          >
            See all <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              className="flex-shrink-0 flex flex-col items-center gap-2 group"
            >
              <div
                className={`w-20 h-20 ${cat.color} rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300 shadow-card`}
              >
                {cat.emoji}
              </div>
              <span className="text-xs font-medium text-foreground/80 whitespace-nowrap">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Top Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">
            🔥 Top Sellers
          </h2>
          <span className="text-sm text-muted-foreground">Trending today</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {foodItems.map((item) => (
            <div
              key={item.id}
              className="bg-card rounded-2xl shadow-card food-card-hover overflow-hidden"
            >
              <Link to="/food/$id" params={{ id: item.id }}>
                <div className="img-zoom-wrap h-44">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </Link>
              <div className="p-4">
                <Link to="/food/$id" params={{ id: item.id }}>
                  <h3 className="font-semibold text-base mb-0.5 hover:text-primary transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-xs text-muted-foreground mb-2">
                  {restaurants.find((r) => r.id === item.restaurantId)?.name}
                </p>
                <div className="flex items-center justify-between">
                  <StarRating rating={item.rating} />
                  <span className="font-bold text-primary">₹{item.price}</span>
                </div>
                <Button
                  size="sm"
                  className="w-full mt-3 rounded-xl font-semibold bg-primary hover:bg-primary/90"
                  onClick={() => handleAdd(item)}
                >
                  + Add to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurants */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-16"
        data-ocid="home.restaurants.section"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">
            🏪 Top Restaurants
          </h2>
          <span className="text-sm text-muted-foreground">
            {restaurants.length} places nearby
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {restaurants.map((rest) => (
            <div
              key={rest.id}
              className="bg-card rounded-2xl shadow-card food-card-hover overflow-hidden"
            >
              <div className="img-zoom-wrap h-44">
                <img
                  src={rest.image}
                  alt={rest.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-1">{rest.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {rest.cuisine}
                </p>
                <div className="flex items-center gap-3 text-sm">
                  <StarRating rating={rest.rating} />
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" /> {rest.deliveryTime}
                  </span>
                  <span className="text-muted-foreground">
                    ₹{rest.priceForTwo} for two
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
