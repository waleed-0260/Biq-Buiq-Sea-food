export type MenuCategoryId =
  | "grilled"
  | "seafood"
  | "vegetables"
  | "desserts"
  | "drinks";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
}

export const menuCategories: MenuCategory[] = [
  { id: "grilled", label: "Grilled & BBQ", shortLabel: "Grilled" },
  { id: "seafood", label: "Fresh Seafood", shortLabel: "Seafood" },
  { id: "vegetables", label: "Vegetables & Sides", shortLabel: "Veggies" },
  { id: "desserts", label: "Desserts", shortLabel: "Desserts" },
  { id: "drinks", label: "Drinks", shortLabel: "Drinks" },
];

export interface MenuItem {
  id: string;
  name: string;
  nameCn?: string;
  description: string;
  price: number | null;
  category: MenuCategoryId;
  tags?: string[];
  isGrilled?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: "grilled-tiger-prawns",
    name: "Grilled Tiger Prawns",
    nameCn: "碳烤老虎虾",
    description:
      "Smoky charcoal-grilled tiger prawns, our most-praised dish on the grill.",
    price: null,
    category: "grilled",
    tags: ["Must Try", "Fan Fave"],
    isGrilled: true,
  },
  {
    id: "grilled-sotong",
    name: "Grilled Sotong (Squid)",
    nameCn: "烤苏东",
    description: "Charred and tender squid, lightly spiced over open coals.",
    price: 35,
    category: "grilled",
    tags: ["Popular"],
    isGrilled: true,
  },
  {
    id: "grilled-stingray",
    name: "Grilled Stingray with Sambal",
    nameCn: "参巴烤鱼鳐",
    description: "Wrapped in banana leaf, coal-grilled with house sambal.",
    price: 42,
    category: "grilled",
    tags: ["Signature"],
    isGrilled: true,
  },
  {
    id: "grilled-cencaru",
    name: "Grilled Cencaru Fish with Sambal",
    nameCn: "参巴烤鲭鱼",
    description: "Whole torpedo scad, grilled over charcoal with sambal.",
    price: 32,
    category: "grilled",
    isGrilled: true,
  },
  {
    id: "grilled-oysters",
    name: "Grilled Oysters (Garlic Butter)",
    nameCn: "蒜蓉牛油烤生蚝",
    description: "Fresh oysters grilled with garlic butter.",
    price: 28,
    category: "grilled",
    isGrilled: true,
  },
  {
    id: "grilled-lala-foil",
    name: "Grilled Lala in Foil (Garlic Chili)",
    nameCn: "锡纸蒜蓉辣椒蛤蜊",
    description: "Clams grilled in foil with garlic chili sauce.",
    price: 28,
    category: "grilled",
    isGrilled: true,
  },
  {
    id: "grilled-baby-octopus",
    name: "Grilled Baby Octopus",
    nameCn: "烤小章鱼",
    description: "Tender baby octopus, charcoal-grilled to order.",
    price: 35,
    category: "grilled",
    isGrilled: true,
  },
  {
    id: "grilled-corn",
    name: "Grilled Corn (Seasoned Butter)",
    nameCn: "牛油烤玉米",
    description: "Sweet corn on the cob, grilled with seasoned butter.",
    price: 8,
    category: "grilled",
    isGrilled: true,
  },
  {
    id: "lala-stir-fried",
    name: "Lala Stir-Fried (Garlic / Sambal)",
    nameCn: "蒜蓉/参巴炒蛤蜊",
    description: "Fresh clams wok-tossed with garlic or sambal, your choice.",
    price: 26,
    category: "seafood",
    tags: ["Popular"],
  },
  {
    id: "giant-cockles",
    name: "Giant Cockles (Kerang Besar)",
    nameCn: "大血蚶",
    description: "Blanched fresh giant cockles, served simple and briny.",
    price: 22,
    category: "seafood",
  },
  {
    id: "bamboo-clams",
    name: "Bamboo Clams",
    nameCn: "竹蛏",
    description: "Steamed with a light garlic sauce.",
    price: 32,
    category: "seafood",
  },
  {
    id: "butter-milk-prawns",
    name: "Butter Milk Prawns",
    nameCn: "牛奶牛油虾",
    description: "Wok-tossed prawns in a rich buttermilk sauce.",
    price: 45,
    category: "seafood",
  },
  {
    id: "salted-egg-sotong",
    name: "Salted Egg Yolk Sotong",
    nameCn: "咸蛋黄苏东",
    description: "Crispy squid tossed in savoury salted egg yolk sauce.",
    price: 32,
    category: "seafood",
  },
  {
    id: "grilled-lady-fingers",
    name: "Grilled Lady Fingers with Sambal",
    nameCn: "参巴烤羊角豆",
    description: "Okra grilled over charcoal, finished with sambal.",
    price: 12,
    category: "vegetables",
    isGrilled: true,
  },
  {
    id: "kangkong-belacan",
    name: "Kangkong Belacan",
    nameCn: "马来风光",
    description: "Stir-fried water spinach with shrimp paste chili.",
    price: 14,
    category: "vegetables",
  },
  {
    id: "sweet-potato-leaves",
    name: "Sweet Potato Leaves Stir-Fry",
    nameCn: "清炒番薯叶",
    description: "Simple wok-fried sweet potato leaves with garlic.",
    price: 12,
    category: "vegetables",
  },
  {
    id: "steamed-rice",
    name: "Steamed White Rice",
    nameCn: "白饭",
    description: "A bowl of steamed white rice.",
    price: 2,
    category: "vegetables",
  },
  {
    id: "coconut-pudding",
    name: "Coconut Pudding",
    nameCn: "椰奶布丁",
    description: "Silky chilled coconut pudding, a fan favourite finish.",
    price: 8,
    category: "desserts",
    tags: ["Fan Fave"],
  },
  {
    id: "coconut-water",
    name: "Coconut Water",
    nameCn: "椰子水",
    description: "Fresh young coconut water, served chilled.",
    price: 8,
    category: "drinks",
  },
  {
    id: "lime-juice",
    name: "Lime Juice",
    nameCn: "青柠汁",
    description: "Freshly squeezed lime juice.",
    price: 6,
    category: "drinks",
  },
  {
    id: "soya-bean",
    name: "Soya Bean",
    nameCn: "豆浆",
    description: "Classic chilled soya bean drink.",
    price: 5,
    category: "drinks",
  },
  {
    id: "soft-drinks",
    name: "Soft Drinks",
    nameCn: "汽水",
    description: "Assorted canned soft drinks.",
    price: 4,
    category: "drinks",
  },
  {
    id: "iced-chinese-tea",
    name: "Iced Chinese Tea",
    nameCn: "冰中国茶",
    description: "Refreshing iced Chinese tea.",
    price: 3,
    category: "drinks",
  },
];

export const isMarketPriceItem = (item: MenuItem) => item.price === null;

export const signatureItemIds = [
  "grilled-tiger-prawns",
  "grilled-stingray",
  "grilled-sotong",
  "grilled-oysters",
  "bamboo-clams",
  "coconut-pudding",
];

export const signatureItems = signatureItemIds
  .map((id) => menuItems.find((item) => item.id === id))
  .filter((item): item is MenuItem => Boolean(item));
