export interface RestaurantConfig {
  name: string;
  tagline: string;
  orderOnlineUrl: string; // Toast Online Ordering official URL
  location: {
    city: string;
    state: string;
    country: string;
    fullAddress: string;
    streetAddress: string;
    googleMapsUrl: string;
  };
  contact: {
    phone: string;
    email?: string;
  };
  hours: {
    days: string;
    time: string;
  }[];
  socials?: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
  currency: string;
  currencySymbol: string;
  timezone: string;
}

export const siteConfig: RestaurantConfig = {
  name: "D&N Brazilian Cuisine",
  tagline: "Authentic Brazilian Flavors",
  // Official Toast Online Ordering link
  orderOnlineUrl:
    "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  location: {
    city: "Buzzards Bay",
    state: "MA",
    country: "USA",
    streetAddress: "340 Main Street",
    fullAddress: "340 Main Street, Buzzards Bay, MA 02532",
    googleMapsUrl:
      "https://maps.google.com/?q=340+Main+Street,+Buzzards+Bay,+MA+02532",
  },
  contact: {
    phone: "(774) 557-2058",
    email: undefined,
  },
  hours: [
    { days: "Monday", time: "Closed" },
    { days: "Tuesday – Saturday", time: "10:00 AM – 8:00 PM" },
    { days: "Sunday", time: "10:00 AM – 6:00 PM" },
  ],
  currency: "USD",
  currencySymbol: "$",
  timezone: "America/New_York",
};

export interface SelectedDish {
  id: string;
  name: string;
  categoryName: string;
  description: string;
  price: number;
  pricePrefix?: string;
  image: string;
  badge?: string;
  toastUrl: string;
  photoDisclaimer?: string;
}

