export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  description: string;
}

export const initialProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    category: "Electronics",
    stock: 45,
    description: "Premium noise-cancelling headphones with 30-hour battery life.",
  },
  {
    id: "2",
    name: "Organic Green Tea",
    price: 12.99,
    category: "Food & Beverage",
    stock: 120,
    description: "Authentic Japanese matcha green tea, 100g pack.",
  },
  {
    id: "3",
    name: "Ergonomic Office Chair",
    price: 299.99,
    category: "Furniture",
    stock: 18,
    description: "Adjustable lumbar support with breathable mesh back.",
  },
  {
    id: "4",
    name: "Running Shoes Pro",
    price: 149.99,
    category: "Sports",
    stock: 32,
    description: "Lightweight running shoes with advanced cushioning technology.",
  },
  {
    id: "5",
    name: "Stainless Steel Water Bottle",
    price: 24.99,
    category: "Home & Kitchen",
    stock: 200,
    description: "Double-wall insulated, keeps drinks cold for 24 hours.",
  },
  {
    id: "6",
    name: "Mechanical Keyboard",
    price: 129.99,
    category: "Electronics",
    stock: 55,
    description: "RGB backlit mechanical keyboard with Cherry MX switches.",
  },
  {
    id: "7",
    name: "Yoga Mat Premium",
    price: 39.99,
    category: "Sports",
    stock: 75,
    description: "Extra thick eco-friendly yoga mat with carrying strap.",
  },
  {
    id: "8",
    name: "Smart Watch Series X",
    price: 399.99,
    category: "Electronics",
    stock: 28,
    description: "Advanced health tracking with GPS and cellular connectivity.",
  },
  {
    id: "9",
    name: "Coffee Maker Deluxe",
    price: 89.99,
    category: "Home & Kitchen",
    stock: 42,
    description: "12-cup programmable coffee maker with thermal carafe.",
  },
  {
    id: "10",
    name: "Leather Wallet",
    price: 49.99,
    category: "Accessories",
    stock: 90,
    description: "Genuine leather bifold wallet with RFID protection.",
  },
  {
    id: "11",
    name: "Desk Lamp LED",
    price: 34.99,
    category: "Home & Kitchen",
    stock: 65,
    description: "Adjustable LED desk lamp with USB charging port.",
  },
  {
    id: "12",
    name: "Protein Powder",
    price: 54.99,
    category: "Food & Beverage",
    stock: 85,
    description: "Whey protein isolate, 2lb container, vanilla flavor.",
  },
  {
    id: "13",
    name: "Backpack Travel",
    price: 79.99,
    category: "Accessories",
    stock: 40,
    description: "Water-resistant travel backpack with laptop compartment.",
  },
  {
    id: "14",
    name: "Wireless Mouse",
    price: 29.99,
    category: "Electronics",
    stock: 150,
    description: "Ergonomic wireless mouse with silent click technology.",
  },
  {
    id: "15",
    name: "Plant Pot Ceramic",
    price: 19.99,
    category: "Home & Kitchen",
    stock: 110,
    description: "Modern ceramic plant pot with drainage hole, 6-inch.",
  },
];

export const categories = [
  "Electronics",
  "Food & Beverage",
  "Furniture",
  "Sports",
  "Home & Kitchen",
  "Accessories",
];
