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

export type MenuCategoryId =
  | "signature-plates"
  | "sizzling-platters"
  | "burgers"
  | "wings"
  | "acai-bowls"
  | "appetizers"
  | "soups"
  | "lasagna"
  | "salads"
  | "kids"
  | "desserts"
  | "sides"
  | "beverages";

export interface MenuItemOption {
  id: string;
  name: string;
  price: number;
}

export interface MenuItemOptionGroup {
  id: string;
  name: string;
  required: boolean;
  minSelections?: number;
  maxSelections?: number;
  options: MenuItemOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: MenuCategoryId;
  isLoved?: boolean;
  pricePrefix?: string;
  badge?: string;
  optionGroups?: MenuItemOptionGroup[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  tagline: string;
  image?: string;
  iconGold?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "signature-plates",
    name: "Brazilian Plates",
    tagline: "Authentic Brazilian comfort meals served with traditional sides",
    image: "/assets/dn/03_our_menu/menu-plates-picanha.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-cloche-gold.webp",
  },
  {
    id: "sizzling-platters",
    name: "Sizzling Platters",
    tagline: "Hearty mixed grill platters made to share",
    image: "/assets/dn/04_most_loved_dishes/favorite-picanha-plate.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-fork-spoon-gold.webp",
  },
  {
    id: "burgers",
    name: "Brazilian Burgers",
    tagline: "Handcrafted artisan burgers loaded Brazilian street-food style",
    image: "/assets/dn/03_our_menu/menu-sandwiches.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-sandwich-gold.webp",
  },
  {
    id: "wings",
    name: "Crispy Wings",
    tagline: "Golden crispy fried chicken wings tossed in your favorite sauce",
    image: "/assets/dn/03_our_menu/menu-portions-frango.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-fire-gold.webp",
  },
  {
    id: "acai-bowls",
    name: "Açaí Bowls",
    tagline: "Refreshing pure Amazonian açaí with healthy fruit toppings",
    iconGold: "/assets/dn/07_icons/gold/icon-star-gold.webp",
  },
  {
    id: "appetizers",
    name: "Appetizers & Snacks",
    tagline: "Iconic Brazilian savory bites, pastries and pão de queijo",
    iconGold: "/assets/dn/07_icons/gold/icon-fries-gold.webp",
  },
  {
    id: "soups",
    name: "Soups",
    tagline: "Warm, rich homemade broths and coastal classics",
    iconGold: "/assets/dn/07_icons/gold/icon-cloche-gold.webp",
  },
  {
    id: "lasagna",
    name: "Lasagna",
    tagline: "Oven-baked Brazilian comfort lasagna with artisan béchamel",
    iconGold: "/assets/dn/07_icons/gold/icon-cloche-gold.webp",
  },
  {
    id: "salads",
    name: "Fresh Salads",
    tagline: "Crisp garden greens paired with seasoned grilled proteins",
    iconGold: "/assets/dn/07_icons/gold/icon-leaf-gold.webp",
  },
  {
    id: "kids",
    name: "Kids Menu",
    tagline: "Kid-approved delicious meals crafted for young food lovers",
    iconGold: "/assets/dn/07_icons/gold/icon-smile-gold.webp",
  },
  {
    id: "desserts",
    name: "Desserts",
    tagline: "Silky flan, artisan mousses, truffles and sweet sensations",
    image: "/assets/dn/03_our_menu/menu-desserts-pudim.webp",
    iconGold: "/assets/dn/07_icons/gold/icon-cake-slice-gold.webp",
  },
  {
    id: "sides",
    name: "Extra Sides",
    tagline: "Traditional Brazilian accompaniments to complete your feast",
    iconGold: "/assets/dn/07_icons/gold/icon-plus-gold.webp",
  },
  {
    id: "beverages",
    name: "Beverages",
    tagline: "Chilled Brazilian sodas, natural juices, coffee and drinks",
    iconGold: "/assets/dn/07_icons/gold/icon-cup-gold.webp",
  },
];

