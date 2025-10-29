export interface Recipe {
  title: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: string;
  ingredients: string[];
  instructions: string[];
  shoppingList: ShoppingList;
}

export interface ShoppingList {
  [category: string]: string[];
}
