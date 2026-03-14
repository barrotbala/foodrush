export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  cuisine: string;
  priceForTwo: number;
}

export interface FoodItem {
  id: string;
  restaurantId: string;
  name: string;
  image: string;
  price: number;
  rating: number;
  description: string;
  category: string;
}

export const categories: Category[] = [
  { id: "pizza", name: "Pizza", emoji: "🍕", color: "bg-red-100" },
  { id: "burger", name: "Burger", emoji: "🍔", color: "bg-yellow-100" },
  { id: "desserts", name: "Desserts", emoji: "🍮", color: "bg-pink-100" },
  { id: "cakes", name: "Cakes", emoji: "🎂", color: "bg-purple-100" },
  { id: "icecream", name: "Ice Cream", emoji: "🍦", color: "bg-blue-100" },
  { id: "biryani", name: "Biryani", emoji: "🍛", color: "bg-orange-100" },
  { id: "chinese", name: "Chinese", emoji: "🥡", color: "bg-green-100" },
  {
    id: "southindian",
    name: "South Indian",
    emoji: "🫓",
    color: "bg-amber-100",
  },
];

export const restaurants: Restaurant[] = [
  {
    id: "r1",
    name: "Pizza Paradise",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=250&fit=crop",
    rating: 4.5,
    deliveryTime: "25-30 min",
    cuisine: "Italian, Pizza",
    priceForTwo: 600,
  },
  {
    id: "r2",
    name: "Burger Barn",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=250&fit=crop",
    rating: 4.3,
    deliveryTime: "20-25 min",
    cuisine: "American, Burgers",
    priceForTwo: 400,
  },
  {
    id: "r3",
    name: "Spice Garden",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=250&fit=crop",
    rating: 4.7,
    deliveryTime: "35-40 min",
    cuisine: "Indian, Biryani",
    priceForTwo: 500,
  },
  {
    id: "r4",
    name: "Dragon Palace",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=250&fit=crop",
    rating: 4.2,
    deliveryTime: "30-35 min",
    cuisine: "Chinese, Asian",
    priceForTwo: 450,
  },
  {
    id: "r5",
    name: "Sweet Cravings",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=250&fit=crop",
    rating: 4.6,
    deliveryTime: "20-30 min",
    cuisine: "Desserts, Cakes",
    priceForTwo: 350,
  },
  {
    id: "r6",
    name: "Dosa Delight",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=250&fit=crop",
    rating: 4.4,
    deliveryTime: "25-35 min",
    cuisine: "South Indian",
    priceForTwo: 300,
  },
];

export const foodItems: FoodItem[] = [
  {
    id: "f1",
    restaurantId: "r1",
    name: "Margherita Pizza",
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop",
    price: 299,
    rating: 4.5,
    description:
      "Classic Neapolitan pizza with San Marzano tomatoes, fresh mozzarella, basil, and extra-virgin olive oil on a hand-tossed crust.",
    category: "pizza",
  },
  {
    id: "f2",
    restaurantId: "r1",
    name: "Pepperoni Feast",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    price: 349,
    rating: 4.7,
    description:
      "Loaded with premium pepperoni slices, mozzarella cheese, and our signature tomato sauce on a crispy thin crust.",
    category: "pizza",
  },
  {
    id: "f3",
    restaurantId: "r2",
    name: "Classic Smash Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    price: 199,
    rating: 4.4,
    description:
      "Double-smashed beef patty with American cheese, caramelized onions, pickles, mustard, and special sauce on a brioche bun.",
    category: "burger",
  },
  {
    id: "f4",
    restaurantId: "r2",
    name: "BBQ Bacon Burger",
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
    price: 249,
    rating: 4.6,
    description:
      "Juicy beef patty topped with crispy bacon, cheddar, BBQ sauce, onion rings, and coleslaw on a toasted sesame bun.",
    category: "burger",
  },
  {
    id: "f5",
    restaurantId: "r3",
    name: "Chicken Dum Biryani",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
    price: 279,
    rating: 4.8,
    description:
      "Fragrant basmati rice slow-cooked with tender chicken pieces, saffron, fried onions, and whole spices in the traditional dum style.",
    category: "biryani",
  },
  {
    id: "f6",
    restaurantId: "r3",
    name: "Mutton Rogan Josh",
    image:
      "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&h=300&fit=crop",
    price: 349,
    rating: 4.6,
    description:
      "Slow-braised lamb in a rich Kashmiri curry with aromatic whole spices, yogurt, and finished with a touch of saffron.",
    category: "biryani",
  },
  {
    id: "f7",
    restaurantId: "r4",
    name: "Kung Pao Noodles",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    price: 219,
    rating: 4.3,
    description:
      "Wok-tossed egg noodles with diced chicken, peanuts, dried chilies, and vegetables in a bold spicy-tangy sauce.",
    category: "chinese",
  },
  {
    id: "f8",
    restaurantId: "r4",
    name: "Dim Sum Basket",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop",
    price: 179,
    rating: 4.4,
    description:
      "Steamed pork and shrimp har gow, siu mai, and char siu bao served in a bamboo basket with trio of dipping sauces.",
    category: "chinese",
  },
  {
    id: "f9",
    restaurantId: "r5",
    name: "Belgian Waffle Sundae",
    image:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=300&fit=crop",
    price: 189,
    rating: 4.7,
    description:
      "Crisp golden waffle served warm with two scoops of vanilla ice cream, hot fudge, whipped cream, and a cherry on top.",
    category: "desserts",
  },
  {
    id: "f10",
    restaurantId: "r5",
    name: "Red Velvet Cake Slice",
    image:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=400&h=300&fit=crop",
    price: 149,
    rating: 4.5,
    description:
      "Moist red velvet cake layered with tangy cream cheese frosting, finished with red velvet crumbs and a dusting of cocoa.",
    category: "cakes",
  },
  {
    id: "f11",
    restaurantId: "r6",
    name: "Masala Dosa",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=300&fit=crop",
    price: 119,
    rating: 4.6,
    description:
      "Thin crispy rice crepe filled with spiced potato masala, served with coconut chutney, tomato chutney, and sambar.",
    category: "southindian",
  },
  {
    id: "f12",
    restaurantId: "r6",
    name: "Mango Kulfi",
    image:
      "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=300&fit=crop",
    price: 99,
    rating: 4.8,
    description:
      "Traditional Indian ice cream made with condensed milk, alphonso mango pulp, cardamom, and pistachios - served on a stick.",
    category: "icecream",
  },
];

export const mockReviews = [
  {
    id: "rev1",
    author: "Priya Sharma",
    rating: 5,
    comment:
      "Absolutely delicious! The flavors were spot on and delivery was super fast. Will definitely order again!",
    date: "2 days ago",
  },
  {
    id: "rev2",
    author: "Rahul Mehta",
    rating: 4,
    comment:
      "Really good quality. Portion size is generous and everything tasted fresh. Packaging was also great.",
    date: "1 week ago",
  },
  {
    id: "rev3",
    author: "Ananya Iyer",
    rating: 5,
    comment:
      "Best I have had in a long time. The spices were perfectly balanced and it was piping hot on arrival.",
    date: "2 weeks ago",
  },
];
