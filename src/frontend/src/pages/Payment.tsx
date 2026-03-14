import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "@tanstack/react-router";
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  Smartphone,
} from "lucide-react";
import { useState } from "react";

type Method = "credit" | "debit" | "upi" | "cod";
type PayStep = "idle" | "processing" | "confirming" | "success";

const DELIVERY_FEE = 40;

export function Payment() {
  const [method, setMethod] = useState<Method>("credit");
  const [step, setStep] = useState<PayStep>("idle");
  const [progress, setProgress] = useState(0);
  const { subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const total = subtotal + DELIVERY_FEE;

  const handlePay = async () => {
    setStep("processing");
    await delay(1500);
    setStep("confirming");
    for (let i = 0; i <= 100; i += 10) {
      setProgress(i);
      await delay(80);
    }
    setStep("success");
    await delay(1200);
    clearCart();
    navigate({ to: "/order-success" });
  };

  return (
    <main className="fade-in max-w-lg mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl font-bold mb-8">Payment 💳</h1>

      {step !== "idle" && (
        <div
          data-ocid={
            step === "success"
              ? "payment.success_state"
              : "payment.loading_state"
          }
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="bg-card rounded-2xl p-10 text-center max-w-xs w-full mx-4 shadow-card-hover">
            {step === "processing" && (
              <>
                <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
                <p className="font-display font-semibold text-xl">
                  Processing Payment...
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Please wait
                </p>
              </>
            )}
            {step === "confirming" && (
              <>
                <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
                <p className="font-display font-semibold text-xl">
                  Confirming Transaction...
                </p>
                <div className="mt-4">
                  <Progress value={progress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    {progress}%
                  </p>
                </div>
              </>
            )}
            {step === "success" && (
              <>
                <CheckCircle2 className="w-16 h-16 text-green-500 animate-checkmark mx-auto mb-4" />
                <p className="font-display font-bold text-xl text-green-600">
                  Payment Successful!
                </p>
                <p className="text-muted-foreground text-sm mt-1">
                  Redirecting…
                </p>
              </>
            )}
          </div>
        </div>
      )}

      <div className="bg-card rounded-2xl p-5 shadow-card mb-5">
        <h2 className="font-semibold mb-4">Choose Payment Method</h2>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              { id: "credit", label: "Credit Card", icon: CreditCard },
              { id: "debit", label: "Debit Card", icon: CreditCard },
              { id: "upi", label: "UPI", icon: Smartphone },
              { id: "cod", label: "Cash on Delivery", icon: Banknote },
            ] as { id: Method; label: string; icon: React.ElementType }[]
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              data-ocid="payment.method.tab"
              onClick={() => setMethod(id)}
              className={`flex items-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all ${
                method === id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/40 text-muted-foreground"
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </div>
      </div>

      {(method === "credit" || method === "debit") && (
        <div className="bg-card rounded-2xl p-5 shadow-card mb-5 space-y-4">
          <h2 className="font-semibold">Card Details</h2>
          <div>
            <Label className="text-xs mb-1.5 block">Card Number</Label>
            <Input
              placeholder="1234 5678 9012 3456"
              className="font-mono"
              maxLength={19}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs mb-1.5 block">Expiry Date</Label>
              <Input placeholder="MM / YY" maxLength={7} />
            </div>
            <div>
              <Label className="text-xs mb-1.5 block">CVV</Label>
              <Input placeholder="•••" maxLength={4} type="password" />
            </div>
          </div>
          <div>
            <Label className="text-xs mb-1.5 block">Cardholder Name</Label>
            <Input placeholder="John Doe" />
          </div>
        </div>
      )}

      {method === "upi" && (
        <div className="bg-card rounded-2xl p-5 shadow-card mb-5">
          <h2 className="font-semibold mb-4">UPI Details</h2>
          <Label className="text-xs mb-1.5 block">UPI ID</Label>
          <Input placeholder="yourname@upi" />
        </div>
      )}

      {method === "cod" && (
        <div className="bg-card rounded-2xl p-5 shadow-card mb-5">
          <p className="text-muted-foreground text-sm">
            💵 Pay with cash when your order is delivered. Make sure you have
            exact change ready!
          </p>
        </div>
      )}

      <div className="bg-card rounded-2xl p-5 shadow-card mb-5">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-muted-foreground">Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-sm mb-3">
          <span className="text-muted-foreground">Delivery Fee</span>
          <span>₹{DELIVERY_FEE}</span>
        </div>
        <div className="flex justify-between font-bold text-lg">
          <span>Total</span>
          <span className="text-primary">₹{total}</span>
        </div>
      </div>

      <Button
        data-ocid="payment.submit_button"
        size="lg"
        className="w-full rounded-xl font-bold text-base"
        onClick={handlePay}
        disabled={step !== "idle"}
      >
        Pay ₹{total} Now →
      </Button>
    </main>
  );
}

function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms));
}
