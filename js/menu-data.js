// Siggy's menu data — single source of truth for the Menu Explorer and Signature Favorites sections.
// Edit items here; the UI (index.html + main.js) renders directly from this file.
//
// Prices marked `verified: true` come from public listings (siggystemecula.com, Yelp, Grubhub, 2026).
// Everything else is a plausible demo value standing in until the owner confirms real menu pricing.

export const CATEGORIES = [
  { id: "breakfast", label: "Breakfast" },
  { id: "burgers", label: "Burgers" },
  { id: "sandwiches", label: "Sandwiches" },
  { id: "mexican", label: "Mexican Favorites" },
  { id: "classics", label: "Diner Classics" },
  { id: "sides", label: "Sides" },
  { id: "drinks", label: "Shakes & Drinks" },
  { id: "kids", label: "Kids" },
];

export const MENU_ITEMS = [
  // ---------- Breakfast ----------
  {
    id: "breakfast-burrito",
    name: "Siggy's Breakfast Burrito",
    description: "Scrambled eggs, crisped hash browns, cheddar, and your choice of meat, smothered in ranchera salsa.",
    price: 13.49,
    category: "breakfast",
    featured: true,
    verified: true,
  },
  {
    id: "country-fried-steak-eggs",
    name: "Country-Fried Steak & Eggs",
    description: "Hand-breaded steak under black pepper gravy, two eggs any style, hash browns.",
    price: 15.49,
    category: "breakfast",
  },
  {
    id: "griddle-stack",
    name: "Diner Griddle Stack",
    description: "Three buttermilk pancakes, whipped butter, warm syrup.",
    price: 10.99,
    category: "breakfast",
    featured: true,
  },
  {
    id: "corned-beef-hash",
    name: "Corned Beef Hash & Eggs",
    description: "House corned beef with crisped potatoes, two eggs your way.",
    price: 14.49,
    category: "breakfast",
  },
  {
    id: "huevos-rancheros",
    name: "Huevos Rancheros",
    description: "Fried eggs over corn tortillas, ranchera sauce, black beans, cotija.",
    price: 12.99,
    category: "breakfast",
    tag: "veg",
  },

  // ---------- Burgers ----------
  {
    id: "siggy-burger",
    name: "The Siggy Burger",
    description: "Half-pound patty, cheddar, lettuce, tomato, house sauce, brioche bun.",
    price: 13.99,
    category: "burgers",
  },
  {
    id: "pastrami-burger",
    name: "Pastrami Burger",
    description: "Half-pound patty stacked with hand-carved pastrami, swiss, and grilled onions.",
    price: 16.49,
    category: "burgers",
    featured: true,
  },
  {
    id: "bacon-ranch-burger",
    name: "Bacon Ranch Burger",
    description: "Applewood bacon, ranch, pepper jack, crispy onions.",
    price: 14.99,
    category: "burgers",
  },
  {
    id: "diner-double",
    name: "Diner Double",
    description: "Two patties, American cheese, special sauce, shredded lettuce.",
    price: 15.49,
    category: "burgers",
  },

  // ---------- Sandwiches ----------
  {
    id: "famous-pastrami",
    name: "Siggy's Famous Pastrami Sandwich",
    description: "Hand-carved pastrami piled high on grilled rye with spicy mustard and a half-sour pickle.",
    price: 16.99,
    category: "sandwiches",
    featured: true,
    verified: true,
  },
  {
    id: "reuben",
    name: "The Reuben",
    description: "Pastrami, sauerkraut, swiss, and thousand island on grilled rye.",
    price: 15.99,
    category: "sandwiches",
    featured: true,
  },
  {
    id: "turkey-club",
    name: "Turkey Club",
    description: "Roasted turkey, bacon, avocado, lettuce, and tomato on triple-decker toast.",
    price: 14.49,
    category: "sandwiches",
  },
  {
    id: "french-dip",
    name: "French Dip",
    description: "Slow-roasted beef piled on a toasted roll with warm au jus.",
    price: 15.49,
    category: "sandwiches",
  },
  {
    id: "grilled-cheese-soup",
    name: "Grilled Cheese & Tomato Soup",
    description: "Three-cheese blend on sourdough with a cup of soup.",
    price: 11.99,
    category: "sandwiches",
    tag: "veg",
  },

  // ---------- Mexican Favorites ----------
  {
    id: "carne-asada-burrito",
    name: "Carne Asada Burrito",
    description: "Grilled steak, rice, beans, pico de gallo, and guacamole in a flour tortilla.",
    price: 15.99,
    category: "mexican",
  },
  {
    id: "king-quesadilla",
    name: "King-Size Quesadilla",
    description: "Flour tortilla, melted jack and cheddar, choice of filling, pico, and sour cream.",
    price: 13.49,
    category: "mexican",
    verified: true,
  },
  {
    id: "street-tacos",
    name: "Street Tacos",
    description: "Three tacos, carne asada or al pastor, onion, cilantro, salsa verde.",
    price: 13.99,
    category: "mexican",
    tag: "spicy",
  },
  {
    id: "chicken-enchiladas",
    name: "Chicken Enchiladas",
    description: "Two corn tortillas, red sauce, rice, and beans.",
    price: 14.49,
    category: "mexican",
  },
  {
    id: "loaded-nachos",
    name: "Loaded Nachos",
    description: "Tortilla chips, queso, carnitas, jalapeños, pico, crema.",
    price: 13.99,
    category: "mexican",
    tag: "spicy",
  },

  // ---------- Diner Classics ----------
  {
    id: "fried-chicken-plate",
    name: "Fried Chicken Plate",
    description: "Buttermilk-brined, hand-breaded, with mashed potatoes, gravy, and a biscuit.",
    price: 16.49,
    category: "classics",
  },
  {
    id: "fish-and-chips",
    name: "Fish & Chips",
    description: "Beer-battered cod, hand-cut fries, tartar sauce, lemon.",
    price: 15.99,
    category: "classics",
  },
  {
    id: "meatloaf-plate",
    name: "Meatloaf Plate",
    description: "House meatloaf, brown gravy, mashed potatoes, seasonal vegetable.",
    price: 15.49,
    category: "classics",
  },
  {
    id: "chicken-fried-steak-dinner",
    name: "Chicken-Fried Steak Dinner",
    description: "Hand-breaded steak, pepper gravy, mashed potatoes, biscuit.",
    price: 16.99,
    category: "classics",
  },
  {
    id: "roast-turkey-dinner",
    name: "Roast Turkey Dinner",
    description: "Sliced turkey, stuffing, mashed potatoes, cranberry, gravy.",
    price: 15.99,
    category: "classics",
  },

  // ---------- Sides ----------
  {
    id: "onion-rings",
    name: "Golden Onion Rings",
    description: "Beer-battered and fried to order, served with ranch.",
    price: 6.99,
    category: "sides",
  },
  {
    id: "fries",
    name: "Crispy Fries",
    description: "Hand-cut and salted.",
    price: 4.99,
    category: "sides",
    tag: "veg",
  },
  {
    id: "chili-cup",
    name: "Cup of Chili",
    description: "House beef chili, cheddar, onion.",
    price: 5.99,
    category: "sides",
  },
  {
    id: "side-salad",
    name: "Side Salad",
    description: "Mixed greens, tomato, cucumber, choice of dressing.",
    price: 5.49,
    category: "sides",
    tag: "veg",
  },

  // ---------- Shakes & Drinks ----------
  {
    id: "hand-spun-shake",
    name: "Classic Hand-Spun Shake",
    description: "Vanilla, chocolate, or strawberry, whipped cream, cherry on top.",
    price: 7.99,
    category: "drinks",
    featured: true,
  },
  {
    id: "root-beer-float",
    name: "Root Beer Float",
    description: "House root beer over vanilla ice cream.",
    price: 6.49,
    category: "drinks",
  },
  {
    id: "coffee",
    name: "Fresh-Brewed Coffee",
    description: "Bottomless cup.",
    price: 3.49,
    category: "drinks",
  },
  {
    id: "fountain-soda",
    name: "Fountain Soda",
    description: "Bottomless.",
    price: 3.29,
    category: "drinks",
  },
  {
    id: "lemonade",
    name: "Fresh Lemonade",
    description: "Squeezed daily.",
    price: 3.99,
    category: "drinks",
  },

  // ---------- Kids ----------
  {
    id: "kids-grilled-cheese",
    name: "Kids Grilled Cheese",
    description: "Served with fries.",
    price: 7.49,
    category: "kids",
  },
  {
    id: "kids-burger",
    name: "Kids Burger",
    description: "Served with fries.",
    price: 8.49,
    category: "kids",
  },
  {
    id: "kids-pancakes",
    name: "Kids Pancakes",
    description: "Two buttermilk pancakes.",
    price: 6.99,
    category: "kids",
  },
];

export function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}
