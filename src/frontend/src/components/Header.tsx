import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import { Link } from "@tanstack/react-router";
import { MapPin, Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";

export function Header() {
  const { totalItems } = useCart();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 group"
            data-ocid="header.logo.link"
          >
            <span className="text-2xl">🍔</span>
            <span className="font-display text-xl font-bold text-primary">
              FoodRush
            </span>
          </Link>

          {/* Location */}
          <button
            type="button"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-primary transition-colors shrink-0 ml-2 border border-border rounded-full px-3 py-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span className="max-w-[100px] truncate">Mumbai, MH</span>
          </button>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-md hidden md:block"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                data-ocid="header.search_input"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for food, restaurants…"
                className="pl-9 bg-secondary border-0 focus-visible:ring-primary/30 rounded-full text-sm"
              />
            </div>
          </form>

          <div className="flex items-center gap-2 ml-auto">
            <Link
              to="/"
              className="hidden sm:inline-flex text-sm font-medium text-foreground/70 hover:text-primary transition-colors px-2 py-1"
            >
              Home
            </Link>

            <Link to="/profile" data-ocid="header.profile_button">
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="w-5 h-5" />
              </Button>
            </Link>

            <Link to="/cart" data-ocid="header.cart_button">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full relative"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary text-primary-foreground rounded-full">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