// Exactly 10 curated signature dishes from the official Toast menu
// Each paired with a dedicated, high-resolution illustrative gastronomic photography WebP asset
export const SELECTED_DISHES: SelectedDish[] = [
  {
    id: "mixed-grill-platter",
    name: "Mixed Grill Platter (For 2)",
    categoryName: "Sizzling Platters",
    description:
      "Generous sizzling combination of tender Brazilian-seasoned grilled meats, served with fluffy white rice, slow-cooked black beans, toasted farofa and fresh vinagrete.",
    price: 37.9,
    image: "/assets/dn/dn-food-photos/mixed-grill-platter.webp",
    badge: "Chef's Special",
    photoDisclaimer: "Illustrative presentation",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "steak-sauteed-onions",
    name: "Steak with Sautéed Onions",
    categoryName: "Brazilian Plates",
    description:
      "Succulent flame-seared top steak smothered in sweet caramelized golden onions, accompanied by traditional white rice, seasoned black beans, and crunchy farofa.",
    price: 19.9,
    image: "/assets/dn/dn-food-photos/steak-sauteed-onions.webp",
    badge: "Most Popular",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "grilled-chicken-breast",
    name: "Grilled Chicken Breast Plate",
    categoryName: "Brazilian Plates",
    description:
      "Juicy citrus and garlic marinated chicken breast, seared to golden perfection and paired with traditional Brazilian rice, seasoned beans and garden sides.",
    price: 19.9,
    image: "/assets/dn/dn-food-photos/grilled-chicken-breast.webp",
    badge: "Guest Favorite",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "beef-stew-cassava",
    name: "Beef Stew with Cassava",
    categoryName: "Brazilian Plates",
    description:
      "Slow-braised tender beef stew simmered with golden buttery cassava (mandioca), rich aromatic gravy and warm Brazilian spices.",
    price: 19.9,
    image: "/assets/dn/dn-food-photos/beef-stew-cassava.webp",
    badge: "Traditional Comfort",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "feijoada-completa",
    name: "Feijoada Completa",
    categoryName: "Brazilian Plates",
    description:
      "Brazil's national treasure: slow-simmered rich black bean stew with savory smoked meats, served with collard greens, white rice, farofa and fresh orange slices.",
    price: 19.9,
    image: "/assets/dn/dn-food-photos/feijoada.webp",
    badge: "Heritage Dish",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "dn-supreme-burger",
    name: "D&N X-Supreme Burger (X-Tudo)",
    categoryName: "Brazilian Burgers",
    description:
      "The legendary Brazilian street burger: artisan beef patty, melted mozzarella, crispy smoked bacon, savory ham, fried egg, lettuce, tomato, sweet corn, and crisp potato sticks.",
    price: 19.9,
    image: "/assets/dn/dn-food-photos/x-supreme-burger.webp",
    badge: "House Specialty",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "crispy-wings",
    name: "D&N Crispy Wings",
    categoryName: "Crispy Wings",
    description:
      "Golden-fried chicken wings seasoned with Brazilian garlic and herbs, fried to an irresistible crunch and served with dipping sauce. Available in 6 ($12.90) and 12 pieces ($19.90).",
    price: 12.9,
    pricePrefix: "From ",
    image: "/assets/dn/dn-food-photos/crispy-wings.webp",
    badge: "Crispy & Juicy",
    photoDisclaimer: "Serving size illustrative",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "brazilian-pastel",
    name: "Artisan Brazilian Pastel",
    categoryName: "Appetizers & Snacks",
    description:
      "Super crisp, flaky fried Brazilian pastry pocket generously filled with melted cheese, seasoned ground beef or shredded chicken. Select your filling on Toast.",
    price: 8.9,
    image: "/assets/dn/dn-food-photos/brazilian-pastel.webp",
    badge: "Street Snack",
    photoDisclaimer: "Filling illustrative",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "acai-bowl",
    name: "Organic Açaí Bowl",
    categoryName: "Açaí Bowls",
    description:
      "Authentic thick Amazonian açaí puree blended smooth and topped with fresh sliced banana, strawberries, crunchy granola and honey. Available in Small, Medium, and Large.",
    price: 8.9,
    pricePrefix: "From ",
    image: "/assets/dn/dn-food-photos/acai-bowl.webp",
    badge: "Fresh & Healthy",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
  {
    id: "caramel-flan-pudim",
    name: "Brazilian Caramel Flan (Pudim)",
    categoryName: "Desserts",
    description:
      "Silky smooth condensed milk flan bathed in rich golden amber caramel syrup. The undisputed crown jewel of Brazilian desserts, crafted fresh daily.",
    price: 6.9,
    image: "/assets/dn/dn-food-photos/brazilian-caramel-flan.webp",
    badge: "Must Try",
    toastUrl:
      "https://order.toasttab.com/online/d-n-brazilian-cuisine-340-main-street",
  },
];

// Backwards compatibility alias
export const MENU_ITEMS = SELECTED_DISHES.map((dish) => ({
  id: dish.id,
  name: dish.name,
  description: dish.description,
  price: dish.price,
  image: dish.image,
  category: dish.categoryName.toLowerCase().replace(/\s+/g, "-"),
  isLoved: true,
  badge: dish.badge,
}));

export const MENU_CATEGORIES = [
  {
    id: "all",
    name: "Signature 10",
    tagline: "Our 10 curated dishes prepared fresh daily",
    image: "/assets/dn/dn-food-photos/mixed-grill-platter.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-cloche-gold.webp",
  },
  {
    id: "sizzling-platters",
    name: "Sizzling Platters",
    tagline: "Hearty mixed grill platters made to share",
    image: "/assets/dn/dn-food-photos/mixed-grill-platter.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-fork-spoon-gold.webp",
  },
  {
    id: "brazilian-plates",
    name: "Brazilian Plates",
    tagline: "Authentic comfort meals served with traditional sides",
    image: "/assets/dn/dn-food-photos/steak-sauteed-onions.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-cloche-gold.webp",
  },
  {
    id: "brazilian-burgers",
    name: "Brazilian Burgers",
    tagline: "Artisan burgers loaded Brazilian street-food style",
    image: "/assets/dn/dn-food-photos/x-supreme-burger.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-sandwich-gold.webp",
  },
  {
    id: "crispy-wings",
    name: "Crispy Wings",
    tagline: "Golden crispy fried chicken wings",
    image: "/assets/dn/dn-food-photos/crispy-wings.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-fire-gold.webp",
  },
  {
    id: "appetizers",
    name: "Pastel & Snacks",
    tagline: "Flaky artisan Brazilian pastel and bites",
    image: "/assets/dn/dn-food-photos/brazilian-pastel.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-fries-gold.webp",
  },
  {
    id: "acai-bowls",
    name: "Açaí Bowls",
    tagline: "Organic Amazonian açaí with fresh fruit toppings",
    image: "/assets/dn/dn-food-photos/acai-bowl.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-heart-gold.webp",
  },
  {
    id: "desserts",
    name: "Desserts",
    tagline: "Silky traditional flan and sweets",
    image: "/assets/dn/dn-food-photos/brazilian-caramel-flan.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-cake-slice-gold.webp",
  },
];

const CATEGORY_SLUG_TO_NAME: Record<string, string> = {
  all: "all",
  "sizzling-platters": "Sizzling Platters",
  "brazilian-plates": "Brazilian Plates",
  "brazilian-burgers": "Brazilian Burgers",
  "crispy-wings": "Crispy Wings",
  appetizers: "Appetizers & Snacks",
  "appetizers-and-snacks": "Appetizers & Snacks",
  "appetizers-&-snacks": "Appetizers & Snacks",
  "acai-bowls": "Açaí Bowls",
  "açaí-bowls": "Açaí Bowls",
  desserts: "Desserts",
};

const CATEGORY_NAME_TO_SLUG: Record<string, string> = {
  all: "all",
  "Sizzling Platters": "sizzling-platters",
  "Brazilian Plates": "brazilian-plates",
  "Brazilian Burgers": "brazilian-burgers",
  "Crispy Wings": "crispy-wings",
  "Appetizers & Snacks": "appetizers",
  "Açaí Bowls": "acai-bowls",
  Desserts: "desserts",
};

/**
 * Resolve a URL category slug (e.g. "appetizers", "acai-bowls") to the exact
 * categoryName used in SELECTED_DISHES. Defaults to "all" when unknown or empty.
 */
export function resolveCategoryNameFromSlug(slug: string | null | undefined): string {
  if (!slug) return "all";
  const normalized = decodeURIComponent(slug).trim().toLowerCase();
  return CATEGORY_SLUG_TO_NAME[normalized] ?? "all";
}

/**
 * Convert a dish categoryName to its canonical URL slug.
 */
export function getCategorySlug(categoryName: string): string {
  return (
    CATEGORY_NAME_TO_SLUG[categoryName] ??
    categoryName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
  );
}

/**
 * Convert a US display phone number like "(774) 557-2058" into a clean tel: href.
 */
export function getTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `tel:+1${digits}`;
  return `tel:+${digits}`;
}
