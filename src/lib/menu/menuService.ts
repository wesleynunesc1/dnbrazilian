import {
  SELECTED_DISHES,
  MENU_CATEGORIES,
  SelectedDish,
  resolveCategoryNameFromSlug,
} from "@/lib/config/site";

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
  const resolvedName = resolveCategoryNameFromSlug(category);
  const items =
    resolvedName === "all"
      ? SELECTED_DISHES
      : SELECTED_DISHES.filter((item) => item.categoryName === resolvedName);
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