// Official Toast catalog products with exact verified pricing
export const MENU_ITEMS: MenuItem[] = [
  // --- BRAZILIAN SIGNATURE PLATES ---
  {
    id: "mixed-grill-platter-2",
    name: "Mixed Grill Platter (For 2)",
    description:
      "Generous sizzling combination of grilled meats seasoned Brazilian style, served with rice, beans, farofa and vinaigrette.",
    price: 37.9,
    image: "/assets/dn/04_most_loved_dishes/favorite-picanha-plate.webp",
    category: "sizzling-platters",
    isLoved: true,
    badge: "Chef's Special",
  },
  {
    id: "mixed-grill-platter-3",
    name: "Mixed Grill Platter (For 3)",
    description:
      "Extra large feast platter of tender grilled meats served with double portions of Brazilian rice, seasoned beans, farofa and vinaigrette.",
    price: 54.9,
    image: "/assets/dn/04_most_loved_dishes/favorite-picanha-plate.webp",
    category: "sizzling-platters",
  },
  {
    id: "steak-sauteed-onions",
    name: "Steak with Sautéed Onions",
    description:
      "Tender grilled seasoned steak smothered in sweet sautéed golden onions, accompanied by traditional rice, beans, and farofa.",
    price: 19.9,
    image: "/assets/dn/03_our_menu/menu-plates-picanha.webp",
    category: "signature-plates",
    isLoved: true,
    badge: "Popular",
  },
  {
    id: "grilled-chicken-breast-plate",
    name: "Grilled Chicken Breast Plate",
    description:
      "Juicy marinated grilled chicken breast, seared to perfection and served with Brazilian white rice, slow-cooked black beans and fresh sides.",
    price: 19.9,
    image: "/assets/dn/04_most_loved_dishes/favorite-chicken-parmigiana.webp",
    category: "signature-plates",
    isLoved: true,
  },
  {
    id: "beef-stew-cassava",
    name: "Beef Stew with Cassava",
    description:
      "Slow-braised tender beef stew simmered with golden buttery cassava (mandioca), rich aromatic gravy and warm Brazilian spices.",
    price: 19.9,
    category: "signature-plates",
  },
  {
    id: "feijoada",
    name: "Feijoada Completa",
    description:
      "Brazil's most celebrated national dish: rich black bean stew simmered with savory smoked meats, served with collard greens, rice, farofa and orange slices.",
    price: 19.9,
    image: "/assets/dn/05_brazilian_story/brazilian-flag-feijoada-section.webp",
    category: "signature-plates",
    isLoved: true,
    badge: "Traditional",
  },
  {
    id: "beef-skewer",
    name: "Beef Skewer (Espetinho de Carne)",
    description:
      "Charbroiled marinated beef skewer seasoned with Brazilian sea salt, served with farofa and vinagrete.",
    price: 12.9,
    category: "signature-plates",
  },
  {
    id: "chicken-skewer",
    name: "Chicken Skewer (Espetinho de Frango)",
    description:
      "Tender grilled chicken chunks skewered and flame-seared, accompanied by toasted yuca flour farofa.",
    price: 12.9,
    category: "signature-plates",
  },
  {
    id: "pork-skewer",
    name: "Pork Skewer (Espetinho de Porco)",
    description:
      "Savory marinated pork tenderloin skewers grilled over open flame with crisp edges and juicy tenderness.",
    price: 12.9,
    category: "signature-plates",
  },

  // --- BRAZILIAN BURGERS ---
  {
    id: "dn-supreme-burger",
    name: "D&N X-Supreme Burger (X-Tudo)",
    description:
      "The ultimate Brazilian street-style burger: artisan beef patty, melted mozzarella, crispy bacon, ham, fried egg, lettuce, tomato, corn and potato sticks.",
    price: 19.9,
    image: "/assets/dn/04_most_loved_dishes/favorite-brazilian-sandwich.webp",
    category: "burgers",
    isLoved: true,
    badge: "House Favorite",
  },
  {
    id: "brazilian-cheeseburger",
    name: "Brazilian Cheeseburger (X-Salada)",
    description:
      "Fresh grilled beef patty, melted cheese, crisp lettuce, ripe tomatoes and delicate potato sticks on a soft toasted brioche bun.",
    price: 14.9,
    image: "/assets/dn/03_our_menu/menu-sandwiches.webp",
    category: "burgers",
  },
  {
    id: "bacon-cheeseburger",
    name: "Bacon Cheeseburger (X-Bacon)",
    description:
      "Grilled beef patty topped with thick-cut crispy bacon, melted cheese, artisan house sauce and crunch potato sticks.",
    price: 16.9,
    category: "burgers",
  },
  {
    id: "bacon-egg-burger",
    name: "Bacon & Egg Burger (X-Egg Bacon)",
    description:
      "Seared beef patty, crispy bacon strips, sunny farm-fresh egg, melted cheese and Brazilian seasonings.",
    price: 17.9,
    category: "burgers",
  },

  // --- WINGS ---
  {
    id: "dn-crispy-wings-6",
    name: "D&N Crispy Wings (6 Pieces)",
    description:
      "Six golden-fried crispy chicken wings seasoned with garlic and Brazilian spices, served with dipping sauce.",
    price: 12.9,
    image: "/assets/dn/03_our_menu/menu-portions-frango.webp",
    category: "wings",
    isLoved: true,
  },
  {
    id: "dn-crispy-wings-12",
    name: "D&N Crispy Wings (12 Pieces)",
    description:
      "Twelve jumbo crispy chicken wings tossed or served with choice of savory dipping sauces.",
    price: 19.9,
    image: "/assets/dn/03_our_menu/menu-portions-frango.webp",
    category: "wings",
  },

  // --- AÇAÍ BOWLS ---
  {
    id: "acai-bowl-small",
    name: "Organic Açaí Bowl",
    description:
      "Authentic thick Amazonian açaí puree blended smooth and topped with fresh sliced banana, strawberries, crunchy granola and honey. Available in Small ($8.90), Medium ($11.90), Large ($13.90).",
    price: 8.9,
    pricePrefix: "From ",
    category: "acai-bowls",
    badge: "Fresh & Healthy",
  },

  // --- APPETIZERS & PETISCOS ---
  {
    id: "brazilian-coxinha",
    name: "Chicken Coxinhas (Coxinha de Frango)",
    description:
      "Brazil's beloved teardrop croquettes filled with shredded seasoned chicken breast and delicate cream cheese, fried golden.",
    price: 5.9,
    category: "appetizers",
    badge: "Street Food",
  },
  {
    id: "beef-croquette",
    name: "Beef Croquettes (Croquete de Carne)",
    description:
      "Savory spiced ground beef rolled in delicate breadcrumb crust and flash fried until wonderfully crispy.",
    price: 5.9,
    category: "appetizers",
  },
  {
    id: "brazilian-pastel",
    name: "Artisan Brazilian Pastel",
    description:
      "Super crisp, flaky fried Brazilian pastry pocket generously filled with melted cheese, seasoned ground beef or shredded chicken.",
    price: 8.9,
    category: "appetizers",
  },
  {
    id: "pao-de-queijo",
    name: "Warm Pão de Queijo",
    description:
      "Traditional gluten-free Brazilian cheese bread puffs baked fresh daily with artisan Minas cheese and manioc starch.",
    price: 5.0,
    category: "appetizers",
  },

  // --- SOUPS ---
  {
    id: "clam-chowder",
    name: "New England Clam Chowder",
    description:
      "Creamy, hearty classic coastal chowder packed with tender clams, diced potatoes and savory herbs.",
    price: 9.9,
    category: "soups",
  },
  {
    id: "brazilian-chicken-soup",
    name: "Brazilian Chicken Soup (Canja de Galinha)",
    description:
      "Soothing homemade chicken broth with tender pulled chicken, garden vegetables and rice.",
    price: 9.9,
    category: "soups",
  },

  // --- LASAGNA ---
  {
    id: "chicken-lasagna",
    name: "Brazilian Chicken Lasagna",
    description:
      "Layers of delicate pasta, seasoned shredded chicken, rich cream sauce, and bubbling melted mozzarella cheese.",
    price: 18.9,
    category: "lasagna",
  },
  {
    id: "beef-lasagna",
    name: "Classic Beef Lasagna",
    description:
      "Hearty oven-baked lasagna layered with savory bolognese meat sauce, creamy béchamel and melted parmesan.",
    price: 18.9,
    category: "lasagna",
  },

  // --- FRESH SALADS ---
  {
    id: "grilled-chicken-salad",
    name: "Grilled Chicken Garden Salad",
    description:
      "Fresh crisp romaine and mixed greens tossed with tomatoes, cucumbers and tender sliced grilled chicken breast.",
    price: 11.9,
    category: "salads",
  },
  {
    id: "brazilian-steak-salad",
    name: "Brazilian Steak Salad",
    description:
      "Tender grilled beef strips over a bed of vibrant garden greens, cherry tomatoes, shaved red onion and house vinaigrette.",
    price: 14.9,
    category: "salads",
  },
  {
    id: "tropical-chicken-salad",
    name: "Tropical Chicken Salad",
    description:
      "Light salad with grilled chicken breast, fresh seasonal fruit slices, mixed greens and refreshing citrus dressing.",
    price: 12.9,
    category: "salads",
  },

  // --- KIDS MENU ---
  {
    id: "little-brazilian-plate",
    name: "Little Brazilian Plate",
    description:
      "Tender grilled steak or chicken strips served with kid-sized portions of white rice and mild beans.",
    price: 10.9,
    category: "kids",
  },
  {
    id: "chicken-tenders-fries",
    name: "Crispy Chicken Tenders & French Fries",
    description:
      "Golden crispy breaded chicken tenders served with seasoned crinkle french fries.",
    price: 10.9,
    category: "kids",
  },
  {
    id: "kraft-mac-cheese",
    name: "Kraft Mac & Cheese",
    description: "Classic creamy and cheesy favorite bowl for little ones.",
    price: 8.9,
    category: "kids",
  },

  // --- DESSERTS ---
  {
    id: "caramel-flan-pudim",
    name: "Brazilian Caramel Flan (Pudim)",
    description:
      "Silky smooth condensed milk flan bathed in rich golden amber caramel syrup. The undisputed crown jewel of Brazilian desserts.",
    price: 6.9,
    image: "/assets/dn/03_our_menu/menu-desserts-pudim.webp",
    category: "desserts",
    isLoved: true,
    badge: "Must Try",
  },
  {
    id: "tres-leches-cake",
    name: "Tres Leches Cake",
    description:
      "Ultra-moist sponge cake soaked in an authentic three-milk blend and crowned with light whipped cream.",
    price: 6.9,
    category: "desserts",
  },
  {
    id: "passion-fruit-mousse",
    name: "Passion Fruit Mousse (Mousse de Maracujá)",
    description:
      "Airy, velvety mousse crafted with tart Brazilian passion fruit and sweet condensed milk.",
    price: 7.9,
    category: "desserts",
  },
  {
    id: "pineapple-mousse",
    name: "Pineapple Mousse (Mousse de Abacaxi)",
    description:
      "Refreshing and creamy chilled tropical pineapple dessert with sweet fruit puree.",
    price: 7.9,
    category: "desserts",
  },
  {
    id: "churros-ice-cream",
    name: "Warm Churros with Ice Cream",
    description:
      "Crispy cinnamon-sugar churros filled with dulce de leche (doce de leite) paired with a scoop of vanilla ice cream.",
    price: 7.9,
    category: "desserts",
  },
  {
    id: "chocolate-truffles-brigadeiro",
    name: "Artisan Brigadeiros (6 Pieces)",
    description:
      "Traditional handcrafted Brazilian chocolate fudge truffles rolled in gourmet chocolate sprinkles.",
    price: 5.9,
    category: "desserts",
  },
  {
    id: "rice-pudim",
    name: "Sweet Rice Pudding (Arroz Doce)",
    description:
      "Warm creamy Brazilian rice pudding spiced with aromatic cinnamon and whole cloves.",
    price: 5.9,
    category: "desserts",
  },

  // --- EXTRA SIDES ---
  {
    id: "side-french-fries",
    name: "Crispy French Fries",
    description: "Generous basket of hot, golden seasoned french fries.",
    price: 5.9,
    category: "sides",
  },
  {
    id: "side-fried-yucca",
    name: "Fried Yucca (Mandioca Frita)",
    description: "Crisp golden cassava batons with a fluffy interior.",
    price: 6.9,
    category: "sides",
  },
  {
    id: "side-white-rice",
    name: "Brazilian White Rice",
    description: "Fluffy white rice sautéed with fresh garlic and olive oil.",
    price: 3.9,
    category: "sides",
  },
  {
    id: "side-black-beans",
    name: "Slow-Cooked Black Beans",
    description: "Savory seasoned Brazilian black beans with bay leaf and garlic.",
    price: 3.9,
    category: "sides",
  },
  {
    id: "side-farofa",
    name: "Toasted Farofa",
    description: "Crispy toasted manioc flour seasoned with butter and bacon bits.",
    price: 3.5,
    category: "sides",
  },
  {
    id: "side-vinagrete",
    name: "Fresh Vinagrete",
    description: "Diced tomatoes, onions, bell peppers and herbs in vinaigrette.",
    price: 3.0,
    category: "sides",
  },

  // --- BEVERAGES ---
  {
    id: "guarana-antarctica",
    name: "Guaraná Antarctica Can",
    description: "The iconic sparkling soda from the Amazon.",
    price: 3.0,
    category: "beverages",
  },
  {
    id: "guarana-antarctica-2l",
    name: "Guaraná Antarctica (2 Liter)",
    description: "Full 2-liter bottle of Brazilian Guaraná for the whole table.",
    price: 6.0,
    category: "beverages",
  },
  {
    id: "soda-cans",
    name: "Classic Soda Can",
    description: "Coke, Diet Coke, Sprite, Ginger Ale, Fanta Orange.",
    price: 2.5,
    category: "beverages",
  },
  {
    id: "natural-passion-fruit-juice",
    name: "Fresh Passion Fruit Juice (Suco de Maracujá)",
    description: "Refreshing natural passion fruit juice freshly chilled.",
    price: 5.0,
    category: "beverages",
  },
  {
    id: "natural-cashew-juice",
    name: "Natural Cashew Juice (Suco de Caju)",
    description: "Authentic Brazilian caju juice rich in tropical taste.",
    price: 5.0,
    category: "beverages",
  },
  {
    id: "bottled-spring-water",
    name: "Bottled Spring Water",
    description: "Pure refreshing spring water.",
    price: 2.0,
    category: "beverages",
  },
];
