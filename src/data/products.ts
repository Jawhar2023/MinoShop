import toyCar from "@/assets/products/toy-car.jpg";
import highChair from "@/assets/products/high-chair.jpg";
import dollSet from "@/assets/products/doll-set.jpg";
import unicornToy from "@/assets/products/unicorn-toy.jpg";
import babyClothes from "@/assets/products/baby-clothes.jpg";
import boots from "@/assets/products/boots.jpg";
import babyCare from "@/assets/products/baby-care.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: "toys" | "baby-care" | "clothes";
  badge?: string;
  description: string;
}

export const allProducts: Product[] = [
  // TOYS - 8 products
  {
    id: "1",
    name: "Electric Ride-On Car",
    price: 450,
    originalPrice: 520,
    rating: 4.9,
    reviews: 28,
    image: toyCar,
    category: "toys",
    badge: "Best Seller",
    description: "Premium electric ride-on car for kids. Features realistic sounds, LED headlights, and remote control for parents. Safe and fun for children ages 3-6.",
  },
  {
    id: "3",
    name: "Babysitter Doll Set",
    price: 65,
    rating: 4.8,
    reviews: 19,
    image: dollSet,
    category: "toys",
    description: "Complete babysitter playset with doll, stroller, high chair, and accessories. Encourages imaginative play for children ages 3+.",
  },
  {
    id: "4",
    name: "Unicorn Rocking Toy",
    price: 180,
    originalPrice: 220,
    rating: 4.9,
    reviews: 35,
    image: unicornToy,
    category: "toys",
    badge: "Sale",
    description: "Magical unicorn rocking toy with sounds and lights. Soft plush body, sturdy base, and interactive buttons. For ages 1-4.",
  },
  {
    id: "8",
    name: "Wooden Building Blocks",
    price: 85,
    rating: 4.7,
    reviews: 44,
    image: dollSet,
    category: "toys",
    description: "Educational wooden blocks set with 50 colorful pieces. Develops motor skills and creativity. Made from eco-friendly wood.",
  },
  {
    id: "9",
    name: "Plush Teddy Bear XL",
    price: 120,
    originalPrice: 150,
    rating: 5.0,
    reviews: 67,
    image: unicornToy,
    category: "toys",
    badge: "Popular",
    description: "Extra-large cuddly teddy bear, 80cm tall. Super soft fabric, perfect for hugging. Great gift for any occasion.",
  },
  {
    id: "10",
    name: "Musical Learning Table",
    price: 195,
    rating: 4.8,
    reviews: 33,
    image: toyCar,
    category: "toys",
    badge: "New",
    description: "Interactive learning table with songs, sounds, and activities. Teaches colors, shapes, and numbers. For ages 6 months+.",
  },
  {
    id: "11",
    name: "Remote Control Truck",
    price: 145,
    rating: 4.6,
    reviews: 21,
    image: toyCar,
    category: "toys",
    description: "Durable RC truck with off-road tires. Easy-to-use remote, long battery life. Perfect for outdoor adventures.",
  },
  {
    id: "12",
    name: "Princess Castle Playset",
    price: 230,
    originalPrice: 280,
    rating: 4.9,
    reviews: 52,
    image: dollSet,
    category: "toys",
    badge: "Sale",
    description: "Magical princess castle with figurines, furniture, and accessories. Foldable design for easy storage.",
  },

  // BABY CARE - 6 products
  {
    id: "2",
    name: "Chicco High Chair",
    price: 280,
    rating: 5.0,
    reviews: 42,
    image: highChair,
    category: "baby-care",
    badge: "Premium",
    description: "Ergonomic high chair with adjustable height, removable tray, and easy-clean fabric. Perfect for babies from 6 months to 3 years.",
  },
  {
    id: "7",
    name: "Baby Skincare Set",
    price: 55,
    rating: 4.9,
    reviews: 31,
    image: babyCare,
    category: "baby-care",
    description: "Gentle skincare set for sensitive baby skin. Includes body lotion, face cream, and bath wash. Dermatologically tested.",
  },
  {
    id: "13",
    name: "Baby Monitor Pro",
    price: 320,
    originalPrice: 380,
    rating: 4.8,
    reviews: 48,
    image: highChair,
    category: "baby-care",
    badge: "Best Seller",
    description: "HD video baby monitor with night vision, two-way audio, and temperature sensor. App control for peace of mind.",
  },
  {
    id: "14",
    name: "Portable Baby Crib",
    price: 450,
    rating: 4.9,
    reviews: 29,
    image: highChair,
    category: "baby-care",
    badge: "New",
    description: "Lightweight travel crib with mattress and carrying bag. Sets up in seconds. Perfect for on-the-go families.",
  },
  {
    id: "15",
    name: "Baby Bottle Set (6 pcs)",
    price: 75,
    rating: 4.7,
    reviews: 56,
    image: babyCare,
    category: "baby-care",
    description: "Anti-colic baby bottles with natural nipples. BPA-free, easy to clean. Includes 3 sizes for all feeding stages.",
  },
  {
    id: "16",
    name: "Diaper Bag Backpack",
    price: 125,
    rating: 5.0,
    reviews: 73,
    image: babyCare,
    category: "baby-care",
    badge: "Popular",
    description: "Stylish diaper bag with multiple pockets, changing pad, and insulated bottle holder. Comfortable and waterproof.",
  },

  // CLOTHES - 7 products
  {
    id: "5",
    name: "Teddy Bear Pajama Set",
    price: 45,
    rating: 5.0,
    reviews: 56,
    image: babyClothes,
    category: "clothes",
    description: "Cozy 3-piece pajama set with adorable teddy bear print. Includes robe, top, and pants. Made from 100% organic cotton.",
  },
  {
    id: "6",
    name: "Cozy Winter Boots",
    price: 75,
    rating: 4.7,
    reviews: 23,
    image: boots,
    category: "clothes",
    badge: "New",
    description: "Warm and stylish winter boots with soft fur lining. Non-slip sole, easy pull-on design. Available in sizes 20-30.",
  },
  {
    id: "17",
    name: "Floral Summer Dress",
    price: 55,
    originalPrice: 70,
    rating: 4.9,
    reviews: 41,
    image: babyClothes,
    category: "clothes",
    badge: "Sale",
    description: "Beautiful floral dress for little girls. Light, breathable fabric perfect for summer. Available in sizes 2-8 years.",
  },
  {
    id: "18",
    name: "Baby Romper 3-Pack",
    price: 65,
    rating: 4.8,
    reviews: 64,
    image: babyClothes,
    category: "clothes",
    badge: "Best Seller",
    description: "Soft cotton rompers in pastel colors. Snap buttons for easy diaper changes. For ages 0-12 months.",
  },
  {
    id: "19",
    name: "Kids Denim Jacket",
    price: 89,
    rating: 4.7,
    reviews: 18,
    image: boots,
    category: "clothes",
    description: "Trendy denim jacket with embroidered details. Perfect for layering. Sizes 3-10 years.",
  },
  {
    id: "20",
    name: "Rainbow Tutu Skirt",
    price: 35,
    rating: 5.0,
    reviews: 82,
    image: babyClothes,
    category: "clothes",
    badge: "Popular",
    description: "Colorful tulle tutu skirt with elastic waistband. Perfect for parties and playtime. One size fits 2-6 years.",
  },
  {
    id: "21",
    name: "Organic Cotton Onesie Set",
    price: 48,
    rating: 4.9,
    reviews: 37,
    image: babyClothes,
    category: "clothes",
    description: "5-pack of organic cotton onesies in neutral colors. Gentle on baby skin, envelope neckline. 0-18 months.",
  },
];

export const getProductById = (id: string): Product | undefined => {
  return allProducts.find((p) => p.id === id);
};

export const getRelatedProducts = (product: Product, limit: number = 5): Product[] => {
  return allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "All") return allProducts;
  return allProducts.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase().replace(" ", "-")
  );
};

export const getToys = (): Product[] => allProducts.filter((p) => p.category === "toys");
export const getBabyCare = (): Product[] => allProducts.filter((p) => p.category === "baby-care");
export const getClothes = (): Product[] => allProducts.filter((p) => p.category === "clothes");
