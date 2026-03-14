import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export function OrderSuccess() {
  const orderNum = `FR${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <main className="fade-in max-w-md mx-auto px-4 py-16 text-center">
      <div className="animate-checkmark inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 mb-6">
        <svg
          viewBox="0 0 52 52"
          className="w-12 h-12"
          fill="none"
          aria-label="Order confirmed"
        >
          <title>Order confirmed</title>
          <circle
            cx="26"
            cy="26"
            r="25"
            stroke="#22c55e"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M14 27l8 8 16-18"
            stroke="#22c55e"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h1 className="font-display text-3xl font-bold mb-3">Order Placed! 🎉</h1>
      <p className="text-muted-foreground mb-2">
        Your order has been placed successfully!
      </p>
      <p className="text-sm font-medium text-primary mb-8">Order #{orderNum}</p>

      <div className="bg-card rounded-2xl p-5 shadow-card mb-6 text-left">
        <p className="text-sm text-muted-foreground mb-1">
          Estimated delivery time
        </p>
        <p className="font-bold text-lg">30 – 45 minutes 🚴</p>
        <p className="text-sm text-muted-foreground mt-3">
          We'll notify you when your order is on its way!
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <Button
          data-ocid="order.success.track_button"
          variant="outline"
          size="lg"
          className="rounded-xl font-semibold"
        >
          📍 Track Order
        </Button>
        <Link to="/">
          <Button
            data-ocid="order.success.home_button"
            size="lg"
            className="w-full rounded-xl font-semibold"
          >
            Back to Home
          </Button>
        </Link>
      </div>
    </main>
  );
}
