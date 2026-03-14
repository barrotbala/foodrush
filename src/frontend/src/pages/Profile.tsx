import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Package } from "lucide-react";

const savedAddresses = [
  {
    id: 1,
    label: "Home",
    address: "12, Sunshine Apartments, Andheri West, Mumbai - 400053",
  },
  {
    id: 2,
    label: "Work",
    address: "Level 4, Mindspace Business Park, Malad East, Mumbai - 400097",
  },
];

const pastOrders = [
  {
    id: "FR102847",
    items: ["Margherita Pizza", "Garlic Bread"],
    total: 478,
    date: "12 Mar 2026",
    status: "Delivered",
  },
  {
    id: "FR98112",
    items: ["Chicken Dum Biryani", "Raita"],
    total: 329,
    date: "8 Mar 2026",
    status: "Delivered",
  },
  {
    id: "FR91023",
    items: ["Masala Dosa", "Mango Kulfi"],
    total: 258,
    date: "1 Mar 2026",
    status: "Delivered",
  },
];

export function Profile() {
  return (
    <main
      className="fade-in max-w-3xl mx-auto px-4 sm:px-6 py-8"
      data-ocid="profile.page"
    >
      <h1 className="font-display text-3xl font-bold mb-8">My Profile 👤</h1>

      {/* User card */}
      <div className="bg-card rounded-2xl p-6 shadow-card flex items-center gap-5 mb-6">
        <Avatar className="w-16 h-16">
          <AvatarFallback className="bg-primary text-primary-foreground font-display text-xl">
            JD
          </AvatarFallback>
        </Avatar>
        <div>
          <h2 className="font-display text-xl font-bold">John Doe</h2>
          <p className="text-muted-foreground text-sm">john.doe@example.com</p>
          <p className="text-muted-foreground text-sm">+91 98765 43210</p>
        </div>
      </div>

      {/* Addresses */}
      <div className="bg-card rounded-2xl p-5 shadow-card mb-6">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" /> Saved Addresses
        </h2>
        <div className="space-y-3">
          {savedAddresses.map((addr) => (
            <div
              key={addr.id}
              className="flex items-start gap-3 p-3 rounded-xl bg-secondary"
            >
              <Badge variant="outline" className="shrink-0 mt-0.5 text-xs">
                {addr.label}
              </Badge>
              <p className="text-sm text-muted-foreground">{addr.address}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Order history */}
      <div className="bg-card rounded-2xl p-5 shadow-card">
        <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Package className="w-5 h-5 text-primary" /> Order History
        </h2>
        <div className="space-y-4">
          {pastOrders.map((order) => (
            <div key={order.id} className="border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-sm">#{order.id}</span>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" /> {order.date}
                  </span>
                  <Badge className="bg-green-100 text-green-700 border-0 text-xs">
                    {order.status}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {order.items.join(" • ")}
              </p>
              <p className="font-bold text-primary">₹{order.total}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
