import { MenuItem, MENU_ITEMS, MENU_CATEGORIES } from "@/lib/config/site";

/**
 * Service to fetch categories
 */
export async function getMenuCategories() {
  return MENU_CATEGORIES;
}

/**
 * Service to fetch menu items
 */
export async function getMenuItems(category?: string): Promise<{ items: MenuItem[] }> {
  let items = MENU_ITEMS;
  if (category && category !== "all") {
    items = items.filter((item) => item.category === category);
  }
  return { items };
}

/**
 * Fetch favorite items for the homepage "Most Loved Dishes"
 */
export async function getMostLovedDishes(): Promise<{ items: MenuItem[] }> {
  const loved = MENU_ITEMS.filter((item) => item.isLoved);
  return {
    items: loved.length > 0 ? loved : MENU_ITEMS.slice(0, 3),
  };
}
