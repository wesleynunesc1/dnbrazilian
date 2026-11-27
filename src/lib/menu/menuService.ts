import { SELECTED_DISHES, MENU_CATEGORIES, SelectedDish } from "@/lib/config/site";

export type MenuItem = SelectedDish;

/**
 * Service to fetch categories
 */
export async function getMenuCategories() {
  return MENU_CATEGORIES;
}

/**
 * Service to fetch menu items
 */
export async function getMenuItems(category?: string): Promise<{ items: SelectedDish[] }> {
  let items = SELECTED_DISHES;
  if (category && category !== "all") {
    items = items.filter(
      (item) => item.categoryName.toLowerCase().replace(/\s+/g, "-") === category
    );
  }
  return { items };
}

/**
 * Fetch favorite items for the homepage "Most Loved Dishes"
 */
export async function getMostLovedDishes(): Promise<{ items: SelectedDish[] }> {
  return {
    items: SELECTED_DISHES,
  };
}
