export type Category =
  | "meat"
  | "seafood"
  | "vegetable"
  | "pasta"
  | "egg"
  | "soup"
  | "dessert";
export type Role = "main" | "side" | "soup" | "dessert";
export type CourseKey = "main" | "side" | "soup" | "dessert";
export type Cuisine = "chinese" | "western" | "international";
export type Country =
  | "japan"
  | "korea"
  | "france"
  | "italy"
  | "spain"
  | "india"
  | "mexico"
  | "thailand"
  | "vietnam"
  | "greece"
  | "portugal";
export type Protein =
  | "pork"
  | "beef"
  | "chicken"
  | "seafood"
  | "lamb"
  | "vegetable"
  | "other";
export type Difficulty = 1 | 2 | 3;
import { ADDITIONAL_RECIPES } from "./recipes.additional";

export interface LocalizedText {
  zh: string;
  en: string;
}

export interface Ingredient {
  name: LocalizedText;
  qty: number;
  unit: LocalizedText;
}

export interface Recipe {
  id: string;
  name: LocalizedText;
  category: Category;
  role: Role;
  cuisine?: Cuisine;
  country?: Country;
  premium?: boolean;
  protein?: Protein;
  description: LocalizedText;
  baseServings: number;
  cost: number;
  time: number;
  difficulty: Difficulty;
  ingredients: Ingredient[];
  seasonings: Ingredient[];
  steps: { zh: string[]; en: string[] };
  tip: LocalizedText;
}

export interface CategoryMeta {
  key: Category;
  label: LocalizedText;
  color: string;
  soft: string;
}

const u = {
  g: { zh: "克", en: "g" },
  ml: { zh: "毫升", en: "ml" },
  pc: { zh: "個", en: "pcs" },
  piece: { zh: "隻", en: "pcs" },
  clove: { zh: "瓣", en: "cloves" },
  slice: { zh: "片", en: "slices" },
  stalk: { zh: "條", en: "stalks" },
  tbsp: { zh: "湯匙", en: "tbsp" },
  tsp: { zh: "茶匙", en: "tsp" },
  box: { zh: "盒", en: "pack" },
  bunch: { zh: "束", en: "bunch" },
  grain: { zh: "粒", en: "pcs" },
  block: { zh: "塊", en: "pcs" },
  fish: { zh: "條", en: "whole" },
  pinch: { zh: "少許", en: "a pinch" },
} as const;

function ing(
  nameZh: string,
  nameEn: string,
  qty: number,
  unit: LocalizedText
): Ingredient {
  return { name: { zh: nameZh, en: nameEn }, qty, unit };
}

function season(
  nameZh: string,
  nameEn: string,
  qty: number,
  unit: LocalizedText
): Ingredient {
  return { name: { zh: nameZh, en: nameEn }, qty, unit };
}

type UnitKey = keyof typeof u;
type IngredientDraft = [nameZh: string, nameEn: string, qty: number, unit: UnitKey];

function westernRecipe(data: {
  id: string;
  name: LocalizedText;
  category: Category;
  role: Role;
  description: LocalizedText;
  cost: number;
  time: number;
  difficulty: Difficulty;
  ingredients: IngredientDraft[];
  seasonings: IngredientDraft[];
  steps: [zh: string, en: string][];
  tip: LocalizedText;
}): Recipe {
  return {
    ...data,
    cuisine: "western",
    baseServings: 2,
    ingredients: data.ingredients.map(([zh, en, qty, unit]) =>
      ing(zh, en, qty, u[unit])
    ),
    seasonings: data.seasonings.map(([zh, en, qty, unit]) =>
      season(zh, en, qty, u[unit])
    ),
    steps: {
      zh: data.steps.map(([zh]) => zh),
      en: data.steps.map(([, en]) => en),
    },
  };
}

function internationalRecipe(data: {
  id: string;
  name: LocalizedText;
  country: Country;
  category: Category;
  role: Role;
  description: LocalizedText;
  cost: number;
  time: number;
  difficulty: Difficulty;
  ingredients: IngredientDraft[];
  seasonings: IngredientDraft[];
  steps: [zh: string, en: string][];
  tip: LocalizedText;
  protein?: Protein;
}): Recipe {
  return {
    ...data,
    cuisine: "international",
    premium: true,
    baseServings: 2,
    ingredients: data.ingredients.map(([zh, en, qty, unit]) =>
      ing(zh, en, qty, u[unit])
    ),
    seasonings: data.seasonings.map(([zh, en, qty, unit]) =>
      season(zh, en, qty, u[unit])
    ),
    steps: {
      zh: data.steps.map(([zh]) => zh),
      en: data.steps.map(([, en]) => en),
    },
  };
}

export const COUNTRIES: { key: Country; label: LocalizedText }[] = [
  { key: "japan", label: { zh: "日本", en: "Japan" } },
  { key: "korea", label: { zh: "韓國", en: "South Korea" } },
  { key: "france", label: { zh: "法國", en: "France" } },
  { key: "italy", label: { zh: "意大利", en: "Italy" } },
  { key: "spain", label: { zh: "西班牙", en: "Spain" } },
  { key: "india", label: { zh: "印度", en: "India" } },
  { key: "mexico", label: { zh: "墨西哥", en: "Mexico" } },
  { key: "thailand", label: { zh: "泰國", en: "Thailand" } },
  { key: "vietnam", label: { zh: "越南", en: "Vietnam" } },
  { key: "greece", label: { zh: "希臘", en: "Greece" } },
  { key: "portugal", label: { zh: "葡萄牙", en: "Portugal" } },
];

export const COUNTRY_MAP = Object.fromEntries(
  COUNTRIES.map((country) => [country.key, country])
) as Record<Country, (typeof COUNTRIES)[number]>;

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "meat",
    label: { zh: "肉類", en: "Meat" },
    color: "#B85C45",
    soft: "#F3E1D9",
  },
  {
    key: "seafood",
    label: { zh: "海鮮", en: "Seafood" },
    color: "#4E7C86",
    soft: "#DFEBED",
  },
  {
    key: "vegetable",
    label: { zh: "蔬菜", en: "Vegetables" },
    color: "#5C7A4E",
    soft: "#E5ECDD",
  },
  {
    key: "pasta",
    label: { zh: "意粉", en: "Pasta" },
    color: "#A97943",
    soft: "#F1E7D8",
  },
  {
    key: "egg",
    label: { zh: "蛋類", en: "Eggs" },
    color: "#B8892E",
    soft: "#F4EAD3",
  },
  {
    key: "soup",
    label: { zh: "湯品", en: "Soup" },
    color: "#8A6A4F",
    soft: "#EEE3D8",
  },
  {
    key: "dessert",
    label: { zh: "甜品", en: "Desserts" },
    color: "#A45D78",
    soft: "#F2E2E9",
  },
];

export const CATEGORY_MAP: Record<Category, CategoryMeta> = CATEGORIES.reduce(
  (acc, item) => {
    acc[item.key] = item;
    return acc;
  },
  {} as Record<Category, CategoryMeta>
);

export const RECIPES: Recipe[] = [
  // ---------------------------------------------------------------- MEAT
  {
    id: "black-bean-ribs",
    name: { zh: "豉汁蒸排骨", en: "Steamed Pork Ribs with Black Bean" },
    category: "meat",
    role: "main",
    description: {
      zh: "豆豉與蒜蓉的鹹香滲入排骨，蒸出來嫩滑多汁，是白飯的最佳拍檔。",
      en: "Fermented black beans and garlic steam into tender, juicy ribs—an irresistible partner for white rice.",
    },
    baseServings: 2,
    cost: 38,
    time: 30,
    difficulty: 2,
    ingredients: [
      ing("排骨", "Pork ribs", 300, u.g),
      ing("豆豉", "Fermented black beans", 1, u.tbsp),
      ing("蒜頭", "Garlic", 2, u.clove),
      ing("紅椒", "Red chilli", 0.5, u.pc),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tbsp),
      season("蠔油", "Oyster sauce", 1, u.tsp),
      season("糖", "Sugar", 0.5, u.tsp),
      season("生粉", "Cornstarch", 1, u.tsp),
      season("油", "Oil", 1, u.tsp),
    ],
    steps: {
      zh: [
        "排骨沖洗乾淨，抹乾水分，加入生抽、蠔油、糖、生粉及油拌勻，醃 15 分鐘。",
        "豆豉略剁碎，蒜頭切蓉，紅椒切粒，拌入排骨中。",
        "將排骨平鋪在碟上，水滾後大火蒸 12–15 分鐘至熟透。",
        "取出後撒上少許紅椒粒，趁熱享用。",
      ],
      en: [
        "Rinse and dry the ribs. Mix with light soy sauce, oyster sauce, sugar, cornstarch and oil. Marinate for 15 minutes.",
        "Roughly chop the black beans, mince the garlic and dice the chilli. Fold into the ribs.",
        "Spread the ribs on a plate and steam over high heat for 12–15 minutes until cooked through.",
        "Scatter with a little diced chilli and serve hot with rice.",
      ],
    },
    tip: {
      zh: "排骨買回來先用清水浸 10 分鐘，蒸出來更清爽。",
      en: "Soak the ribs in water for 10 minutes first for a cleaner, fresher taste.",
    },
  },
  {
    id: "cola-wings",
    name: { zh: "可樂雞翼", en: "Coca-Cola Chicken Wings" },
    category: "meat",
    role: "main",
    description: {
      zh: "可樂的焦糖甜味讓雞翼油亮入味，簡單幾個步驟就有茶餐廳風味。",
      en: "Cola's caramel sweetness gives these glossy wings an instant cha chaan teng flavour with almost no effort.",
    },
    baseServings: 2,
    cost: 32,
    time: 25,
    difficulty: 1,
    ingredients: [
      ing("雞翼", "Chicken wings", 8, u.piece),
      ing("可樂", "Cola", 200, u.ml),
      ing("薑", "Ginger", 3, u.slice),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tbsp),
      season("老抽", "Dark soy sauce", 0.5, u.tsp),
    ],
    steps: {
      zh: [
        "雞翼洗淨抹乾，用少許鹽醃 10 分鐘。",
        "鑊中下少許油，將雞翼兩面煎至金黃。",
        "加入薑片、生抽、老抽及可樂，煮滾後轉中小火炆 12 分鐘。",
        "最後開大火收汁，讓每隻雞翼都裹上亮亮的醬汁。",
      ],
      en: [
        "Wash and dry the wings, then season with a pinch of salt for 10 minutes.",
        "Heat a little oil in a pan and brown the wings on both sides.",
        "Add ginger, light soy sauce, dark soy sauce and cola. Bring to a boil, then simmer for 12 minutes.",
        "Turn up the heat to reduce the sauce until every wing is glossy and coated.",
      ],
    },
    tip: {
      zh: "收汁時要不時翻動，可樂含糖容易黏底。",
      en: "Keep turning the wings while reducing—the sugary cola can catch on the pan.",
    },
  },
  {
    id: "mapo-tofu",
    name: { zh: "麻婆豆腐", en: "Mapo Tofu" },
    category: "meat",
    role: "main",
    description: {
      zh: "嫩滑豆腐吸滿麻辣肉末醬汁，一碟就可以送兩碗飯。",
      en: "Silky tofu soaking up a spicy minced-pork sauce—one plate is enough for two bowls of rice.",
    },
    baseServings: 2,
    cost: 30,
    time: 20,
    difficulty: 1,
    ingredients: [
      ing("軟豆腐", "Silken tofu", 1, u.box),
      ing("免治豬肉", "Minced pork", 100, u.g),
      ing("蒜頭", "Garlic", 2, u.clove),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("豆瓣醬", "Chilli bean paste", 1, u.tbsp),
      season("生抽", "Light soy sauce", 1, u.tsp),
      season("花椒粉", "Sichuan peppercorn powder", 0.5, u.tsp),
      season("生粉水", "Cornstarch slurry", 2, u.tbsp),
    ],
    steps: {
      zh: [
        "豆腐切小方塊，放入加鹽的滾水中略煮 2 分鐘，撈起瀝乾。",
        "鑊中下油，炒香蒜蓉及豆瓣醬，加入免治豬肉炒散至變色。",
        "加入生抽及少許水，放入豆腐輕推拌勻，小火煮 5 分鐘。",
        "淋入生粉水勾芡，撒上花椒粉及蔥花即成。",
      ],
      en: [
        "Cut the tofu into small cubes and blanch in salted boiling water for 2 minutes. Drain.",
        "Heat oil, fry the garlic and chilli bean paste until fragrant, then add the pork and stir-fry until browned.",
        "Add soy sauce and a splash of water, then gently fold in the tofu. Simmer for 5 minutes.",
        "Thicken with cornstarch slurry, then finish with Sichuan pepper and spring onion.",
      ],
    },
    tip: {
      zh: "用鍋鏟背輕推豆腐，不要大力翻炒，才能保持完整。",
      en: "Push the tofu gently with the back of a spatula—stirring too hard will break it up.",
    },
  },
  {
    id: "onion-pork-chop",
    name: { zh: "洋蔥豬扒", en: "Pan-fried Pork Chops with Onion" },
    category: "meat",
    role: "main",
    description: {
      zh: "豬扒煎得金黃，洋蔥炒到微甜，醬汁濃郁又不膩。",
      en: "Golden pork chops and sweet caramelised onion in a savoury sauce—comforting and never heavy.",
    },
    baseServings: 2,
    cost: 36,
    time: 25,
    difficulty: 2,
    ingredients: [
      ing("豬扒", "Pork chops", 2, u.block),
      ing("洋蔥", "Onion", 1, u.pc),
      ing("蒜頭", "Garlic", 1, u.clove),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tbsp),
      season("糖", "Sugar", 0.5, u.tsp),
      season("生粉", "Cornstarch", 1, u.tsp),
      season("黑椒", "Black pepper", 0.25, u.tsp),
    ],
    steps: {
      zh: [
        "豬扒用刀背略拍鬆，加入生抽、糖、生粉及黑椒醃 15 分鐘。",
        "洋蔥切絲，蒜頭切蓉。鑊中下油，將豬扒兩面煎至金黃，盛起。",
        "原鑊炒香蒜蓉及洋蔥，加入少許水煮至洋蔥變軟。",
        "放回豬扒，小火炆 3 分鐘，讓醬汁掛在豬扒上。",
      ],
      en: [
        "Tenderise the pork chops with the back of a knife. Marinate with soy sauce, sugar, cornstarch and pepper for 15 minutes.",
        "Slice the onion and mince the garlic. Pan-fry the chops until golden on both sides, then set aside.",
        "In the same pan, fry the garlic and onion with a splash of water until soft.",
        "Return the chops and simmer for 3 minutes so the sauce clings to the meat.",
      ],
    },
    tip: {
      zh: "豬扒煎好後靜置 2 分鐘才切，肉汁更飽滿。",
      en: "Rest the chops for 2 minutes before serving to keep the juices in.",
    },
  },
  {
    id: "curry-potato-wings",
    name: { zh: "咖喱薯仔炆雞翼", en: "Curry Chicken Wings with Potato" },
    category: "meat",
    role: "main",
    description: {
      zh: "薯仔炆到粉糯，咖喱汁微辣帶甜，是冬天最暖的一鍋。",
      en: "Potatoes simmered until fluffy in a gently spicy, lightly sweet curry—winter comfort in one pot.",
    },
    baseServings: 2,
    cost: 34,
    time: 35,
    difficulty: 1,
    ingredients: [
      ing("雞翼", "Chicken wings", 8, u.piece),
      ing("薯仔", "Potato", 2, u.pc),
      ing("紅蘿蔔", "Carrot", 1, u.stalk),
      ing("洋蔥", "Onion", 0.5, u.pc),
    ],
    seasonings: [
      season("咖喱粉", "Curry powder", 1.5, u.tbsp),
      season("生抽", "Light soy sauce", 1, u.tsp),
      season("糖", "Sugar", 0.5, u.tsp),
      season("椰漿", "Coconut milk", 100, u.ml),
    ],
    steps: {
      zh: [
        "雞翼洗淨抹乾，薯仔及紅蘿蔔切塊，洋蔥切絲。",
        "鑊中下油，炒香洋蔥及咖喱粉，加入雞翼煎至表面金黃。",
        "加入薯仔、紅蘿蔔、生抽、糖及清水至蓋過食材，煮滾後轉小火炆 20 分鐘。",
        "倒入椰漿拌勻，再煮 3 分鐘至汁濃即可。",
      ],
      en: [
        "Wash and dry the wings. Cut the potato and carrot into chunks, and slice the onion.",
        "Heat oil, fry the onion and curry powder until fragrant, then brown the wings.",
        "Add potato, carrot, soy sauce, sugar and enough water to cover. Boil, then simmer for 20 minutes.",
        "Stir in the coconut milk and cook for 3 more minutes until the sauce thickens.",
      ],
    },
    tip: {
      zh: "咖喱粉先用油炒過，香氣會更突出。",
      en: "Frying the curry powder in oil first releases a much deeper aroma.",
    },
  },
  {
    id: "sweet-sour-pork",
    name: { zh: "咕嚕肉", en: "Sweet and Sour Pork" },
    category: "meat",
    role: "main",
    description: {
      zh: "外脆內嫩的豬肉裹上酸甜茄汁，配菠蘿與青紅椒，色彩熱鬧。",
      en: "Crisp pork in a tangy tomato glaze with pineapple and peppers—colourful, lively and hard to stop eating.",
    },
    baseServings: 2,
    cost: 42,
    time: 35,
    difficulty: 2,
    ingredients: [
      ing("梅頭豬肉", "Pork shoulder", 250, u.g),
      ing("菠蘿", "Pineapple", 2, u.slice),
      ing("青椒", "Green pepper", 0.5, u.pc),
      ing("紅椒", "Red pepper", 0.5, u.pc),
    ],
    seasonings: [
      season("茄汁", "Tomato ketchup", 2, u.tbsp),
      season("糖", "Sugar", 1, u.tbsp),
      season("醋", "Vinegar", 1, u.tbsp),
      season("生粉", "Cornstarch", 2, u.tbsp),
    ],
    steps: {
      zh: [
        "豬肉切塊，用少許鹽及生抽醃 10 分鐘，均勻撲上生粉。",
        "鑊中燒熱油，將豬肉炸至金黃酥脆，撈起瀝油。",
        "另起鑊炒香青紅椒及菠蘿，加入茄汁、糖、醋及少許水煮成醬汁。",
        "倒入炸好的豬肉快速兜勻，讓每塊都裹上醬汁即成。",
      ],
      en: [
        "Cut the pork into chunks, season with salt and soy sauce for 10 minutes, then coat evenly in cornstarch.",
        "Heat oil and deep-fry the pork until golden and crisp. Drain.",
        "In another pan, stir-fry the peppers and pineapple, then add ketchup, sugar, vinegar and a splash of water.",
        "Toss the fried pork through the sauce quickly so every piece is coated.",
      ],
    },
    tip: {
      zh: "豬肉炸兩次會更脆：第一次炸熟，第二次大火炸 30 秒。",
      en: "Double-fry for extra crunch: once to cook through, then 30 seconds on high heat.",
    },
  },
  {
    id: "black-pepper-beef",
    name: { zh: "黑椒牛柳", en: "Black Pepper Beef" },
    category: "meat",
    role: "main",
    description: {
      zh: "牛柳嫩滑，黑椒醬汁惹味，炒起來鑊氣十足。",
      en: "Tender beef strips in a punchy black pepper sauce with proper wok energy.",
    },
    baseServings: 2,
    cost: 55,
    time: 20,
    difficulty: 1,
    ingredients: [
      ing("牛柳", "Beef tenderloin", 250, u.g),
      ing("洋蔥", "Onion", 0.5, u.pc),
      ing("青椒", "Green pepper", 1, u.pc),
    ],
    seasonings: [
      season("黑椒碎", "Cracked black pepper", 1, u.tsp),
      season("生抽", "Light soy sauce", 1, u.tbsp),
      season("蠔油", "Oyster sauce", 1, u.tsp),
      season("生粉", "Cornstarch", 1, u.tsp),
    ],
    steps: {
      zh: [
        "牛柳切條，加入生抽、生粉及一半黑椒醃 10 分鐘。",
        "洋蔥及青椒切絲。鑊燒熱後下油，大火快炒牛柳至變色，盛起。",
        "原鑊炒香洋蔥及青椒，加入蠔油及少許水。",
        "放回牛柳，撒上餘下黑椒，大火快炒 30 秒即成。",
      ],
      en: [
        "Slice the beef into strips and marinate with soy sauce, cornstarch and half the pepper for 10 minutes.",
        "Slice the onion and pepper. Heat a wok with oil and quickly sear the beef until it changes colour. Set aside.",
        "In the same wok, fry the onion and pepper, then add oyster sauce and a splash of water.",
        "Return the beef, scatter the remaining pepper and stir-fry on high for 30 seconds.",
      ],
    },
    tip: {
      zh: "牛柳不要炒太久，變色後盛起，最後回鑊才嫩。",
      en: "Don't overcook the beef—remove it as soon as it browns and return it at the end.",
    },
  },
  {
    id: "steamed-chicken-mushroom",
    name: { zh: "香菇蒸雞", en: "Steamed Chicken with Shiitake" },
    category: "meat",
    role: "main",
    description: {
      zh: "冬菇的香氣滲進雞肉，蒸盤底的汁用來拌飯一流。",
      en: "Shiitake aroma seeps into the chicken, and the juices at the bottom of the plate are made for rice.",
    },
    baseServings: 2,
    cost: 40,
    time: 30,
    difficulty: 1,
    ingredients: [
      ing("雞件", "Chicken pieces", 500, u.g),
      ing("冬菇", "Shiitake mushrooms", 4, u.pc),
      ing("薑", "Ginger", 3, u.slice),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tbsp),
      season("蠔油", "Oyster sauce", 1, u.tsp),
      season("糖", "Sugar", 0.5, u.tsp),
      season("生粉", "Cornstarch", 1, u.tsp),
    ],
    steps: {
      zh: [
        "冬菇浸軟後切片，雞件洗淨抹乾。",
        "雞件加入生抽、蠔油、糖、生粉、薑片及冬菇拌勻，醃 15 分鐘。",
        "將雞件平鋪在深碟上，水滾後大火蒸 15–18 分鐘。",
        "取出撒上蔥花，靜置 2 分鐘再開蓋，肉汁更清。",
      ],
      en: [
        "Soak the shiitake until soft, then slice. Wash and dry the chicken.",
        "Mix the chicken with soy sauce, oyster sauce, sugar, cornstarch, ginger and mushrooms. Marinate for 15 minutes.",
        "Spread the chicken on a deep plate and steam over high heat for 15–18 minutes.",
        "Scatter with spring onion and rest for 2 minutes before serving.",
      ],
    },
    tip: {
      zh: "用雞髀肉比雞胸更滑，蒸的時間也更容易掌握。",
      en: "Thigh meat stays juicier than breast and is more forgiving to steam.",
    },
  },

  // ------------------------------------------------------------- SEAFOOD
  {
    id: "steamed-sea-bass",
    name: { zh: "清蒸鱸魚", en: "Steamed Sea Bass" },
    category: "seafood",
    role: "main",
    description: {
      zh: "薑蔥與滾油帶出魚的鮮甜，簡單就是最好。",
      en: "Ginger, spring onion and sizzling oil lift the fish's natural sweetness. Simple really is best.",
    },
    baseServings: 2,
    cost: 58,
    time: 25,
    difficulty: 2,
    ingredients: [
      ing("鱸魚", "Sea bass", 1, u.fish),
      ing("薑", "Ginger", 5, u.slice),
      ing("蔥", "Spring onion", 2, u.stalk),
    ],
    seasonings: [
      season("蒸魚豉油", "Seasoned soy sauce for seafood", 2, u.tbsp),
      season("油", "Oil", 1, u.tbsp),
    ],
    steps: {
      zh: [
        "魚洗淨抹乾，兩面各劃一刀，碟底鋪上薑片及蔥段。",
        "將魚放上碟，魚身再放幾片薑，水滾後大火蒸 8–10 分鐘。",
        "取出倒掉碟中水分，拿走舊薑蔥，鋪上新鮮蔥絲。",
        "淋上蒸魚豉油，再將燒至冒煙的熱油淋在蔥絲上。",
      ],
      en: [
        "Clean and dry the fish, score both sides, and lay ginger and spring onion on the plate.",
        "Place the fish on top with a few more ginger slices. Steam over high heat for 8–10 minutes.",
        "Pour away the water on the plate, remove the old aromatics and top with fresh spring onion.",
        "Drizzle with seasoned soy sauce, then pour smoking-hot oil over the spring onion.",
      ],
    },
    tip: {
      zh: "魚眼凸出、魚肉離骨就是熟了，不要蒸過頭。",
      en: "The fish is done when the eyes bulge and the flesh pulls from the bone—don't overcook it.",
    },
  },
  {
    id: "garlic-shrimp",
    name: { zh: "蒜蓉炒蝦仁", en: "Garlic Stir-fried Shrimp" },
    category: "seafood",
    role: "main",
    description: {
      zh: "爽彈蝦仁裹著蒜香，五分鐘上碟的快手菜。",
      en: "Bouncy shrimp coated in garlic—a five-minute dinner hero.",
    },
    baseServings: 2,
    cost: 48,
    time: 15,
    difficulty: 1,
    ingredients: [
      ing("蝦仁", "Shrimp", 250, u.g),
      ing("蒜頭", "Garlic", 4, u.clove),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("鹽", "Salt", 0.25, u.tsp),
      season("白胡椒粉", "White pepper", 0.25, u.tsp),
      season("油", "Oil", 1, u.tbsp),
    ],
    steps: {
      zh: [
        "蝦仁去腸洗淨，用鹽及白胡椒粉醃 5 分鐘。",
        "蒜頭切蓉，蔥切段。鑊燒熱下油，炒香蒜蓉。",
        "加入蝦仁大火快炒至轉色，約 2 分鐘。",
        "加入蔥段兜勻，試味後即成。",
      ],
      en: [
        "Devein and wash the shrimp, then season with salt and white pepper for 5 minutes.",
        "Mince the garlic and cut the spring onion into lengths. Heat oil and fry the garlic until fragrant.",
        "Add the shrimp and stir-fry over high heat for about 2 minutes until pink.",
        "Toss in the spring onion, taste and serve.",
      ],
    },
    tip: {
      zh: "蝦仁用廚房紙吸乾水分，炒起來更爽脆。",
      en: "Pat the shrimp completely dry before cooking for a snappier texture.",
    },
  },
  {
    id: "soy-prawns",
    name: { zh: "豉油皇煎蝦", en: "Pan-fried Prawns in Soy Sauce" },
    category: "seafood",
    role: "main",
    description: {
      zh: "蝦殼煎到香脆，豉油糖汁緊緊掛在蝦身上，連殼都想食。",
      en: "Prawns pan-fried until the shells crisp, lacquered in a soy-sugar glaze you'll want to lick off.",
    },
    baseServings: 2,
    cost: 52,
    time: 15,
    difficulty: 1,
    ingredients: [
      ing("中蝦", "Prawns", 300, u.g),
      ing("薑", "Ginger", 2, u.slice),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1.5, u.tbsp),
      season("糖", "Sugar", 0.5, u.tsp),
      season("酒", "Cooking wine", 1, u.tsp),
    ],
    steps: {
      zh: [
        "蝦剪去鬚腳，挑走蝦腸，洗淨抹乾。",
        "鑊中下油，將蝦平鋪煎至兩面金黃。",
        "加入薑片及蔥段炒香，灒酒。",
        "加入生抽及糖，大火快炒至汁收乾，蝦身油亮即成。",
      ],
      en: [
        "Trim the prawn whiskers, devein, wash and dry well.",
        "Heat oil and lay the prawns flat to sear until golden on both sides.",
        "Add ginger and spring onion, then splash in the cooking wine.",
        "Add soy sauce and sugar, stir-fry on high until the glaze reduces and the prawns shine.",
      ],
    },
    tip: {
      zh: "蝦要抹得夠乾才煎，否則容易彈油又不夠香。",
      en: "Dry the prawns thoroughly before frying—wet prawns spatter and won't brown properly.",
    },
  },
  {
    id: "garlic-scallops",
    name: {
      zh: "蒜蓉粉絲蒸扇貝",
      en: "Steamed Scallops with Garlic and Vermicelli",
    },
    category: "seafood",
    role: "main",
    description: {
      zh: "粉絲吸盡蒜蓉與扇貝汁，鮮甜得一滴都不想浪費。",
      en: "Vermicelli soaks up garlic and scallop juices—so sweet you won't want to waste a drop.",
    },
    baseServings: 2,
    cost: 60,
    time: 25,
    difficulty: 2,
    ingredients: [
      ing("扇貝", "Scallops", 6, u.pc),
      ing("粉絲", "Vermicelli", 1, u.bunch),
      ing("蒜頭", "Garlic", 5, u.clove),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tbsp),
      season("蠔油", "Oyster sauce", 1, u.tsp),
      season("油", "Oil", 1, u.tbsp),
    ],
    steps: {
      zh: [
        "粉絲浸軟剪段，扇貝洗淨，將粉絲鋪在扇貝殼上。",
        "蒜頭切蓉，一半用油炒香，與生蒜蓉拌勻。",
        "將蒜蓉鋪在扇貝上，淋上生抽及蠔油調成的汁。",
        "水滾後大火蒸 6–8 分鐘，取出撒上蔥花，淋上熱油。",
      ],
      en: [
        "Soak the vermicelli until soft and cut into lengths. Clean the scallops and lay vermicelli on each shell.",
        "Mince the garlic. Fry half in oil until fragrant, then mix with the raw garlic.",
        "Spoon the garlic over the scallops and drizzle with a mix of soy sauce and oyster sauce.",
        "Steam over high heat for 6–8 minutes. Finish with spring onion and a drizzle of hot oil.",
      ],
    },
    tip: {
      zh: "蒸的時間視乎扇貝大小，肉一收縮變白就要取出。",
      en: "Steaming time depends on scallop size—take them out as soon as the flesh turns opaque.",
    },
  },
  {
    id: "pan-seared-salmon",
    name: { zh: "香煎三文魚", en: "Pan-seared Salmon with Lemon" },
    category: "seafood",
    role: "main",
    cuisine: "western",
    description: {
      zh: "外皮煎得香脆，魚肉仍然粉嫩，檸檬一擠就清新起來。",
      en: "Crisp skin, blushing pink flesh, and a squeeze of lemon to keep it bright.",
    },
    baseServings: 2,
    cost: 65,
    time: 15,
    difficulty: 1,
    ingredients: [
      ing("三文魚柳", "Salmon fillets", 2, u.block),
      ing("檸檬", "Lemon", 0.5, u.pc),
    ],
    seasonings: [
      season("鹽", "Salt", 0.25, u.tsp),
      season("黑椒", "Black pepper", 0.25, u.tsp),
      season("牛油", "Butter", 1, u.tsp),
    ],
    steps: {
      zh: [
        "三文魚用廚房紙抹乾，兩面撒鹽及黑椒。",
        "鑊中下牛油，中火預熱後將魚皮向下放入。",
        "煎 3–4 分鐘至魚皮金黃，翻面再煎 2 分鐘。",
        "上碟後擠上檸檬汁，靜置 1 分鐘再享用。",
      ],
      en: [
        "Pat the salmon dry and season both sides with salt and pepper.",
        "Heat butter in a pan over medium heat, then place the salmon skin-side down.",
        "Cook for 3–4 minutes until the skin is golden, then flip and cook for 2 more minutes.",
        "Plate, squeeze over lemon and rest for 1 minute before serving.",
      ],
    },
    tip: {
      zh: "魚皮要夠乾、鑊要夠熱，才會煎得脆。",
      en: "Dry skin and a hot pan are the secrets to crisp salmon skin.",
    },
  },
  {
    id: "squid-broccoli",
    name: { zh: "蠔油西蘭花炒魷魚", en: "Squid and Broccoli in Oyster Sauce" },
    category: "seafood",
    role: "main",
    description: {
      zh: "爽脆魷魚與西蘭花，蠔油芡汁把所有鮮味連在一起。",
      en: "Springy squid and broccoli brought together by a glossy oyster sauce.",
    },
    baseServings: 2,
    cost: 45,
    time: 20,
    difficulty: 2,
    ingredients: [
      ing("魷魚", "Squid", 250, u.g),
      ing("西蘭花", "Broccoli", 1, u.pc),
      ing("蒜頭", "Garlic", 2, u.clove),
    ],
    seasonings: [
      season("蠔油", "Oyster sauce", 1.5, u.tbsp),
      season("生抽", "Light soy sauce", 1, u.tsp),
      season("生粉", "Cornstarch", 1, u.tsp),
    ],
    steps: {
      zh: [
        "魷魚切花刀再切塊，西蘭花切細朵，蒜頭切蓉。",
        "西蘭花放入鹽水滾 2 分鐘，撈起瀝乾。",
        "鑊中下油炒香蒜蓉，加入魷魚大火快炒至捲起。",
        "加入西蘭花、蠔油及生抽兜勻，淋入生粉水收汁。",
      ],
      en: [
        "Score the squid in a crosshatch and cut into pieces. Cut the broccoli into small florets and mince the garlic.",
        "Blanch the broccoli in salted water for 2 minutes, then drain.",
        "Heat oil, fry the garlic, then add the squid and stir-fry on high until it curls.",
        "Add broccoli, oyster sauce and soy sauce, then thicken with cornstarch slurry.",
      ],
    },
    tip: {
      zh: "魷魚炒到剛剛捲起就夠，過熟會變韌。",
      en: "Cook the squid just until it curls—any longer and it turns rubbery.",
    },
  },

  // ----------------------------------------------------------- VEGETABLE
  {
    id: "garlic-choy-sum",
    name: { zh: "蒜蓉炒菜心", en: "Garlic Stir-fried Choy Sum" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "簡單一碟翠綠菜心，蒜香清爽，是餐桌上不可或缺的平衡。",
      en: "A simple plate of vivid greens with garlic—the balance every dinner table needs.",
    },
    baseServings: 2,
    cost: 18,
    time: 10,
    difficulty: 1,
    ingredients: [
      ing("菜心", "Choy sum", 400, u.g),
      ing("蒜頭", "Garlic", 3, u.clove),
    ],
    seasonings: [
      season("鹽", "Salt", 0.25, u.tsp),
      season("油", "Oil", 1, u.tbsp),
    ],
    steps: {
      zh: [
        "菜心洗淨，較粗的莖部略切開，蒜頭切蓉。",
        "鑊燒熱下油，爆香蒜蓉。",
        "加入菜心大火快炒，沿鑊邊加少許水。",
        "炒至葉片變軟，加鹽調味即成。",
      ],
      en: [
        "Wash the choy sum, split any thick stems and mince the garlic.",
        "Heat oil in a wok and fry the garlic until fragrant.",
        "Add the greens and stir-fry on high with a splash of water at the edge of the wok.",
        "Cook until the leaves soften, season with salt and serve.",
      ],
    },
    tip: {
      zh: "菜心不要炒太久，保持翠綠和爽脆最重要。",
      en: "Keep it quick—bright green and crisp is the goal.",
    },
  },
  {
    id: "oyster-lettuce",
    name: { zh: "蠔油生菜", en: "Oyster Sauce Lettuce" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "生菜灼得爽脆，淋上甜甜的蠔油，是最溫柔的一碟青菜。",
      en: "Crisp blanched lettuce with a sweet oyster sauce—the gentlest plate of greens.",
    },
    baseServings: 2,
    cost: 16,
    time: 8,
    difficulty: 1,
    ingredients: [
      ing("生菜", "Lettuce", 1, u.pc),
      ing("蒜頭", "Garlic", 2, u.clove),
    ],
    seasonings: [
      season("蠔油", "Oyster sauce", 1, u.tbsp),
      season("糖", "Sugar", 0.25, u.tsp),
      season("油", "Oil", 1, u.tsp),
    ],
    steps: {
      zh: [
        "生菜逐片洗淨，瀝乾水分；蒜頭切蓉。",
        "鑊中燒滾水，加少許油及鹽，將生菜灼 30 秒後撈起。",
        "生菜瀝乾排在碟上。",
        "熱油炒香蒜蓉，加入蠔油、糖及少許水煮滾，淋在生菜上。",
      ],
      en: [
        "Separate and wash the lettuce, drain well, and mince the garlic.",
        "Bring water to a boil with a little oil and salt, blanch the lettuce for 30 seconds and remove.",
        "Drain the lettuce and arrange on a plate.",
        "Fry the garlic in hot oil, add oyster sauce, sugar and a splash of water, then pour over the lettuce.",
      ],
    },
    tip: {
      zh: "灼菜的水要夠滾，加油和鹽能保持菜葉翠綠。",
      en: "Use rolling boiling water with oil and salt to keep the leaves bright.",
    },
  },
  {
    id: "dry-fried-beans",
    name: { zh: "乾煸四季豆", en: "Dry-fried Green Beans" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "四季豆煸到起皺，肉末與辣椒的香氣全鎖在裡面。",
      en: "Green beans blistered in the pan, locking in the savoury heat of pork and chilli.",
    },
    baseServings: 2,
    cost: 24,
    time: 20,
    difficulty: 2,
    ingredients: [
      ing("四季豆", "Green beans", 300, u.g),
      ing("免治豬肉", "Minced pork", 50, u.g),
      ing("蒜頭", "Garlic", 2, u.clove),
      ing("乾辣椒", "Dried chilli", 2, u.piece),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tsp),
      season("糖", "Sugar", 0.25, u.tsp),
      season("鹽", "Salt", 0.25, u.tsp),
    ],
    steps: {
      zh: [
        "四季豆去頭尾及筋，切段洗淨，完全抹乾。",
        "鑊中下較多油，將四季豆中火煸至表面起皺，盛起。",
        "原鑊炒香蒜蓉、乾辣椒及免治豬肉。",
        "放回四季豆，加入生抽、糖及鹽大火兜勻即成。",
      ],
      en: [
        "Trim the beans, cut into lengths, wash and dry completely.",
        "Heat a generous amount of oil and fry the beans over medium heat until blistered. Set aside.",
        "In the same wok, fry garlic, dried chilli and minced pork until fragrant.",
        "Return the beans, add soy sauce, sugar and salt, and toss over high heat.",
      ],
    },
    tip: {
      zh: "四季豆要抹乾才下鑊，否則會彈油，也很難煸出皺皮。",
      en: "Dry the beans thoroughly—wet beans spatter and won't blister properly.",
    },
  },
  {
    id: "vinegar-potato",
    name: { zh: "醋溜土豆絲", en: "Vinegar Stir-fried Potato Shreds" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "薯絲爽脆帶醋香，酸酸地非常開胃。",
      en: "Crisp potato shreds with a bright vinegar tang—surprisingly appetite-opening.",
    },
    baseServings: 2,
    cost: 20,
    time: 15,
    difficulty: 2,
    ingredients: [
      ing("薯仔", "Potato", 2, u.pc),
      ing("青椒", "Green pepper", 0.5, u.pc),
      ing("乾辣椒", "Dried chilli", 1, u.piece),
    ],
    seasonings: [
      season("醋", "Vinegar", 1, u.tbsp),
      season("鹽", "Salt", 0.25, u.tsp),
      season("糖", "Sugar", 0.5, u.tsp),
    ],
    steps: {
      zh: [
        "薯仔去皮切幼絲，用清水沖洗兩次去澱粉，瀝乾。",
        "青椒切絲，乾辣椒切段。",
        "鑊燒熱下油，炒香乾辣椒，加入薯絲大火快炒 2 分鐘。",
        "加入青椒、醋、鹽及糖，再炒 1 分鐘至薯絲熟而爽脆。",
      ],
      en: [
        "Peel and shred the potatoes. Rinse twice to remove starch and drain well.",
        "Slice the green pepper and cut the dried chilli into pieces.",
        "Heat oil, fry the chilli, then add the potato and stir-fry on high for 2 minutes.",
        "Add pepper, vinegar, salt and sugar, and cook for 1 more minute—crisp, not soft.",
      ],
    },
    tip: {
      zh: "薯絲沖水這步不能省，否則會黏成一團。",
      en: "Don't skip rinsing the shreds—it keeps them from sticking together.",
    },
  },
  {
    id: "smashed-cucumber",
    name: { zh: "涼拌青瓜", en: "Smashed Cucumber Salad" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "拍碎的青瓜更入味，蒜香麻油一拌，夏天最舒服。",
      en: "Smashed cucumber drinks up the dressing—garlic, sesame oil and pure summer ease.",
    },
    baseServings: 2,
    cost: 18,
    time: 10,
    difficulty: 1,
    ingredients: [
      ing("青瓜", "Cucumber", 2, u.pc),
      ing("蒜頭", "Garlic", 2, u.clove),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tbsp),
      season("醋", "Vinegar", 1, u.tbsp),
      season("麻油", "Sesame oil", 1, u.tsp),
      season("糖", "Sugar", 0.25, u.tsp),
    ],
    steps: {
      zh: [
        "青瓜用刀背拍裂，切段，加少許鹽醃 5 分鐘後倒掉水分。",
        "蒜頭切蓉，與生抽、醋、麻油及糖拌成醬汁。",
        "將醬汁倒入青瓜拌勻。",
        "放入雪櫃冷藏 10 分鐘，風味更佳。",
      ],
      en: [
        "Smash the cucumbers with the back of a knife, cut into lengths and salt for 5 minutes. Drain.",
        "Mince the garlic and mix with soy sauce, vinegar, sesame oil and sugar.",
        "Pour the dressing over the cucumber and toss.",
        "Chill for 10 minutes for the best flavour.",
      ],
    },
    tip: {
      zh: "拍裂比切片更好，粗糙的表面更容易掛汁。",
      en: "Smashed beats sliced—the rough edges hold the dressing much better.",
    },
  },
  {
    id: "braised-eggplant",
    name: { zh: "紅燒茄子", en: "Braised Eggplant" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "茄子炆得軟糯入味，醬汁鹹甜適中，是低調的主角。",
      en: "Eggplant braised until silky, in a savoury-sweet sauce that quietly steals the show.",
    },
    baseServings: 2,
    cost: 26,
    time: 25,
    difficulty: 2,
    ingredients: [
      ing("茄子", "Eggplant", 2, u.pc),
      ing("蒜頭", "Garlic", 3, u.clove),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1.5, u.tbsp),
      season("蠔油", "Oyster sauce", 1, u.tsp),
      season("糖", "Sugar", 0.5, u.tsp),
    ],
    steps: {
      zh: [
        "茄子切滾刀塊，泡在鹽水中 10 分鐘，撈起瀝乾。",
        "鑊中下較多油，將茄子煎至表面金黃，盛起。",
        "原鑊炒香蒜蓉，加入生抽、蠔油、糖及半碗水煮滾。",
        "放回茄子，小火炆 8 分鐘至軟糯，撒上蔥花即成。",
      ],
      en: [
        "Cut the eggplant into wedges and soak in salted water for 10 minutes. Drain.",
        "Heat a generous amount of oil and fry the eggplant until golden. Set aside.",
        "Fry the garlic, then add soy sauce, oyster sauce, sugar and half a bowl of water. Boil.",
        "Return the eggplant and simmer for 8 minutes until silky. Finish with spring onion.",
      ],
    },
    tip: {
      zh: "茄子先泡鹽水，煎的時候就不會吸太多油。",
      en: "Soaking in salted water stops the eggplant from drinking up too much oil.",
    },
  },

  // ----------------------------------------------------------------- EGG
  {
    id: "tomato-egg",
    name: { zh: "番茄炒蛋", en: "Tomato and Egg Stir-fry" },
    category: "egg",
    role: "side",
    description: {
      zh: "酸甜番茄與滑蛋，是每個香港家庭都識煮的一道菜。",
      en: "Sweet-tart tomato and soft scrambled egg—a dish every Hong Kong home knows by heart.",
    },
    baseServings: 2,
    cost: 22,
    time: 12,
    difficulty: 1,
    ingredients: [
      ing("番茄", "Tomato", 3, u.pc),
      ing("雞蛋", "Eggs", 3, u.piece),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("鹽", "Salt", 0.25, u.tsp),
      season("糖", "Sugar", 0.5, u.tsp),
    ],
    steps: {
      zh: [
        "番茄切塊，雞蛋加少許鹽打散，蔥切花。",
        "鑊中下油，倒入蛋液炒至半熟，盛起。",
        "原鑊炒番茄，加糖及少許水煮至軟身出汁。",
        "放回雞蛋輕拌，撒上蔥花即成。",
      ],
      en: [
        "Cut the tomatoes into wedges, beat the eggs with a pinch of salt, and slice the spring onion.",
        "Heat oil, pour in the eggs and scramble until just set. Remove.",
        "In the same pan, cook the tomatoes with sugar and a splash of water until soft and juicy.",
        "Return the eggs and fold gently. Finish with spring onion.",
      ],
    },
    tip: {
      zh: "蛋炒到七成熟就盛起，回鑊後才不會過老。",
      en: "Take the eggs out while still slightly wet—they'll finish cooking when returned to the pan.",
    },
  },
  {
    id: "shrimp-egg",
    name: { zh: "蝦仁炒蛋", en: "Shrimp and Egg Stir-fry" },
    category: "egg",
    role: "side",
    description: {
      zh: "滑蛋包著爽甜蝦仁，一匙一匙食不停。",
      en: "Soft egg cradling sweet shrimp—one spoonful leads to another.",
    },
    baseServings: 2,
    cost: 32,
    time: 12,
    difficulty: 1,
    ingredients: [
      ing("蝦仁", "Shrimp", 150, u.g),
      ing("雞蛋", "Eggs", 3, u.piece),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("鹽", "Salt", 0.25, u.tsp),
      season("白胡椒粉", "White pepper", 0.25, u.tsp),
    ],
    steps: {
      zh: [
        "蝦仁去腸洗淨抹乾，用鹽及白胡椒粉醃 5 分鐘。",
        "雞蛋打散，加少許鹽拌勻，蔥切花。",
        "鑊中下油，先炒蝦仁至轉色，盛起。",
        "倒入蛋液，用鏟輕推至半凝固，放回蝦仁拌勻，撒蔥花即成。",
      ],
      en: [
        "Devein, wash and dry the shrimp. Season with salt and white pepper for 5 minutes.",
        "Beat the eggs with a pinch of salt and slice the spring onion.",
        "Heat oil and stir-fry the shrimp until pink. Remove.",
        "Pour in the eggs and push gently until barely set. Return the shrimp, fold and finish with spring onion.",
      ],
    },
    tip: {
      zh: "全程中小火，蛋才會嫩滑。",
      en: "Keep the heat medium-low for the softest eggs.",
    },
  },
  {
    id: "steamed-egg",
    name: { zh: "蒸水蛋", en: "Steamed Egg Custard" },
    category: "egg",
    role: "side",
    description: {
      zh: "滑得像布甸的水蛋，淋少許生抽麻油就足夠。",
      en: "Custard-smooth steamed egg, needing nothing more than a little soy sauce and sesame oil.",
    },
    baseServings: 2,
    cost: 18,
    time: 15,
    difficulty: 1,
    ingredients: [
      ing("雞蛋", "Eggs", 3, u.piece),
      ing("溫水", "Warm water", 300, u.ml),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("生抽", "Light soy sauce", 1, u.tsp),
      season("麻油", "Sesame oil", 0.5, u.tsp),
    ],
    steps: {
      zh: [
        "雞蛋打散，加入溫水拌勻，過篩兩次去掉氣泡。",
        "將蛋液倒入淺碟，蓋上保鮮紙或碟蓋。",
        "水滾後中火蒸 10 分鐘，關火焗 2 分鐘。",
        "取出淋上生抽及麻油，撒上蔥花即成。",
      ],
      en: [
        "Beat the eggs, stir in warm water, then strain twice to remove bubbles.",
        "Pour into a shallow dish and cover with cling film or a plate.",
        "Steam over medium heat for 10 minutes, then turn off the heat and rest for 2 minutes.",
        "Drizzle with soy sauce and sesame oil, and finish with spring onion.",
      ],
    },
    tip: {
      zh: "蛋液與水的比例約 1:1.5，蒸出來最滑。",
      en: "A 1:1.5 egg-to-water ratio gives the silkiest result.",
    },
  },
  {
    id: "chive-egg",
    name: { zh: "韭菜炒蛋", en: "Chive and Egg Stir-fry" },
    category: "egg",
    role: "side",
    description: {
      zh: "韭菜的辛香與蛋香交織，簡單卻非常有家的味道。",
      en: "Fragrant chives and egg—humble, quick and deeply homely.",
    },
    baseServings: 2,
    cost: 24,
    time: 10,
    difficulty: 1,
    ingredients: [
      ing("韭菜", "Chinese chives", 200, u.g),
      ing("雞蛋", "Eggs", 3, u.piece),
    ],
    seasonings: [
      season("鹽", "Salt", 0.25, u.tsp),
      season("油", "Oil", 1, u.tbsp),
    ],
    steps: {
      zh: [
        "韭菜洗淨切段，雞蛋加少許鹽打散。",
        "鑊中下油，倒入蛋液炒至半熟，盛起。",
        "原鑊下韭菜大火快炒 1 分鐘。",
        "放回雞蛋拌勻，加鹽調味即成。",
      ],
      en: [
        "Wash and cut the chives into lengths. Beat the eggs with a pinch of salt.",
        "Heat oil, scramble the eggs until just set and remove.",
        "In the same pan, stir-fry the chives on high for 1 minute.",
        "Return the eggs, toss together and season with salt.",
      ],
    },
    tip: {
      zh: "韭菜很容易出水，大火快炒才香。",
      en: "Chives release water quickly—keep the heat high and the cooking short.",
    },
  },

  // ----------------------------------------------------------------- SOUP
  {
    id: "tomato-potato-soup",
    name: { zh: "番茄薯仔湯", en: "Tomato and Potato Soup" },
    category: "soup",
    role: "soup",
    description: {
      zh: "酸甜番茄與粉糯薯仔煲成一鍋，暖胃又滿足。",
      en: "Tangy tomato and fluffy potato simmered into one warm, satisfying pot.",
    },
    baseServings: 2,
    cost: 26,
    time: 30,
    difficulty: 1,
    ingredients: [
      ing("番茄", "Tomato", 3, u.pc),
      ing("薯仔", "Potato", 2, u.pc),
      ing("紅蘿蔔", "Carrot", 1, u.stalk),
      ing("洋蔥", "Onion", 0.5, u.pc),
    ],
    seasonings: [
      season("鹽", "Salt", 0.5, u.tsp),
      season("白胡椒粉", "White pepper", 0.25, u.tsp),
    ],
    steps: {
      zh: [
        "番茄、薯仔、紅蘿蔔及洋蔥切塊。",
        "鑊中下少許油，炒香洋蔥及番茄至軟身。",
        "加入薯仔、紅蘿蔔及 1 公升清水，煮滾後轉小火煲 20 分鐘。",
        "加鹽及白胡椒粉調味即成。",
      ],
      en: [
        "Chop the tomato, potato, carrot and onion into chunks.",
        "Heat a little oil and soften the onion and tomato.",
        "Add potato, carrot and 1 litre of water. Boil, then simmer for 20 minutes.",
        "Season with salt and white pepper.",
      ],
    },
    tip: {
      zh: "番茄先炒過，湯的味道會更濃郁。",
      en: "Frying the tomato first gives the soup a much richer flavour.",
    },
  },
  {
    id: "seaweed-egg-soup",
    name: { zh: "紫菜蛋花湯", en: "Seaweed Egg Drop Soup" },
    category: "soup",
    role: "soup",
    description: {
      zh: "十分鐘就煲好的清湯，紫菜鮮味配上蛋花，輕盈舒服。",
      en: "A ten-minute clear soup—seaweed umami with ribbons of egg, light and soothing.",
    },
    baseServings: 2,
    cost: 20,
    time: 10,
    difficulty: 1,
    ingredients: [
      ing("紫菜", "Dried seaweed", 1, u.slice),
      ing("雞蛋", "Eggs", 2, u.piece),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("鹽", "Salt", 0.5, u.tsp),
      season("麻油", "Sesame oil", 0.5, u.tsp),
      season("白胡椒粉", "White pepper", 0.25, u.tsp),
    ],
    steps: {
      zh: [
        "紫菜撕碎，雞蛋打散，蔥切花。",
        "鍋中燒滾 800 毫升清水，加入紫菜煮 2 分鐘。",
        "轉小火，慢慢倒入蛋液，靜置 10 秒再輕輕推開成蛋花。",
        "加鹽、麻油及白胡椒粉調味，撒上蔥花即成。",
      ],
      en: [
        "Tear the seaweed, beat the eggs and slice the spring onion.",
        "Bring 800 ml water to a boil, add the seaweed and cook for 2 minutes.",
        "Lower the heat, slowly pour in the egg and wait 10 seconds before gently swirling into ribbons.",
        "Season with salt, sesame oil and white pepper. Finish with spring onion.",
      ],
    },
    tip: {
      zh: "倒蛋液時火要小，蛋花才會又薄又嫩。",
      en: "Keep the heat low when adding the egg for delicate, silky ribbons.",
    },
  },
  {
    id: "winter-melon-soup",
    name: { zh: "冬瓜薏米排骨湯", en: "Winter Melon and Barley Pork Rib Soup" },
    category: "soup",
    role: "soup",
    description: {
      zh: "清甜冬瓜配薏米與排骨，煲一鍋，清熱又潤。",
      en: "Sweet winter melon with barley and pork ribs—a clear, cooling pot for any season.",
    },
    baseServings: 2,
    cost: 38,
    time: 60,
    difficulty: 1,
    ingredients: [
      ing("冬瓜", "Winter melon", 500, u.g),
      ing("薏米", "Pearl barley", 50, u.g),
      ing("排骨", "Pork ribs", 300, u.g),
      ing("薑", "Ginger", 3, u.slice),
    ],
    seasonings: [season("鹽", "Salt", 0.5, u.tsp)],
    steps: {
      zh: [
        "薏米浸 30 分鐘；排骨汆水 3 分鐘，撈起沖淨。",
        "冬瓜去皮切塊，薑切片。",
        "鍋中加入排骨、薏米、薑及 1.5 公升清水，煮滾後轉小火煲 40 分鐘。",
        "加入冬瓜再煲 15 分鐘，加鹽調味即成。",
      ],
      en: [
        "Soak the barley for 30 minutes. Blanch the ribs for 3 minutes and rinse.",
        "Peel and chunk the winter melon, and slice the ginger.",
        "Add ribs, barley, ginger and 1.5 litres of water to a pot. Boil, then simmer for 40 minutes.",
        "Add the winter melon and simmer for 15 more minutes. Season with salt.",
      ],
    },
    tip: {
      zh: "冬瓜後落才不會煲到溶掉，仍能保留口感。",
      en: "Add the winter melon later so it keeps its shape instead of melting away.",
    },
  },
  {
    id: "corn-carrot-soup",
    name: { zh: "粟米紅蘿蔔湯", en: "Sweetcorn and Carrot Soup" },
    category: "soup",
    role: "soup",
    description: {
      zh: "粟米與紅蘿蔔的自然甜味，是小朋友都喜歡的清甜靚湯。",
      en: "The natural sweetness of corn and carrot—a clear soup even kids ask for.",
    },
    baseServings: 2,
    cost: 28,
    time: 45,
    difficulty: 1,
    ingredients: [
      ing("粟米", "Sweetcorn", 2, u.stalk),
      ing("紅蘿蔔", "Carrot", 1, u.stalk),
      ing("蜜棗", "Dried dates", 2, u.grain),
    ],
    seasonings: [season("鹽", "Salt", 0.5, u.tsp)],
    steps: {
      zh: [
        "粟米及紅蘿蔔切塊，蜜棗沖洗。",
        "鍋中加入所有材料及 1.2 公升清水。",
        "煮滾後轉小火煲 35 分鐘。",
        "加鹽調味，撈起材料即成。",
      ],
      en: [
        "Cut the corn and carrot into chunks and rinse the dried dates.",
        "Add everything to a pot with 1.2 litres of water.",
        "Bring to a boil, then simmer for 35 minutes.",
        "Season with salt and serve.",
      ],
    },
    tip: {
      zh: "粟米芯不要丟，一齊煲會更甜。",
      en: "Keep the corn cobs in the pot—they add extra sweetness.",
    },
  },
  {
    id: "tofu-fish-soup",
    name: { zh: "豆腐魚湯", en: "Tofu and Fish Soup" },
    category: "soup",
    role: "soup",
    description: {
      zh: "魚湯煲到奶白，豆腐滑嫩，鮮味濃而不腥。",
      en: "Fish soup simmered to a milky white, with silky tofu and clean, deep flavour.",
    },
    baseServings: 2,
    cost: 36,
    time: 30,
    difficulty: 2,
    ingredients: [
      ing("鯇魚", "Grass carp", 300, u.g),
      ing("豆腐", "Tofu", 1, u.box),
      ing("薑", "Ginger", 3, u.slice),
      ing("蔥", "Spring onion", 1, u.stalk),
    ],
    seasonings: [
      season("鹽", "Salt", 0.5, u.tsp),
      season("白胡椒粉", "White pepper", 0.25, u.tsp),
    ],
    steps: {
      zh: [
        "魚洗淨抹乾，豆腐切塊，薑切片。",
        "鑊中下油，將魚兩面煎至金黃，加入薑片。",
        "倒入 1 公升滾水，大火煮 10 分鐘至湯變奶白。",
        "加入豆腐再煮 5 分鐘，加鹽及白胡椒粉調味，撒上蔥花。",
      ],
      en: [
        "Clean and dry the fish, cut the tofu into cubes and slice the ginger.",
        "Heat oil and fry the fish until golden on both sides. Add ginger.",
        "Pour in 1 litre of boiling water and cook on high for 10 minutes until the soup turns milky.",
        "Add tofu and simmer for 5 minutes. Season with salt and white pepper, then finish with spring onion.",
      ],
    },
    tip: {
      zh: "一定要加滾水，湯才會煲得奶白。",
      en: "Always use boiling water—it's the key to a milky-white soup.",
    },
  },
  {
    id: "watercress-soup",
    name: { zh: "西洋菜豬骨湯", en: "Watercress and Pork Bone Soup" },
    category: "soup",
    role: "soup",
    description: {
      zh: "老火湯的經典，西洋菜清潤，豬骨湯底濃郁。",
      en: "A Cantonese classic—peppery watercress in a rich, slow-simmered pork bone broth.",
    },
    baseServings: 2,
    cost: 34,
    time: 90,
    difficulty: 1,
    ingredients: [
      ing("西洋菜", "Watercress", 300, u.g),
      ing("豬骨", "Pork bones", 300, u.g),
      ing("蜜棗", "Dried dates", 2, u.grain),
      ing("薑", "Ginger", 3, u.slice),
    ],
    seasonings: [season("鹽", "Salt", 0.5, u.tsp)],
    steps: {
      zh: [
        "豬骨汆水 3 分鐘，撈起沖淨；西洋菜洗淨。",
        "鍋中加入豬骨、蜜棗、薑及 1.5 公升清水，煮滾後轉小火煲 45 分鐘。",
        "加入西洋菜再煲 30 分鐘。",
        "加鹽調味，撈起部分材料即成。",
      ],
      en: [
        "Blanch the pork bones for 3 minutes and rinse. Wash the watercress.",
        "Add bones, dried dates, ginger and 1.5 litres of water to a pot. Boil, then simmer for 45 minutes.",
        "Add the watercress and simmer for 30 more minutes.",
        "Season with salt and serve.",
      ],
    },
    tip: {
      zh: "西洋菜要最後才落，煲太久會變黃。",
      en: "Add the watercress near the end—too long in the pot turns it yellow.",
    },
  },

  // New home-style recipes and desserts
  {
    baseServings: 2,
    category: "meat",
    cost: 58,
    description: {
      en: "Beef brisket is gently braised with tomatoes until tender in a rich, tangy-sweet sauce that goes especially well with rice.",
      zh: "牛腩以番茄慢炆至軟腍入味，酸甜濃郁，配飯尤其合適。",
    },
    difficulty: 2,
    id: "tomato-beef-brisket",
    ingredients: [
      {
        name: {
          en: "beef brisket",
          zh: "牛腩",
        },
        qty: 500,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "tomatoes",
          zh: "番茄",
        },
        qty: 3,
        unit: {
          en: "pcs",
          zh: "個",
        },
      },
      {
        name: {
          en: "onion",
          zh: "洋蔥",
        },
        qty: 1,
        unit: {
          en: "pcs",
          zh: "個",
        },
      },
      {
        name: {
          en: "carrot",
          zh: "紅蘿蔔",
        },
        qty: 1,
        unit: {
          en: "pcs",
          zh: "條",
        },
      },
      {
        name: {
          en: "ginger",
          zh: "薑",
        },
        qty: 3,
        unit: {
          en: "slices",
          zh: "片",
        },
      },
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 600,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Tomato-Braised Beef Brisket",
      zh: "番茄炆牛腩",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1.5,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "oyster sauce",
          zh: "蠔油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "rock sugar",
          zh: "冰糖",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "cooking oil",
          zh: "食油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Cut the brisket into roughly 3 cm cubes. Cut the tomatoes into wedges, the onion into thick strips, and the carrot into chunks.",
        "Put the brisket in a pot of cold water and bring to a boil. Simmer for about 3 minutes, skim off the foam, then drain; discard the blanching water and clean the pot.",
        "Heat the oil over medium heat and fry the ginger and onion until fragrant. Add the brisket and stir-fry briefly, then add the tomatoes and carrot and cook until the tomatoes begin to soften.",
        "Add the light soy sauce, oyster sauce, rock sugar, and water. Bring to a boil, then cover and simmer over low heat for about 60 minutes; check occasionally and add a little hot water if needed.",
        "Check that the brisket is thoroughly cooked and tender, then season with salt. If the sauce is thin, simmer uncovered for a few minutes to reduce it.",
      ],
      zh: [
        "牛腩切成約 3 厘米方塊；番茄切件，洋蔥切粗條，紅蘿蔔切滾刀塊。",
        "牛腩放入冷水鍋中煮滾，續煮約 3 分鐘，撇走浮沫後瀝乾；倒掉汆水並清潔鍋具。",
        "鍋中下油，以中火爆香薑片和洋蔥，加入牛腩略炒，再加入番茄和紅蘿蔔炒至番茄稍軟。",
        "加入生抽、蠔油、冰糖和清水，煮滾後轉小火，蓋上鍋蓋炆約 60 分鐘；期間偶爾查看水量，必要時加少量熱水。",
        "確認牛腩已完全煮熟並軟腍，加入鹽調味；如醬汁偏稀，可開蓋煮數分鐘收濃。",
      ],
    },
    time: 80,
    tip: {
      en: "For a thicker sauce, simmer uncovered at the end to reduce it. Serve with rice or noodles.",
      zh: "想要醬汁更濃，可在最後開蓋收汁；配白飯或麵都適合。",
    },
  },
  {
    baseServings: 2,
    category: "meat",
    cost: 46,
    description: {
      en: "Pork ribs simmered until tender in a savoury-sweet soy, oyster sauce and honey glaze. Approximate ingredient cost for two servings: HK$46.",
      zh: "以豉油、蠔油和蜂蜜煮成香甜鹹香的醬汁，慢煮至豬肋骨熟透，再收汁掛上亮澤蜜汁；兩人份材料估算約港幣$46。",
    },
    difficulty: 2,
    id: "honey-soy-pork-ribs",
    ingredients: [
      {
        name: {
          en: "Pork ribs, chopped into pieces",
          zh: "豬肋骨（斬件）",
        },
        qty: 450,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Garlic",
          zh: "蒜頭",
        },
        qty: 3,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
      {
        name: {
          en: "Ginger",
          zh: "薑",
        },
        qty: 3,
        unit: {
          en: "slices",
          zh: "片",
        },
      },
      {
        name: {
          en: "Spring onion",
          zh: "青蔥",
        },
        qty: 1,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
      {
        name: {
          en: "Water",
          zh: "清水",
        },
        qty: 180,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Honey Soy Pork Ribs",
      zh: "蜜汁豬肋骨",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "Light soy sauce",
          zh: "生抽",
        },
        qty: 1.5,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Oyster sauce",
          zh: "蠔油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Honey",
          zh: "蜂蜜",
        },
        qty: 1.5,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Pat the pork ribs dry with kitchen paper. Lightly crush the garlic, slice the ginger and cut the spring onion into short lengths.",
        "Heat a little oil in a pan. Brown the ribs lightly over medium heat, then add the garlic and ginger and stir briefly.",
        "Add the light soy sauce, oyster sauce, white pepper and water. Stir, cover and simmer over low heat for about 25 minutes, turning the ribs once.",
        "Uncover, add the honey and spring onion, then simmer over medium heat, turning the ribs until the sauce thickens and coats them. Cook the thickest pieces through to at least 71°C (160°F) at the centre.",
        "Taste and adjust if needed. Serve with the honey-soy sauce spooned over the ribs.",
      ],
      zh: [
        "豬肋骨用廚房紙抹乾；蒜頭拍扁，薑切片，青蔥切段。",
        "燒熱少許油，中火將豬肋骨煎至表面微金黃，加入蒜頭和薑略炒。",
        "加入生抽、蠔油、白胡椒粉和清水，拌勻後加蓋，以小火燜煮約25分鐘，中途翻動一次。",
        "揭蓋加入蜂蜜和青蔥，轉中火收汁並翻勻；確保最厚的肉位熟透，中心溫度達至少71°C。",
        "試味後上碟，淋上鍋中蜜汁即成。",
      ],
    },
    time: 45,
    tip: {
      en: "For a glossy, thicker glaze, turn the ribs frequently as the sauce reduces. Serve with steamed rice and blanched vegetables.",
      zh: "想要醬汁更濃亮，可在收汁時不停翻動；配白飯和灼菜更均衡。",
    },
  },
  {
    baseServings: 2,
    category: "meat",
    cost: 42,
    description: {
      en: "Chicken pieces are seared, then gently braised with ginger and scallions until flavourful—a comforting, savoury dish that goes perfectly with rice.",
      zh: "雞件先煎香，再與薑片、蔥段同炆至入味，家常惹味，配白飯一流。",
    },
    difficulty: 1,
    id: "ginger-scallion-chicken",
    ingredients: [
      {
        name: {
          en: "Boneless chicken thigh (cut into pieces)",
          zh: "去骨雞髀肉（切件）",
        },
        qty: 450,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Ginger",
          zh: "薑",
        },
        qty: 30,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Scallions",
          zh: "蔥",
        },
        qty: 4,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
    ],
    name: {
      en: "Ginger Scallion Chicken",
      zh: "薑蔥雞件",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "Light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Shaoxing wine",
          zh: "紹興酒",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Sugar",
          zh: "砂糖",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "White pepper",
          zh: "白胡椒粉",
        },
        qty: 0.125,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "Cooking oil",
          zh: "食油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
    ],
    steps: {
      en: [
        "Peel and slice the ginger. Wash the scallions, cut into lengths, and separate the white and green parts. Pat the chicken dry with paper towels; mix with the soy sauce, Shaoxing wine, sugar, and white pepper, then marinate for 10 minutes.",
        "Heat the oil in a wok over medium heat. Sear the chicken pieces until golden on both sides.",
        "Add the ginger and scallion whites and stir-fry until fragrant. Pour in about 3 tbsp water, cover, and cook for 8–10 minutes, turning once midway.",
        "Check that the thickest chicken piece is fully cooked through (reaches 75°C/165°F at the centre). Stir in the scallion greens and cook until the sauce is lightly reduced, then serve.",
      ],
      zh: [
        "薑去皮切片；蔥洗淨後切段，分開蔥白和蔥綠。雞肉用廚房紙抹乾，與生抽、紹興酒、砂糖及白胡椒拌勻，醃10分鐘。",
        "燒熱鑊下食油，中火將雞件煎至兩面金黃。",
        "加入薑片和蔥白炒香，倒入約3湯匙水，蓋上鑊蓋煮約8至10分鐘，中途翻動一次。",
        "確認最厚的雞件中心完全熟透（中心溫度達75°C）；加入蔥綠炒勻，汁液略收即可上碟。",
      ],
    },
    time: 35,
    tip: {
      en: "Cut the chicken into evenly sized pieces so they cook evenly; serve with hot rice.",
      zh: "雞件大小盡量切得一致，較容易均勻煮熟；配熱飯享用。",
    },
  },
  {
    baseServings: 2,
    category: "meat",
    cost: 44,
    description: {
      en: "A rich, savoury satay hot pot with tender beef, vermicelli and crisp vegetables, sized for two.",
      zh: "以香濃沙嗲醬煮牛肉、粉絲和爽甜蔬菜，適合兩人分享的港式家常煲仔菜。",
    },
    difficulty: 2,
    id: "satay-beef-vermicelli",
    ingredients: [
      {
        name: {
          en: "sliced beef",
          zh: "牛肉片",
        },
        qty: 180,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "dried mung bean vermicelli",
          zh: "乾粉絲",
        },
        qty: 100,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "onion",
          zh: "洋蔥",
        },
        qty: 0.5,
        unit: {
          en: "pcs",
          zh: "個",
        },
      },
      {
        name: {
          en: "napa cabbage",
          zh: "紹菜",
        },
        qty: 120,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "garlic",
          zh: "蒜頭",
        },
        qty: 2,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
    ],
    name: {
      en: "Satay Beef Vermicelli Hot Pot",
      zh: "沙嗲牛肉粉絲煲",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "satay sauce",
          zh: "沙嗲醬",
        },
        qty: 2,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "oyster sauce",
          zh: "蠔油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "cornstarch",
          zh: "生粉",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 300,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    steps: {
      en: [
        "Soak the vermicelli in water for about 10 minutes until pliable, then drain. Slice the onion, wash and cut the napa cabbage, and mince the garlic.",
        "Toss the beef with ½ tablespoon of the light soy sauce and the cornstarch; leave to marinate for about 10 minutes.",
        "Heat a little cooking oil (use any cooking oil you have) in a pot. Fry the garlic and onion until fragrant, then stir in the satay sauce.",
        "Add the water, remaining soy sauce, oyster sauce and sugar and bring to a boil. Add the cabbage and vermicelli; simmer for about 3 minutes.",
        "Add the beef and separate the slices as they cook. Simmer over medium heat until the beef is thoroughly cooked and the sauce is bubbling, then serve hot.",
      ],
      zh: [
        "粉絲用清水浸約10分鐘至軟身，瀝乾；洋蔥切絲，紹菜洗淨切段，蒜頭切碎。",
        "牛肉片加入半湯匙生抽及生粉拌勻，醃約10分鐘。",
        "燒熱少許油（可用家中食油），爆香蒜蓉和洋蔥，加入沙嗲醬炒香。",
        "加入清水、餘下生抽、蠔油和糖，煮滾後放入紹菜及粉絲，煮約3分鐘。",
        "加入牛肉片拌散，以中火煮至牛肉完全熟透、醬汁滾熱，即可趁熱上桌。",
      ],
    },
    time: 30,
    tip: {
      en: "Drain the soaked vermicelli well so it can take up the satay broth; add a little chilli if you like more heat.",
      zh: "粉絲浸軟後瀝乾，煮時較易吸收沙嗲汁；想辣一點可按口味加少許辣椒。",
    },
  },
  {
    baseServings: 2,
    category: "seafood",
    cost: 48,
    description: {
      en: "Crisp, lightly coated squid tossed with garlic, chilli, salt and pepper—great with rice or as a shared dish.",
      zh: "鮮魷裹上薄脆粉漿，配蒜蓉、辣椒和椒鹽快炒，適合配飯或作小菜。",
    },
    difficulty: 2,
    id: "salt-pepper-squid",
    ingredients: [
      {
        name: {
          en: "fresh squid",
          zh: "鮮魷",
        },
        qty: 350,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "cornstarch",
          zh: "粟粉",
        },
        qty: 3,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "garlic cloves",
          zh: "蒜頭",
        },
        qty: 3,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
      {
        name: {
          en: "green chilli",
          zh: "青辣椒",
        },
        qty: 1,
        unit: {
          en: "whole",
          zh: "隻",
        },
      },
      {
        name: {
          en: "spring onion",
          zh: "蔥",
        },
        qty: 2,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
    ],
    name: {
      en: "Salt and Pepper Squid",
      zh: "椒鹽鮮魷",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "five-spice powder",
          zh: "五香粉",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "neutral cooking oil",
          zh: "中性食油",
        },
        qty: 100,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    steps: {
      en: [
        "Clean the squid, remove the innards and quill, and rinse the inside and outside briefly. Pat completely dry, cut into rings or pieces, and lightly score any thick sections.",
        "Mince the garlic, deseed and chop the chilli, and cut the spring onion into short lengths. Mix the salt, white pepper and five-spice powder.",
        "Coat the squid evenly with cornstarch and shake off the excess. Wipe the board and utensils that touched raw seafood to prevent cross-contamination.",
        "Heat the oil in a frying pan over medium-high heat. Pan-fry the squid in batches for about 1–2 minutes per side, until fully cooked and opaque; lift out and drain.",
        "Pour off the excess oil, leaving about 1 tsp. Fry the garlic and chilli until fragrant, return the squid with the spring onion, toss with the seasoning for about 30 seconds, and serve hot.",
      ],
      zh: [
        "鮮魷清洗乾淨，去除內臟及軟骨；在魷魚筒內外輕輕沖洗後抹乾，切圈或切件，並在較厚位置輕劃幾刀。",
        "蒜頭切蓉，青辣椒去籽切粒，蔥切段；鹽、白胡椒粉和五香粉拌勻備用。",
        "鮮魷均勻沾上粟粉，抖走多餘粉；另用廚房紙抹乾砧板和器具，避免生海鮮汁液沾到熟食。",
        "平底鑊加入食油，以中大火燒熱；分批放入鮮魷，每面煎約1至2分鐘至完全熟透、肉質不透明，取出瀝油。",
        "倒去多餘油，留約1茶匙；爆香蒜蓉和辣椒，放回鮮魷及蔥段，加入椒鹽快炒約30秒，趁熱上碟。",
      ],
    },
    time: 25,
    tip: {
      en: "Dry the squid thoroughly and cook in batches so it browns rather than releasing excess liquid.",
      zh: "魷魚下鑊前要抹得夠乾，並分批煎，較容易煎香而不出水。",
    },
  },
  {
    baseServings: 2,
    category: "seafood",
    cost: 56,
    description: {
      en: "Tender fish fillet is steamed through over soft tofu with ginger and spring onion for a light, savoury meal that goes well with rice.",
      zh: "魚柳鋪在嫩豆腐上蒸至熟透，配薑絲和蔥花，清淡鮮味，適合配飯。",
    },
    difficulty: 1,
    id: "steamed-fish-tofu",
    ingredients: [
      {
        name: {
          en: "white fish fillet",
          zh: "白肉魚柳",
        },
        qty: 250,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "soft tofu",
          zh: "嫩豆腐",
        },
        qty: 300,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "ginger",
          zh: "薑",
        },
        qty: 15,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "spring onion",
          zh: "蔥",
        },
        qty: 2,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
    ],
    name: {
      en: "Steamed Fish Fillet with Tofu",
      zh: "豆腐蒸魚柳",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "light soy sauce",
          zh: "豉油",
        },
        qty: 1.5,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Shaoxing wine",
          zh: "紹興酒",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "vegetable oil",
          zh: "植物油",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Drain the soft tofu, cut it into thick slices, and arrange them on a heatproof plate.",
        "Pat the fish dry with kitchen paper and cut it into serving pieces; finely slice the ginger and chop the spring onion.",
        "Place the fish over the tofu, drizzle with soy sauce and Shaoxing wine, and top with the ginger.",
        "Bring the steamer water to a boil, add the plate, cover, and steam for about 8–10 minutes. Adjust for the thickness of the fish and cook it through to 63°C (145°F) at the centre, or until opaque and easily flaked.",
        "Carefully remove the plate, scatter over the spring onion, drizzle with hot vegetable oil, and serve.",
      ],
      zh: [
        "嫩豆腐瀝乾，切成厚片，整齊排在耐熱碟上。",
        "魚柳用廚房紙印乾，切成適合入口的件；薑切絲，蔥切粒。",
        "將魚柳放在豆腐上，淋上豉油和紹興酒，鋪上薑絲。",
        "蒸鍋水滾後放入魚碟，蓋好蒸約8–10分鐘；視乎魚柳厚度調整，確保魚肉全熟、中心達63°C或肉質不透明並容易剝開。",
        "小心取出，灑上蔥粒，淋上燒熱的植物油，即可上桌。",
      ],
    },
    time: 25,
    tip: {
      en: "Fillets vary in thickness, so steam until the centre is cooked through; if using chilled fish, let it lose its refrigerator chill before cooking.",
      zh: "魚柳厚薄不一，蒸至中心熟透即可；如用冷藏魚，先放至不再冰凍再烹調。",
    },
  },
  {
    baseServings: 2,
    category: "seafood",
    cost: 38,
    description: {
      en: "Sweet, tender clams tossed in a savoury black bean and chilli sauce, best served with steamed rice.",
      zh: "蜆肉鮮甜，配上惹味豉椒醬汁，適合配白飯享用。",
    },
    difficulty: 1,
    id: "black-bean-clams",
    ingredients: [
      {
        name: {
          en: "clams",
          zh: "蜆",
        },
        qty: 600,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "green pepper",
          zh: "青椒",
        },
        qty: 1,
        unit: {
          en: "pcs",
          zh: "個",
        },
      },
      {
        name: {
          en: "red chilli",
          zh: "紅辣椒",
        },
        qty: 1,
        unit: {
          en: "pcs",
          zh: "條",
        },
      },
      {
        name: {
          en: "garlic",
          zh: "蒜頭",
        },
        qty: 3,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
      {
        name: {
          en: "ginger",
          zh: "薑",
        },
        qty: 10,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "spring onion",
          zh: "蔥",
        },
        qty: 2,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
    ],
    name: {
      en: "Clams with Black Bean and Chilli",
      zh: "豉椒炒蜆",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "fermented black beans",
          zh: "豆豉",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Shaoxing wine",
          zh: "紹興酒",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "sugar",
          zh: "糖",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "cooking oil",
          zh: "油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the clams and soak in clean water for about 10 minutes, then rinse again. Discard any cracked clams or ones that stay open when tapped.",
        "Cut the green pepper into pieces and the chilli into slices; lightly crush the garlic, slice the ginger and cut the spring onion into lengths. Rinse and drain the black beans.",
        "Heat the oil in a wok. Stir-fry the garlic, ginger, black beans and chilli for about 30 seconds until fragrant.",
        "Add the green pepper and stir-fry for about 1 minute. Add the clams, soy sauce, Shaoxing wine and sugar; toss well, cover and cook for 4–6 minutes, until the shells open and the clams are cooked through.",
        "Stir in the spring onion. Discard any clams that remain unopened after cooking, and serve hot.",
      ],
      zh: [
        "蜆用清水沖洗，浸泡約10分鐘後再沖淨；丟掉已裂開或敲擊後仍不合上的蜆。",
        "青椒切塊，紅辣椒切段；蒜頭拍碎，薑切片，蔥切段。豆豉略沖後瀝乾。",
        "燒熱鑊下油，爆香蒜、薑、豆豉和辣椒約30秒。",
        "加入青椒炒約1分鐘，倒入蜆、生抽、紹興酒和糖，兜勻後加蓋煮約4至6分鐘，至蜆殼打開、蜆肉熟透。",
        "加入蔥段炒勻；丟掉煮後仍未打開的蜆，趁熱上碟。",
      ],
    },
    time: 20,
    tip: {
      en: "Black beans are already salty, so taste before adding any extra soy sauce.",
      zh: "豆豉本身帶鹹味，可先試味再按需要加少許生抽。",
    },
  },
  {
    baseServings: 2,
    category: "seafood",
    cost: 50,
    description: {
      en: "A light, comforting hot pot of fish slices simmered with ginger and scallions, made for sharing between two.",
      zh: "魚片配薑絲、蔥段，以清爽湯汁煲煮的家常熱鍋，適合兩人分享。",
    },
    difficulty: 2,
    id: "ginger-fish-hotpot",
    ingredients: [
      {
        name: {
          en: "white fish fillet",
          zh: "白肉魚柳",
        },
        qty: 300,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "fresh ginger",
          zh: "薑",
        },
        qty: 25,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "scallions",
          zh: "蔥",
        },
        qty: 3,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
      {
        name: {
          en: "garlic",
          zh: "蒜頭",
        },
        qty: 2,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 400,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Ginger Scallion Fish Hot Pot",
      zh: "薑蔥魚片煲",
    },
    role: "main",
    seasonings: [
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Shaoxing wine",
          zh: "紹興酒",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "cornstarch",
          zh: "粟粉",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the fish fillet under clean water and pat dry; cut into slices about 1 cm thick. Slice the ginger, separate the scallion whites and greens into lengths, and slice the garlic.",
        "Mix the soy sauce, Shaoxing wine, white pepper and cornstarch, then coat the fish and leave to marinate for about five minutes.",
        "Heat a pot and, if available, add a little oil. Stir-fry the ginger, garlic and scallion whites for about one minute, then pour in the water and bring to a boil.",
        "Add the fish slices, gently separate them and simmer over medium heat for about 3–5 minutes, until completely cooked through, opaque and easy to flake.",
        "Add the scallion greens and stir gently. Serve hot.",
      ],
      zh: [
        "魚柳用清水沖洗後抹乾，切成約一厘米厚片；薑切絲，蔥白切段、蔥綠切段，蒜頭切片。",
        "用生抽、紹興酒、白胡椒和粟粉拌勻魚片，醃約五分鐘。",
        "燒熱煲，加少許油（如有）爆香薑絲、蒜片和蔥白約一分鐘，倒入清水煮滾。",
        "放入魚片，轉中火輕輕分開，煮約三至五分鐘至魚肉完全熟透、不透明且容易剝開。",
        "加入蔥綠，輕拌後即上桌；趁熱享用。",
      ],
    },
    time: 25,
    tip: {
      en: "Cooking time depends on the thickness of the fish; cook until the centre is fully done. For a slightly thicker broth, stir in a little cornstarch slurry.",
      zh: "魚片厚薄不同，煮至中心完全熟透即可；想湯汁更濃，可用少量粟粉水調稠。",
    },
  },
  {
    baseServings: 2,
    category: "vegetable",
    cost: 18,
    description: {
      en: "A quick home-style spinach side with fragrant garlic and tender, fresh leaves, sized for two.",
      zh: "蒜香清爽、爽嫩不油膩的家常炒菠菜，適合作兩人份配菜。",
    },
    difficulty: 1,
    id: "garlic-spinach",
    ingredients: [
      {
        name: {
          en: "spinach",
          zh: "菠菜",
        },
        qty: 300,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "garlic",
          zh: "蒜頭",
        },
        qty: 4,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
      {
        name: {
          en: "cooking oil",
          zh: "食油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
    ],
    name: {
      en: "Garlic Stir-fried Spinach",
      zh: "蒜蓉炒菠菜",
    },
    role: "side",
    seasonings: [
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.125,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Trim off tough roots and any yellow leaves. Rinse the spinach leaves thoroughly under running water, drain, then cut into roughly two sections.",
        "Peel and finely chop the garlic. Mix the salt, sugar and ground white pepper together.",
        "Heat a wok over medium-high heat, add the cooking oil, then stir-fry the garlic for about 10 seconds until fragrant, taking care not to brown it.",
        "Add the spinach and toss quickly until the leaves wilt and the stems are tender, about 2–3 minutes. Add 1 tablespoon of water if the wok becomes too dry.",
        "Stir in the seasonings until evenly distributed, taste and adjust if needed, then serve.",
      ],
      zh: [
        "菠菜摘去老根和黃葉，用流動清水逐葉洗淨，瀝乾後切成約兩段。",
        "蒜頭去皮剁蓉；將鹽、砂糖和白胡椒粉拌勻備用。",
        "鑊以中大火燒熱，下食油，放入蒜蓉炒約十秒至香，避免炒焦。",
        "加入菠菜快速翻炒至葉片軟身、梗熟透，約二至三分鐘；若鑊太乾可加一湯匙水。",
        "加入調味料炒勻，試味後即可上碟。",
      ],
    },
    time: 10,
    tip: {
      en: "Drain the spinach well after washing to keep it from watering down in the wok. Hong Kong home-grocery prices vary by season and shop; this two-serving portion is estimated at about HK$18.",
      zh: "菠菜洗後要瀝乾，炒時較不會出水；香港家常買菜價格會因季節和店舖而異，兩人份約港幣18元。",
    },
  },
  {
    baseServings: 2,
    category: "vegetable",
    cost: 24,
    description: {
      en: "Tender baby bok choy is served with shiitake mushrooms simmered until soft in a savoury oyster-sauce gravy—a simple home-style side.",
      zh: "白菜仔清甜爽嫩，配上煮至軟腍入味的冬菇和蠔油芡汁，是簡單家常配菜。",
    },
    difficulty: 1,
    id: "mushroom-baby-bok-choy",
    ingredients: [
      {
        name: {
          en: "baby bok choy",
          zh: "白菜仔",
        },
        qty: 300,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "dried shiitake mushrooms",
          zh: "乾冬菇",
        },
        qty: 4,
        unit: {
          en: "pcs",
          zh: "隻",
        },
      },
      {
        name: {
          en: "garlic",
          zh: "蒜頭",
        },
        qty: 2,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
      {
        name: {
          en: "cooking oil",
          zh: "食油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
    ],
    name: {
      en: "Baby Bok Choy with Shiitake",
      zh: "冬菇扒白菜仔",
    },
    role: "side",
    seasonings: [
      {
        name: {
          en: "oyster sauce",
          zh: "蠔油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 120,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the dried shiitake, then soak in warm water for about 10 minutes until softened. Drain, trim off the tough stems and reserve the soaking liquid.",
        "Wash the baby bok choy individually, rinsing away any grit around the stem and inner leaves. Slice the garlic.",
        "Bring a pot of water to a boil and blanch the bok choy for about 1 minute, just until tender. Drain and arrange on a plate.",
        "Heat the oil over medium heat and briefly fry the garlic until fragrant. Add the mushrooms and stir-fry briefly, then add the oyster sauce, soy sauce, sugar and water (or reserved soaking liquid). Bring to a boil, then simmer for about 5 minutes until the mushrooms are tender and flavourful.",
        "Spoon the mushrooms and sauce over the bok choy and serve.",
      ],
      zh: [
        "乾冬菇沖洗後用暖水浸約10分鐘至軟身，瀝乾並剪去硬蒂；浸菇水留起備用。",
        "白菜仔逐棵洗淨，尤其洗走菜心位置的泥沙；蒜頭切片。",
        "燒一鍋水，將白菜仔灼約1分鐘至剛熟，瀝乾後排上碟。",
        "中火燒熱油，爆香蒜片，加入冬菇略炒；加入蠔油、生抽、砂糖和清水（或浸菇水），煮滾後轉小火煮約5分鐘至冬菇軟腍入味。",
        "將冬菇和芡汁淋在白菜仔上即可。",
      ],
    },
    time: 18,
    tip: {
      en: "For a thicker gravy, mix 1 tsp cornstarch with 1 tbsp water and stir it in gradually while simmering the mushrooms.",
      zh: "想芡汁更濃，可用1茶匙粟粉加1湯匙清水拌勻，煮冬菇時逐少加入。",
    },
  },
  {
    baseServings: 2,
    category: "vegetable",
    cost: 16,
    description: {
      en: "Hand-torn cabbage is quickly stir-fried with garlic, dried chilli and a touch of vinegar for a crisp, gently spicy home-style side.",
      zh: "手撕包菜用蒜香、乾辣椒和少許醋快炒，爽脆微辣，適合作家常配菜。",
    },
    difficulty: 1,
    id: "stir-fried-cabbage",
    ingredients: [
      {
        name: {
          en: "cabbage",
          zh: "椰菜",
        },
        qty: 400,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "garlic",
          zh: "蒜頭",
        },
        qty: 3,
        unit: {
          en: "cloves",
          zh: "瓣",
        },
      },
      {
        name: {
          en: "dried chillies",
          zh: "乾辣椒",
        },
        qty: 2,
        unit: {
          en: "pcs",
          zh: "隻",
        },
      },
      {
        name: {
          en: "spring onion",
          zh: "蔥",
        },
        qty: 1,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
    ],
    name: {
      en: "Hand-torn Cabbage Stir-fry",
      zh: "手撕包菜",
    },
    role: "side",
    seasonings: [
      {
        name: {
          en: "cooking oil",
          zh: "食油",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "Chinese black vinegar",
          zh: "鎮江香醋",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Remove any tough outer cabbage leaves, wash and drain well; tear the cabbage into bite-size pieces and lightly crush any thick ribs.",
        "Slice the garlic, snip the dried chillies into pieces and remove their seeds; cut the spring onion into lengths.",
        "Heat a wok, add the oil, then fry the garlic and dried chilli over medium heat until fragrant, taking care not to burn them.",
        "Turn the heat to high, add the cabbage and stir-fry for about 3–4 minutes until the leaves soften but the ribs remain crisp; stir in the soy sauce, vinegar, sugar and salt.",
        "Toss in the spring onion for a few seconds. Make sure the cabbage is piping hot throughout, then serve.",
      ],
      zh: [
        "椰菜剝去外層，洗淨並瀝乾；用手撕成適口大小，粗梗可略拍鬆。",
        "蒜頭切片，乾辣椒剪段並去籽；蔥切段。",
        "炒鑊燒熱，下食油，放蒜片和乾辣椒以中火炒香，避免炒焦。",
        "轉大火，加入椰菜快炒約3至4分鐘至菜葉軟身、菜梗仍爽脆；加入生抽、醋、砂糖和鹽炒勻。",
        "加入蔥段兜炒幾下，確認椰菜已熱透後即上碟。",
      ],
    },
    time: 12,
    tip: {
      en: "Drain the cabbage well after washing and use a hot wok for a quick, crisp stir-fry; use fewer dried chillies for a milder dish.",
      zh: "椰菜洗後要瀝乾，鑊夠熱便可快炒，較容易保持爽脆；怕辣可先減少乾辣椒。",
    },
  },
  {
    baseServings: 2,
    category: "vegetable",
    cost: 22,
    description: {
      en: "Thinly sliced lotus root is briefly boiled and chilled, then tossed in a tangy, gently spicy dressing for a crisp home-style side.",
      zh: "蓮藕薄片汆熟後冰鎮，拌入酸香微辣的醬汁，口感爽脆，適合作家常小菜。",
    },
    difficulty: 1,
    id: "lotus-root-salad",
    ingredients: [
      {
        name: {
          en: "lotus root",
          zh: "蓮藕",
        },
        qty: 300,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "cucumber",
          zh: "青瓜",
        },
        qty: 100,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "coriander",
          zh: "芫荽",
        },
        qty: 10,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "red chilli",
          zh: "紅辣椒",
        },
        qty: 1,
        unit: {
          en: "pcs",
          zh: "隻",
        },
      },
    ],
    name: {
      en: "Chilled Lotus Root Salad",
      zh: "涼拌蓮藕",
    },
    role: "side",
    seasonings: [
      {
        name: {
          en: "white vinegar",
          zh: "白醋",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "sesame oil",
          zh: "麻油",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Rinse and peel the lotus root, then slice it thinly, about 2 mm. Rinse and thinly slice the cucumber; rinse and cut the coriander into short lengths, and slice the chilli into rings.",
        "Bring a pot of water to a boil. Add the lotus root and boil for about 3 minutes, until cooked through but still crisp; drain well.",
        "Place the lotus root in iced water for about 2 minutes, then drain. Pat the cucumber slices dry as well.",
        "Stir together the vinegar, light soy sauce, sesame oil and sugar until the sugar dissolves. Toss with the lotus root, cucumber, coriander and chilli.",
        "Chill for about 5 minutes to let the flavours mingle, then serve.",
      ],
      zh: [
        "蓮藕洗淨、去皮，切成約 2 毫米薄片；青瓜洗淨切薄片，芫荽洗淨切段，紅辣椒切圈。",
        "煲滾一鍋水，加入蓮藕片汆煮約 3 分鐘至熟透但仍爽脆，撈起瀝乾。",
        "把蓮藕片放入冰水浸約 2 分鐘，瀝乾；青瓜片亦抹乾水分。",
        "將白醋、生抽、麻油和砂糖拌勻至糖溶化，加入蓮藕、青瓜、芫荽及辣椒拌勻。",
        "冷藏約 5 分鐘讓味道融合，即可上碟。",
      ],
    },
    time: 20,
    tip: {
      en: "For extra crispness, soak the sliced lotus root in water and drain it just before boiling. Adjust the chilli to taste.",
      zh: "想更爽脆，可將蓮藕切片後先浸在清水中，煮前瀝乾；辣椒份量可按口味調整。",
    },
  },
  {
    baseServings: 2,
    category: "egg",
    cost: 34,
    description: {
      en: "Soft, silky eggs and tender shrimp make a quick, comforting home-style side dish.",
      zh: "嫩滑蛋液配上爽口蝦仁，簡單快手，適合作家常配菜。",
    },
    difficulty: 1,
    id: "shrimp-scrambled-eggs",
    ingredients: [
      {
        name: {
          en: "medium shrimp, peeled and deveined",
          zh: "中型蝦仁",
        },
        qty: 120,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "eggs",
          zh: "雞蛋",
        },
        qty: 3,
        unit: {
          en: "pcs",
          zh: "個",
        },
      },
      {
        name: {
          en: "spring onion",
          zh: "蔥",
        },
        qty: 1,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
    ],
    name: {
      en: "Silky Scrambled Eggs with Shrimp",
      zh: "蝦仁滑蛋",
    },
    role: "side",
    seasonings: [
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.125,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "sesame oil",
          zh: "麻油",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "If using frozen shrimp, thaw them in the refrigerator first, then pat dry with kitchen paper. Finely slice the spring onion.",
        "Beat the eggs with the salt, white pepper and sesame oil.",
        "Heat a little oil in a non-stick pan over medium heat. Stir-fry the shrimp until fully cooked and opaque; transfer to a plate.",
        "Lower the heat to medium-low and pour in the eggs. When the edges begin to set, gently push them from the outside toward the centre with a spatula.",
        "When the eggs are nearly set, add the shrimp and spring onion. Fold gently until the eggs are fully cooked but still tender, then serve.",
      ],
      zh: [
        "蝦仁如用急凍，先放雪櫃解凍；用廚房紙印乾。蔥切粒。",
        "雞蛋打勻，加入鹽、白胡椒粉及麻油拌勻。",
        "燒熱易潔鑊，加入少許油，以中火將蝦仁煎炒至全熟、不透明，盛起備用。",
        "轉中細火，倒入蛋液；待邊緣開始凝固時，用鑊鏟輕輕由外向內推。",
        "蛋液約八九成熟時加入蝦仁和蔥，輕輕拌至蛋完全凝固、仍然嫩滑，即可上碟。",
      ],
    },
    time: 15,
    tip: {
      en: "For softer eggs, add 1 tablespoon of water to the beaten eggs. Keep the heat gentle and serve as soon as they are just set.",
      zh: "想蛋更滑，可在蛋液中加入一湯匙清水；火不要太大，蛋剛凝固便可上碟。",
    },
  },
  {
    baseServings: 2,
    category: "egg",
    cost: 26,
    description: {
      en: "Silky steamed eggs topped with tender, fully cooked dried scallop threads; a delicate home-style side dish.",
      zh: "蛋羹滑嫩，配上浸軟後蒸熟的瑤柱絲，鮮香清淡，適合作家常小菜。",
    },
    difficulty: 1,
    id: "steamed-egg-custard",
    ingredients: [
      {
        name: {
          en: "eggs",
          zh: "雞蛋",
        },
        qty: 2,
        unit: {
          en: "pcs",
          zh: "隻",
        },
      },
      {
        name: {
          en: "dried scallops",
          zh: "乾瑤柱",
        },
        qty: 12,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "warm water",
          zh: "暖水",
        },
        qty: 200,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "spring onion",
          zh: "葱",
        },
        qty: 1,
        unit: {
          en: "stalks",
          zh: "條",
        },
      },
    ],
    name: {
      en: "Steamed Egg Custard with Dried Scallop",
      zh: "瑤柱蒸水蛋",
    },
    role: "side",
    seasonings: [
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 1,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.3,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "sesame oil",
          zh: "麻油",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the dried scallops and soak them in warm water for about 10 minutes until softened. Drain, shred finely, and reserve the soaking liquid.",
        "Beat the eggs, then mix in the reserved scallop liquid and warm water with the salt and white pepper. Strain into a shallow dish and skim off any surface bubbles.",
        "Stir half of the scallop threads into the egg mixture and cover the dish with a heatproof plate or foil.",
        "Bring the water to a boil, reduce to medium-low, and steam for about 8–10 minutes, until the centre is set and the custard is fully cooked. Adjust for the depth of the dish.",
        "Turn off the heat and let stand for 1 minute. Top with the remaining scallop threads and spring onion, then drizzle with soy sauce and sesame oil.",
      ],
      zh: [
        "乾瑤柱沖洗後用暖水浸約10分鐘至軟，瀝乾並撕成幼絲；浸瑤柱的水留起備用。",
        "雞蛋打勻，加入瑤柱水及暖水，拌入鹽和白胡椒粉；用細篩過濾至淺碟，撇走表面氣泡。",
        "把一半瑤柱絲拌入蛋液，碟面蓋上耐熱碟或錫紙。",
        "水滾後轉中小火，隔水蒸約8–10分鐘，直至蛋羹中心凝固、全熟；蒸的時間按碟深調整。",
        "關火焗1分鐘，放上餘下瑤柱絲和葱花，淋生抽及麻油即可。",
      ],
    },
    time: 20,
    tip: {
      en: "For a smoother custard, keep the heat gentle and start steaming only after the water boils; high heat can make the surface bubbly.",
      zh: "想要蛋羹更滑，蒸時保持細火；水滾後才放入蒸，避免大火令表面起孔。",
    },
  },
  {
    baseServings: 2,
    category: "soup",
    cost: 38,
    description: {
      en: "A comforting home-style soup of sweet lotus root and peanuts simmered with pork bones.",
      zh: "蓮藕清甜、花生香濃，配豬骨慢煲成家常暖胃湯。",
    },
    difficulty: 1,
    id: "lotus-root-peanut-soup",
    ingredients: [
      {
        name: {
          en: "Lotus root",
          zh: "蓮藕",
        },
        qty: 300,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Pork bones",
          zh: "豬骨",
        },
        qty: 300,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Peanuts",
          zh: "花生",
        },
        qty: 50,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Dried red dates",
          zh: "紅棗",
        },
        qty: 2,
        unit: {
          en: "pcs",
          zh: "粒",
        },
      },
      {
        name: {
          en: "Ginger",
          zh: "薑",
        },
        qty: 3,
        unit: {
          en: "slices",
          zh: "片",
        },
      },
      {
        name: {
          en: "Water",
          zh: "水",
        },
        qty: 1200,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Lotus Root and Peanut Pork Soup",
      zh: "蓮藕花生豬骨湯",
    },
    role: "soup",
    seasonings: [
      {
        name: {
          en: "Salt",
          zh: "鹽",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "Ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the peanuts, soak them for about 30 minutes, then drain. Rinse and pit the dates. Wash, peel and thickly slice the lotus root.",
        "Rinse the pork bones, blanch them in boiling water for about 5 minutes, then lift them out and rinse away any scum.",
        "Add the pork bones, lotus root, peanuts, dates, ginger and water to a soup pot. Bring to a boil, then cover and simmer gently for about 80 minutes, until the pork bones are thoroughly cooked and the lotus root is tender.",
        "Season with the salt and white pepper and simmer for 2 more minutes. Make sure the soup is piping hot before serving.",
      ],
      zh: [
        "花生洗淨，浸水約30分鐘後瀝乾；紅棗洗淨去核。蓮藕洗淨、去皮，切厚片。",
        "豬骨沖洗乾淨，放入滾水汆燙約5分鐘，撈起再沖淨浮沫。",
        "將豬骨、蓮藕、花生、紅棗、薑片和水放入湯煲，煮至滾起後轉小火，蓋上煲約80分鐘，直至豬骨完全煮熟、蓮藕軟腍。",
        "加入鹽和白胡椒粉調味，再煮約2分鐘；確認湯熱透後即可享用。",
      ],
    },
    time: 100,
    tip: {
      en: "For a naturally sweeter broth, choose firm, fresh lotus root and keep the soup at a gentle simmer.",
      zh: "想湯味更清甜，可選用新鮮、結實的蓮藕；煲湯期間保持微滾即可。",
    },
  },
  {
    baseServings: 2,
    category: "soup",
    cost: 34,
    description: {
      en: "A gently sweet, comforting home-style soup of corn, carrot and pork bones, simmered slowly for about two servings.",
      zh: "粟米清甜，配上紅蘿蔔和豬骨慢火煲成家常清潤湯水，約供兩人享用。",
    },
    difficulty: 1,
    id: "corn-carrot-pork-soup",
    ingredients: [
      {
        name: {
          en: "pork bones",
          zh: "豬骨",
        },
        qty: 450,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "sweet corn",
          zh: "粟米",
        },
        qty: 1,
        unit: {
          en: "cob",
          zh: "條",
        },
      },
      {
        name: {
          en: "carrot",
          zh: "紅蘿蔔",
        },
        qty: 1,
        unit: {
          en: "whole",
          zh: "個",
        },
      },
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 1200,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Sweet Corn and Carrot Pork Soup",
      zh: "粟米紅蘿蔔豬骨湯",
    },
    role: "soup",
    seasonings: [
      {
        name: {
          en: "ginger",
          zh: "薑",
        },
        qty: 2,
        unit: {
          en: "slices",
          zh: "片",
        },
      },
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.125,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the pork bones. Put them in a pot of cold water, bring to a boil and blanch for 3 minutes; discard the water, rinse the bones, and wash the pot.",
        "Rinse the corn and cut it into chunks. Peel and rinse the carrot, then cut it into large pieces.",
        "Place the pork bones, corn, carrot, ginger and water in the pot. Bring to a boil over high heat and skim off any foam.",
        "Cover and simmer gently for about 75 minutes, keeping the soup at a gentle simmer until the meat on the bones is fully cooked. Check the liquid level and add hot water if needed.",
        "Season with salt and white pepper, then simmer for 2 more minutes. Make sure the soup is piping hot before serving.",
      ],
      zh: [
        "豬骨用清水沖洗；放入冷水鍋中煮滾 3 分鐘，倒掉水，再沖淨豬骨並洗淨鍋。",
        "粟米洗淨後切段；紅蘿蔔去皮洗淨，切滾刀塊。",
        "將豬骨、粟米、紅蘿蔔、薑片和清水放入鍋中，大火煮滾後撇走浮沫。",
        "加蓋轉小火煲約 75 分鐘，確保豬骨上的肉完全煮熟、湯持續微滾；期間留意水量，必要時加熱水。",
        "加入鹽和白胡椒粉調味，再煮 2 分鐘；確認湯熱透後即可享用。",
      ],
    },
    time: 90,
    tip: {
      en: "Hong Kong home-cooking ingredient prices vary by shop and season; taste the soup before adding a little more salt if desired.",
      zh: "香港家常食材價格會因店舖和季節而異；可先試味，再按喜好加少許鹽。",
    },
  },
  {
    baseServings: 2,
    category: "soup",
    cost: 20,
    description: {
      en: "A light, savoury soup of seaweed, soft tofu and enoki mushrooms, finished with egg ribbons and ginger for a little extra depth.",
      zh: "以紫菜、嫩豆腐和金菇煮成清鮮湯底，加入蛋花與薑絲提味，簡單家常又有層次。",
    },
    difficulty: 1,
    id: "seaweed-tofu-soup",
    ingredients: [
      {
        name: {
          en: "dried seaweed",
          zh: "乾紫菜",
        },
        qty: 5,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "soft tofu",
          zh: "嫩豆腐",
        },
        qty: 150,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "enoki mushrooms",
          zh: "金菇",
        },
        qty: 80,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "egg",
          zh: "雞蛋",
        },
        qty: 1,
        unit: {
          en: "pcs",
          zh: "隻",
        },
      },
      {
        name: {
          en: "ginger",
          zh: "薑",
        },
        qty: 10,
        unit: {
          en: "g",
          zh: "克",
        },
      },
    ],
    name: {
      en: "Seaweed and Tofu Soup",
      zh: "紫菜豆腐湯",
    },
    role: "soup",
    seasonings: [
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 600,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "light soy sauce",
          zh: "生抽",
        },
        qty: 1,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "ground white pepper",
          zh: "白胡椒粉",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
      {
        name: {
          en: "sesame oil",
          zh: "麻油",
        },
        qty: 0.5,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the dried seaweed briefly, soak it for about 2 minutes and drain. Trim the enoki roots, separate and rinse the mushrooms; dice the tofu and finely slice the ginger.",
        "Beat the egg in a small bowl and set aside.",
        "Bring the water and ginger to a boil in a small pot. Add the enoki and cook for about 2 minutes, until tender and cooked through.",
        "Add the tofu and seaweed and stir gently. Simmer for 2 minutes, until the soup is bubbling and the tofu is heated through.",
        "Stir the soup gently while pouring in the egg in a thin stream. Cook until the egg is fully set, then season with soy sauce, white pepper and sesame oil.",
      ],
      zh: [
        "乾紫菜用清水快速沖洗，浸泡約2分鐘後瀝乾；金菇切去根部、拆散並沖洗，豆腐切粒，薑切絲。",
        "雞蛋打勻備用。",
        "小鍋加入清水和薑絲煮滾，放入金菇煮約2分鐘至熟透。",
        "加入豆腐和紫菜，輕輕攪動，再煮2分鐘至湯滾、豆腐熱透。",
        "一邊輕攪湯，一邊慢慢倒入蛋液；煮至蛋完全凝固熟透，以生抽、白胡椒粉和麻油調味即成。",
      ],
    },
    time: 15,
    tip: {
      en: "Drain the soaked seaweed well so it does not make the broth too salty. Add a little extra white pepper if you like a livelier finish.",
      zh: "紫菜浸泡後要瀝乾，煮湯時才不會令湯底過鹹；喜歡濃一點可加少許白胡椒粉。",
    },
  },
  {
    baseServings: 2,
    category: "dessert",
    cost: 32,
    description: {
      en: "A chilled, creamy Hong Kong dessert of mango, sago, pomelo and coconut milk.",
      zh: "芒果蓉配西米、柚子肉和椰奶，冰凍後清甜滑順。",
    },
    difficulty: 2,
    id: "mango-pomelo-sago",
    ingredients: [
      {
        name: {
          en: "ripe mangoes",
          zh: "熟芒果",
        },
        qty: 2,
        unit: {
          en: "pcs",
          zh: "個",
        },
      },
      {
        name: {
          en: "sago pearls",
          zh: "西米",
        },
        qty: 50,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "pomelo flesh",
          zh: "柚子肉",
        },
        qty: 80,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "evaporated milk",
          zh: "淡奶",
        },
        qty: 100,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "water",
          zh: "水",
        },
        qty: 700,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Mango Pomelo Sago",
      zh: "楊枝甘露",
    },
    role: "dessert",
    seasonings: [
      {
        name: {
          en: "coconut milk",
          zh: "椰奶",
        },
        qty: 80,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 1,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
    ],
    steps: {
      en: [
        "Wash the mangoes, peel and remove the stones, then dice. Separate the pomelo into small segments and refrigerate.",
        "Bring the water to a boil, add the sago and simmer for about 8 minutes, stirring occasionally. Turn off the heat, cover and stand for about 10 minutes, until the pearls are transparent in the centre.",
        "Drain the sago and rinse with cold boiled water until cool; drain well. Keep an eye on the pot while cooking to prevent it boiling over.",
        "Set aside about one-third of the mango for garnish. Blend the remaining mango with the evaporated milk, coconut milk and sugar until smooth. Stir in the sago and chill for at least 15 minutes.",
        "Fold in the pomelo just before serving and top with the reserved mango. Keep chilled; promptly refrigerate leftovers and eat within 1 day.",
      ],
      zh: [
        "芒果洗淨、去皮去核，切粒；柚子肉拆成小瓣，放入雪櫃冷藏。",
        "煲滾水，加入西米，轉中細火煮約8分鐘，間中攪拌；熄火加蓋焗約10分鐘至西米中心透明。",
        "將西米隔水，以凍開水沖洗至降溫，瀝乾；煮西米時勿離開爐火，避免溢瀉。",
        "留約三分之一芒果粒作配料；其餘芒果與淡奶、椰奶及砂糖攪打至滑。拌入西米，放入雪櫃冷藏至少15分鐘。",
        "食用前拌入柚子肉，分碗後放上芒果粒；全程冷藏，剩餘甜品盡快放回雪櫃並於1日內食用。",
      ],
    },
    time: 35,
    tip: {
      en: "Fold in the pomelo at the end to keep its texture fresh and distinct.",
      zh: "柚子肉宜最後才拌入，口感會更清爽。",
    },
  },
  {
    baseServings: 2,
    category: "dessert",
    cost: 22,
    description: {
      en: "Red beans simmer until creamy, with fragrant tangerine peel; comforting warm or refreshing when chilled.",
      zh: "紅豆煮至起沙，配上陳皮清香，熱食暖胃，凍食亦清甜。",
    },
    difficulty: 1,
    id: "red-bean-soup-dessert",
    ingredients: [
      {
        name: {
          en: "aduki beans",
          zh: "紅豆",
        },
        qty: 150,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "water",
          zh: "水",
        },
        qty: 1200,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "dried tangerine peel",
          zh: "陳皮",
        },
        qty: 1,
        unit: {
          en: "slices",
          zh: "片",
        },
      },
    ],
    name: {
      en: "Red Bean Soup with Tangerine Peel",
      zh: "陳皮紅豆沙",
    },
    role: "dessert",
    seasonings: [
      {
        name: {
          en: "rock sugar",
          zh: "冰糖",
        },
        qty: 35,
        unit: {
          en: "g",
          zh: "克",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the beans and soak in hot water for about 30 minutes. Soften the tangerine peel, then scrape away the bitter white pith.",
        "Drain the beans and put them in a pot with the peel and fresh water. Bring to a boil over high heat.",
        "Cover and simmer gently for 50–60 minutes, stirring occasionally, until the beans are soft and breaking down. Add a little hot water if needed.",
        "Stir in the rock sugar until dissolved. Taste, turn off the heat, and remove the peel.",
        "Serve warm. To serve chilled, cool promptly and refrigerate within 2 hours of cooking; keep leftovers refrigerated for no more than 3 days.",
      ],
      zh: [
        "紅豆洗淨，浸熱水約30分鐘；陳皮浸軟後刮走內囊。",
        "紅豆瀝乾，連同陳皮及清水放入鍋中，大火煮滾。",
        "轉細火加蓋煮約50至60分鐘，間中攪拌，至紅豆軟腍起沙；水太少可加少量熱水。",
        "加入冰糖攪至溶化，試味後熄火，取出陳皮。",
        "趁暖享用；如要凍食，先放涼並在煮好後兩小時內放入雪櫃冷藏，剩餘紅豆沙冷藏不超過3日。",
      ],
    },
    time: 90,
    tip: {
      en: "For a creamier texture, gently mash some of the beans against the side of the pot.",
      zh: "想更綿滑，可用湯勺輕輕壓散部分紅豆。",
    },
  },
  {
    baseServings: 2,
    category: "dessert",
    cost: 24,
    description: {
      en: "Toasted black sesame and rice are blended and simmered into a rich, silky dessert, delicious warm or chilled.",
      zh: "以炒香黑芝麻和米粒打磨煮成，口感細滑濃郁，可趁暖享用或冷藏後凍食。",
    },
    difficulty: 2,
    id: "black-sesame-soup-dessert",
    ingredients: [
      {
        name: {
          en: "black sesame seeds",
          zh: "黑芝麻",
        },
        qty: 90,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "white rice",
          zh: "白米",
        },
        qty: 20,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 600,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Black Sesame Dessert Soup",
      zh: "香滑芝麻糊",
    },
    role: "dessert",
    seasonings: [
      {
        name: {
          en: "rock sugar",
          zh: "冰糖",
        },
        qty: 30,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "fine salt",
          zh: "幼鹽",
        },
        qty: 0.5,
        unit: {
          en: "g",
          zh: "克",
        },
      },
    ],
    steps: {
      en: [
        "Rinse the rice and soak it in water for about 15 minutes, then drain.",
        "Toast the sesame seeds in a dry pan over medium-low heat for 4–5 minutes, stirring constantly, until fragrant; take care not to burn them.",
        "Let the sesame cool slightly. Blend it with the drained rice and about half the water until smooth. Do not add hot water if your blender is not designed for hot ingredients.",
        "Pour the sesame-rice mixture into a saucepan with the remaining water, rock sugar and salt. Cook over medium-low heat for 10–12 minutes, stirring constantly, until thick and piping hot; do not let it catch on the pan.",
        "Serve warm, or cool and refrigerate in a covered container within 2 hours if serving chilled; eat promptly after chilling.",
      ],
      zh: [
        "白米洗淨，用清水浸約15分鐘；瀝乾備用。",
        "黑芝麻放入乾鑊，以中細火炒約4至5分鐘，期間不斷翻炒，聞到芝麻香便熄火，避免炒燶。",
        "芝麻稍為放涼後，連同瀝乾的白米及約一半清水放入攪拌機，打至幼滑；如攪拌機不適合處理熱食材，切勿加入熱水。",
        "將芝麻米漿、餘下清水、冰糖和幼鹽倒入鍋中，以中細火煮約10至12分鐘，持續攪拌至濃稠並完全熱透，避免黐底。",
        "趁暖享用；如要凍食，先放涼並在2小時內放入有蓋容器冷藏，冷藏後盡快食用。",
      ],
    },
    time: 35,
    tip: {
      en: "For an extra-silky texture, strain the blended sesame-rice mixture before cooking.",
      zh: "想要更幼滑，可先將芝麻米漿過篩，再倒入鍋中煮。",
    },
  },
  {
    baseServings: 2,
    category: "dessert",
    cost: 20,
    description: {
      en: "Silky tofu pudding set with unsweetened soy milk and food-grade gypsum, served with homemade brown sugar ginger syrup. An easy dessert for two.",
      zh: "用無糖豆漿及食用級石膏粉凝成滑嫩豆腐花，配自煮黃糖薑水，做法簡單，適合兩人分享。",
    },
    difficulty: 2,
    id: "tofu-pudding-dessert",
    ingredients: [
      {
        name: {
          en: "Unsweetened soy milk",
          zh: "無糖豆漿",
        },
        qty: 500,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "Food-grade gypsum powder (calcium sulfate)",
          zh: "食用級石膏粉（硫酸鈣）",
        },
        qty: 2,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Cornstarch",
          zh: "粟粉",
        },
        qty: 8,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Water",
          zh: "清水",
        },
        qty: 30,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Homemade Silky Tofu Pudding",
      zh: "自家製豆腐花",
    },
    role: "dessert",
    seasonings: [
      {
        name: {
          en: "Chinese brown sugar",
          zh: "片糖或黃糖",
        },
        qty: 35,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "Water",
          zh: "清水",
        },
        qty: 80,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "Ginger slices",
          zh: "薑片",
        },
        qty: 2,
        unit: {
          en: "slices",
          zh: "片",
        },
      },
    ],
    steps: {
      en: [
        "Rinse a heatproof bowl with clean water. Mix the gypsum powder, cornstarch and 30 ml water until smooth, then pour into a separate large bowl.",
        "Heat the soy milk to about 90°C, stirring as it warms until steaming; do not let it boil.",
        "Pour the hot soy milk quickly into the starch mixture from a slight height. Do not stir; cover immediately and leave undisturbed for about 15 minutes to set.",
        "Meanwhile, bring the brown sugar, 80 ml water and ginger to a boil. Simmer for about 3 minutes, then cool and remove the ginger.",
        "Once set, let the pudding cool, cover and refrigerate until chilled. Serve with syrup; refrigerate leftovers promptly and eat within 2 days.",
      ],
      zh: [
        "先用少量清水洗淨耐熱容器；將石膏粉、粟粉和30毫升清水拌勻，倒入另一個大碗。",
        "豆漿加熱至約90°C，邊攪拌邊加熱至冒熱氣，勿煮沸。",
        "將熱豆漿從稍高處一次過快速倒入粉漿；不要攪拌，立即蓋好，靜置約15分鐘凝固。",
        "另將黃糖、80毫升清水及薑片煮滾，轉小火煮約3分鐘，放涼後取出薑片。",
        "豆腐花凝固後放涼，蓋好放入雪櫃冷藏至冰涼；淋上糖水享用，剩餘部分盡快冷藏並於2日內食用。",
      ],
    },
    time: 35,
    tip: {
      en: "Use only gypsum clearly labelled food-grade. Avoid stirring after pouring in the hot soy milk for a silkier set.",
      zh: "只用標示為食用級的石膏粉；倒入熱豆漿後切勿攪動，豆腐花會更滑嫩。",
    },
  },
  {
    baseServings: 2,
    category: "dessert",
    cost: 18,
    description: {
      en: "A Hong Kong dessert in which hot milk sets with fresh ginger juice, creating a silky curd with a gentle ginger warmth.",
      zh: "以鮮薑汁與熱牛奶相撞凝結，口感嫩滑，帶暖香薑味的港式甜品。",
    },
    difficulty: 2,
    id: "ginger-milk-curd",
    ingredients: [
      {
        name: {
          en: "whole milk",
          zh: "全脂牛奶",
        },
        qty: 400,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "fresh mature ginger",
          zh: "新鮮老薑",
        },
        qty: 50,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "evaporated milk",
          zh: "淡奶",
        },
        qty: 30,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Ginger Milk Curd",
      zh: "薑汁撞奶",
    },
    role: "dessert",
    seasonings: [
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 18,
        unit: {
          en: "g",
          zh: "克",
        },
      },
    ],
    steps: {
      en: [
        "Wash and peel the ginger, grate it, then squeeze the pulp through clean muslin or a fine sieve. Divide the juice between two small bowls, about 1 tablespoon each.",
        "Put the whole milk, evaporated milk and sugar in a small pan. Warm over medium-low heat, stirring gently until the sugar dissolves; bring to about 75–80°C (167–176°F) without boiling.",
        "Take the pan off the heat and wait briefly. Pour the hot milk from a little height, dividing it evenly between the bowls of ginger juice. Do not stir once poured.",
        "Leave undisturbed for 8–10 minutes to set. Cool briefly, then cover and refrigerate until serving. Use pasteurized milk and do not leave the dessert at room temperature for more than two hours.",
        "Serve chilled. Refrigerate any leftovers and eat by the next day.",
      ],
      zh: [
        "老薑洗淨、刮皮並磨蓉，用乾淨紗布或細篩榨出薑汁，分入兩個小碗，每碗約一湯匙。",
        "將牛奶、淡奶和砂糖放入小鍋，以中細火加熱並輕輕攪拌至糖溶；加熱至約攝氏75–80度，勿煮沸。",
        "離火後稍等片刻，將熱奶從較高位置平均撞入兩碗薑汁；每碗約倒入一半，倒完不要攪拌。",
        "靜置約8–10分鐘至凝結，先稍為放涼，再蓋好放入雪櫃冷藏至享用；使用巴士德消毒奶，室溫放置勿超過兩小時。",
        "冷藏後即享用；未吃完的甜品須冷藏，並於翌日內食用。",
      ],
    },
    time: 20,
    tip: {
      en: "Squeeze the ginger juice fresh, and avoid stirring after pouring the milk to help the curd set.",
      zh: "薑汁要新鮮現榨；倒奶後切勿攪拌，較易凝結。",
    },
  },
  {
    baseServings: 2,
    category: "dessert",
    cost: 26,
    description: {
      en: "Soft taro and chewy sago in fragrant coconut milk, served chilled.",
      zh: "芋頭粉糯，配上椰香奶汁和煙韌西米，冰涼享用最適合。",
    },
    difficulty: 1,
    id: "coconut-taro-sago",
    ingredients: [
      {
        name: {
          en: "taro",
          zh: "芋頭",
        },
        qty: 250,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "sago pearls",
          zh: "西米",
        },
        qty: 50,
        unit: {
          en: "g",
          zh: "克",
        },
      },
      {
        name: {
          en: "coconut milk",
          zh: "椰奶",
        },
        qty: 200,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
      {
        name: {
          en: "water",
          zh: "清水",
        },
        qty: 500,
        unit: {
          en: "ml",
          zh: "毫升",
        },
      },
    ],
    name: {
      en: "Coconut Taro Sago",
      zh: "椰汁芋頭西米露",
    },
    role: "dessert",
    seasonings: [
      {
        name: {
          en: "sugar",
          zh: "砂糖",
        },
        qty: 2,
        unit: {
          en: "tbsp",
          zh: "湯匙",
        },
      },
      {
        name: {
          en: "salt",
          zh: "鹽",
        },
        qty: 0.25,
        unit: {
          en: "tsp",
          zh: "茶匙",
        },
      },
    ],
    steps: {
      en: [
        "Peel the taro and cut it into roughly 2 cm cubes. Wear gloves when handling raw taro to help avoid skin irritation.",
        "Bring a pot of water to a boil. Add the sago and simmer for about 10 minutes, stirring occasionally. Turn off the heat, cover until most pearls are translucent, then rinse under water until no longer sticky and drain.",
        "In a separate pot, boil the taro in the measured water for 12–15 minutes, until easily pierced with a chopstick. Drain carefully.",
        "Add the coconut milk, sugar and salt to a pot and warm over low heat until the sugar dissolves; do not let it boil vigorously. Stir in the taro and sago, then turn off the heat.",
        "Divide into shallow containers. Let the dessert cool briefly, then refrigerate promptly; serve chilled. Keep leftovers refrigerated and eat within a day.",
      ],
      zh: [
        "芋頭去皮切約2厘米粒；處理生芋頭時可戴手套，避免皮膚痕癢。",
        "煲滾一鍋水，加入西米，以中火煮約10分鐘並不時攪拌；熄火加蓋焗至大部分西米轉透明，再隔水沖洗至不黏，瀝乾。",
        "另將芋頭放入清水中煮約12至15分鐘，至筷子可輕易插入；小心瀝起。",
        "將椰奶、砂糖和鹽加入鍋中，以小火加熱至糖溶，勿大滾；拌入芋頭及西米後熄火。",
        "把甜品分裝入淺身容器，稍放涼後盡快放入雪櫃冷藏；冷藏至冰涼後享用，剩餘部分須冷藏並於翌日內吃完。",
      ],
    },
    time: 45,
    tip: {
      en: "For a richer coconut flavour, replace a little of the water with coconut milk. Sago absorbs liquid as it chills, so stir in a splash of water before serving if needed.",
      zh: "想要椰香更濃，可用少量椰奶代替部分清水；冷藏後西米會吸汁，享用前可拌入少許水調整濃度。",
    },
  },
  westernRecipe({
    id: "lemon-herb-chicken-thighs",
    name: { zh: "檸檬香草雞腿", en: "Lemon Herb Chicken Thighs" },
    category: "meat",
    role: "main",
    description: {
      zh: "雞腿以檸檬、蒜蓉及乾香草醃香，再焗至外皮金黃、肉熟多汁。",
      en: "Chicken thighs roasted with lemon, garlic and dried herbs until golden and juicy.",
    },
    cost: 85,
    time: 55,
    difficulty: 1,
    ingredients: [
      ["帶骨雞腿", "Bone-in chicken thighs", 2, "piece"],
      ["檸檬", "Lemon", 1, "pc"],
      ["蒜頭", "Garlic", 3, "clove"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1.5, "tbsp"],
      ["乾百里香", "Dried thyme", 1, "tsp"],
      ["乾迷迭香", "Dried rosemary", 0.5, "tsp"],
      ["鹽", "Salt", 0.75, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["焗爐預熱至200°C。雞腿抹乾，檸檬刨少許皮後榨汁，蒜頭剁蓉。", "Preheat the oven to 200°C. Pat the chicken dry; zest and juice the lemon and mince the garlic."],
      ["將橄欖油、檸檬汁及皮、蒜蓉、香草、鹽和黑胡椒拌勻，抹勻雞腿並醃15分鐘。", "Mix the oil, lemon, garlic, herbs, salt and pepper; coat the chicken and marinate for 15 minutes."],
      ["雞腿皮向上放入焗盤，焗約30至35分鐘至金黃；最厚位置須熟透，中心達74°C。", "Roast skin-side up for 30–35 minutes until golden and cooked through to 74°C at the thickest part."],
      ["出爐後靜置5分鐘，淋上焗盤肉汁即可上碟。", "Rest for 5 minutes, then serve with the pan juices."],
    ],
    tip: {
      zh: "有食物溫度計的話，確認雞腿最厚位置達74°C；沒有的話切開檢查肉汁清澈、肉不帶粉紅色。",
      en: "Check that the thickest part reaches 74°C; without a thermometer, cut in to ensure the juices run clear and the meat is no longer pink.",
    },
  }),
  westernRecipe({
    id: "tomato-basil-meatballs",
    name: { zh: "番茄羅勒肉丸", en: "Tomato Basil Meatballs" },
    category: "meat",
    role: "main",
    description: {
      zh: "香煎肉丸以番茄羅勒醬慢煮，配意粉或麵包就是簡單飽足的一餐。",
      en: "Pan-seared meatballs simmered in tomato and basil sauce; serve with pasta or bread.",
    },
    cost: 75,
    time: 35,
    difficulty: 2,
    ingredients: [
      ["免治牛肉", "Ground beef", 300, "g"],
      ["麵包糠", "Breadcrumbs", 30, "g"],
      ["雞蛋", "Egg", 1, "pc"],
      ["洋蔥", "Onion", 0.5, "pc"],
      ["蒜頭", "Garlic", 2, "clove"],
      ["罐裝碎番茄", "Canned chopped tomatoes", 400, "g"],
      ["新鮮羅勒", "Fresh basil", 10, "g"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1, "tbsp"],
      ["鹽", "Salt", 0.5, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["洋蔥切半，一半切碎、一半切粒；蒜頭切蓉。免治牛肉、麵包糠、雞蛋、碎洋蔥、半份蒜蓉及調味料拌勻，搓成約8粒肉丸。", "Finely chop half the onion and dice the rest; mince the garlic. Mix beef, breadcrumbs, egg, chopped onion, half the garlic and seasonings, then shape into about 8 meatballs."],
      ["平底鑊中火燒熱橄欖油，肉丸煎約6至8分鐘至表面上色，盛起。", "Heat the oil over medium heat and brown the meatballs for 6–8 minutes, turning occasionally; set aside."],
      ["原鑊炒香洋蔥粒和餘下蒜蓉，加入碎番茄煮滾，再放回肉丸。", "Soften the diced onion and remaining garlic in the same pan, add tomatoes and bring to a boil, then return the meatballs."],
      ["轉細火加蓋煮12至15分鐘，至肉丸中心全熟、沒有粉紅色；拌入撕碎羅勒後上碟。", "Cover and simmer on low for 12–15 minutes until cooked through with no pink in the centre; stir in torn basil and serve."],
    ],
    tip: {
      zh: "肉丸大小盡量一致會更均勻熟透；有溫度計的話，可確認中心達71°C。",
      en: "Keep the meatballs similar in size so they cook evenly; a thermometer should read 71°C at the centre.",
    },
  }),
  westernRecipe({
    id: "creamy-mushroom-chicken",
    name: { zh: "忌廉蘑菇雞扒", en: "Creamy Mushroom Chicken" },
    category: "meat",
    role: "main",
    description: {
      zh: "香煎雞扒配蘑菇忌廉汁，做法簡單，配薯蓉或麵包都合適。",
      en: "Pan-seared chicken with a creamy mushroom sauce, simple to make and lovely with potatoes or bread.",
    },
    cost: 85,
    time: 35,
    difficulty: 2,
    ingredients: [
      ["去骨雞扒", "Boneless chicken thighs", 2, "piece"],
      ["啡蘑菇", "Brown mushrooms", 150, "g"],
      ["淡忌廉", "Cooking cream", 150, "ml"],
      ["蒜頭", "Garlic", 2, "clove"],
      ["洋蔥", "Onion", 0.5, "pc"],
      ["雞湯", "Chicken stock", 60, "ml"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1, "tbsp"],
      ["牛油", "Butter", 10, "g"],
      ["鹽", "Salt", 0.5, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["雞扒抹乾，兩面灑上鹽和黑胡椒；蘑菇切片，洋蔥和蒜頭切碎。", "Pat the chicken dry and season both sides; slice the mushrooms and chop the onion and garlic."],
      ["平底鑊中火燒熱橄欖油，雞扒每面煎約5至7分鐘，至中心全熟，盛起備用。", "Heat the oil over medium heat and cook the chicken for 5–7 minutes per side until cooked through; set aside."],
      ["原鑊加入牛油，炒香洋蔥和蒜頭，加入蘑菇炒軟，再倒入雞湯煮約2分鐘。", "Melt the butter in the same pan, sauté onion and garlic, add mushrooms until softened, then pour in the stock and simmer for 2 minutes."],
      ["加入淡忌廉，小火煮2至3分鐘至汁略濃；雞扒回鑊翻熱並裹上醬汁。", "Stir in the cream and simmer gently for 2–3 minutes until slightly thickened; return the chicken and coat with sauce."],
    ],
    tip: {
      zh: "想醬汁更香濃，可先用廚房紙吸乾蘑菇水分再下鑊。",
      en: "For a richer flavour, pat the mushrooms dry before cooking.",
    },
  }),
  westernRecipe({
    id: "dijon-pork-chops",
    name: { zh: "芥末香煎豬扒", en: "Dijon Pork Chops" },
    category: "meat",
    role: "main",
    description: {
      zh: "香煎豬扒配第戎芥末忌廉汁，香濃惹味又容易做。",
      en: "Pan-seared pork chops with a creamy Dijon mustard sauce, rich in flavour and easy to make.",
    },
    cost: 85,
    time: 25,
    difficulty: 2,
    ingredients: [
      ["無骨豬扒", "Boneless pork chops", 2, "piece"],
      ["第戎芥末", "Dijon mustard", 1, "tbsp"],
      ["淡忌廉", "Cooking cream", 100, "ml"],
      ["蒜頭", "Garlic", 2, "clove"],
      ["雞湯", "Chicken stock", 60, "ml"],
      ["牛油", "Butter", 15, "g"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1, "tbsp"],
      ["乾百里香", "Dried thyme", 0.5, "tsp"],
      ["鹽", "Salt", 0.5, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["豬扒抹乾，兩面均勻撒上鹽和黑胡椒；蒜頭切碎。", "Pat the pork chops dry and season both sides; finely chop the garlic."],
      ["平底鑊中大火燒熱橄欖油，每面煎約3至5分鐘至中心熟透；離火後靜置至少3分鐘。", "Heat the oil over medium-high heat and cook each side for 3–5 minutes until cooked through; rest off the heat for at least 3 minutes."],
      ["原鑊轉中火加入牛油和蒜蓉炒香，加入雞湯、忌廉、第戎芥末及百里香，小火煮2至3分鐘至汁略濃。", "Reduce to medium, melt the butter and briefly cook the garlic; add stock, cream, Dijon and thyme and simmer 2–3 minutes until slightly thickened."],
      ["豬扒回鑊翻面裹上醬汁，煮約1分鐘即可上碟。", "Return the pork chops, turn to coat in sauce and cook for about 1 minute before serving."],
    ],
    tip: {
      zh: "煎煮時間視乎豬扒厚度；中心達63°C後靜置至少3分鐘，避免煮過火。",
      en: "Cooking time depends on thickness; once the centre reaches 63°C, rest for at least 3 minutes.",
    },
  }),
  westernRecipe({
    id: "garlic-butter-shrimp-pasta",
    name: { zh: "蒜香牛油大蝦意粉", en: "Garlic Butter Shrimp Pasta" },
    category: "seafood",
    role: "main",
    description: {
      zh: "蒜香牛油大蝦拌意粉，加入檸檬汁和芝士，香濃又清新。",
      en: "Juicy shrimp tossed with pasta in garlic butter, lemon and Parmesan.",
    },
    cost: 85,
    time: 25,
    difficulty: 1,
    ingredients: [
      ["意大利粉", "Spaghetti", 180, "g"],
      ["去殼大蝦", "Peeled shrimp", 250, "g"],
      ["無鹽牛油", "Unsalted butter", 30, "g"],
      ["蒜頭", "Garlic", 3, "clove"],
      ["檸檬", "Lemon", 0.5, "pc"],
      ["巴馬臣芝士碎", "Grated Parmesan", 20, "g"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1, "tbsp"],
      ["乾辣椒碎（可選）", "Chilli flakes (optional)", 0.25, "tsp"],
      ["鹽", "Salt", 0.5, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["煲滾一大鍋水，加少許鹽，按包裝時間煮意粉至剛熟；留起半杯煮麵水後瀝乾。", "Boil salted water and cook the pasta until just tender; reserve half a cup of pasta water and drain."],
      ["大蝦抹乾，以少許鹽和黑胡椒調味；蒜頭切片，檸檬榨汁。", "Pat the shrimp dry and season lightly; slice the garlic and juice the lemon."],
      ["平底鑊中火煎大蝦，每面約1至2分鐘至全熟不透明，盛起。", "Pan-fry the shrimp over medium heat for 1–2 minutes per side until opaque and cooked through; set aside."],
      ["轉中細火融化牛油，加入蒜片及辣椒碎炒香；拌入意粉、大蝦、檸檬汁、少量煮麵水和芝士碎，趁熱上碟。", "Melt the butter over medium-low heat and cook the garlic and chilli briefly; toss with pasta, shrimp, lemon, a splash of pasta water and Parmesan. Serve hot."],
    ],
    tip: {
      zh: "大蝦煮至剛熟便要離火，避免變韌；煮麵水分次加入可調出滑身醬汁。",
      en: "Remove shrimp from the heat as soon as cooked to keep them tender; add pasta water gradually for a silky sauce.",
    },
  }),
  westernRecipe({
    id: "lemon-herb-baked-cod",
    name: { zh: "香草檸檬焗鱈魚", en: "Lemon Herb Baked Cod" },
    category: "seafood",
    role: "main",
    description: {
      zh: "鱈魚以檸檬、蒜蓉和香草調味後焗至嫩滑熟透，味道清新。",
      en: "Cod seasoned with lemon, garlic and herbs, then baked until tender and thoroughly cooked.",
    },
    cost: 78,
    time: 25,
    difficulty: 1,
    ingredients: [
      ["鱈魚柳", "Cod fillets", 300, "g"],
      ["檸檬", "Lemon", 1, "pc"],
      ["蒜頭", "Garlic", 2, "clove"],
      ["牛油", "Butter", 15, "g"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1, "tbsp"],
      ["乾燥意大利香草", "Dried Italian herbs", 1, "tsp"],
      ["鹽", "Salt", 0.25, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["焗爐預熱至200°C。鱈魚抹乾放入焗盤，抹上橄欖油，撒上鹽、黑胡椒和香草。", "Preheat the oven to 200°C. Pat the cod dry, place in a baking dish, coat with oil and season with salt, pepper and herbs."],
      ["刨少許檸檬皮，蒜頭切碎，鋪在魚面，再擠上半個檸檬汁。", "Zest a little lemon and mince the garlic; scatter over the fish and squeeze on half the lemon juice."],
      ["牛油切小粒放在魚面，焗約12至15分鐘，至魚肉中心不透明並可輕易剝開。", "Dot the fish with butter and bake for 12–15 minutes until opaque in the centre and flaking easily."],
      ["出爐後擠上餘下檸檬汁，稍等1分鐘即可上碟。", "Squeeze over the remaining lemon juice and rest for 1 minute before serving."],
    ],
    tip: {
      zh: "魚柳厚薄不一，約12分鐘開始檢查；急凍魚柳先完全解凍並印乾水分。",
      en: "Start checking at about 12 minutes; thaw frozen fillets completely and pat dry first.",
    },
  }),
  westernRecipe({
    id: "apple-crumble",
    name: { zh: "英式蘋果金寶", en: "Apple Crumble" },
    category: "dessert",
    role: "dessert",
    description: {
      zh: "肉桂蘋果焗至軟甜，再鋪上牛油燕麥酥粒，是簡單暖心的英式甜品。",
      en: "Cinnamon apples baked until tender beneath a buttery oat crumble—a simple, comforting British dessert.",
    },
    cost: 48,
    time: 40,
    difficulty: 1,
    ingredients: [
      ["蘋果", "Apples", 3, "pc"],
      ["原片燕麥", "Rolled oats", 50, "g"],
      ["中筋麵粉", "Plain flour", 50, "g"],
      ["無鹽牛油", "Unsalted butter", 45, "g"],
      ["紅糖", "Brown sugar", 40, "g"],
    ],
    seasonings: [
      ["肉桂粉", "Ground cinnamon", 0.5, "tsp"],
      ["檸檬汁", "Lemon juice", 1, "tbsp"],
    ],
    steps: [
      ["焗爐預熱至180°C。蘋果去芯切粒，拌入檸檬汁及一半紅糖，放入焗盤。", "Preheat the oven to 180°C. Core and dice the apples, toss with lemon juice and half the brown sugar, then place in a baking dish."],
      ["將燕麥、麵粉、餘下紅糖及肉桂粉拌勻，加入切粒牛油，用指尖搓成粗粒狀。", "Mix the oats, flour, remaining brown sugar and cinnamon. Rub in the diced butter with your fingertips until coarse crumbs form."],
      ["將酥粒平均鋪在蘋果上，焗30至35分鐘，至表面金黃、蘋果冒泡變軟。", "Scatter the crumble evenly over the apples and bake for 30–35 minutes, until golden and the fruit is bubbling and tender."],
      ["出爐放涼約10分鐘，趁暖享用。", "Leave to cool for about 10 minutes, then serve warm."],
    ],
    tip: {
      zh: "牛油保持冰凍更易搓出酥粒；配雲呢拿雪糕尤其美味。",
      en: "Cold butter makes a crispier crumble; serve with vanilla ice cream if you like.",
    },
  }),
  westernRecipe({
    id: "rosemary-roasted-potatoes",
    name: { zh: "迷迭香焗薯仔", en: "Rosemary Roasted Potatoes" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "薯仔拌橄欖油、蒜蓉和迷迭香焗至金黃香脆，是百搭西式配菜。",
      en: "Potatoes tossed with olive oil, garlic and rosemary, then roasted until golden and crisp.",
    },
    cost: 35,
    time: 45,
    difficulty: 1,
    ingredients: [
      ["中型薯仔", "Medium potatoes", 500, "g"],
      ["蒜頭", "Garlic", 2, "clove"],
      ["新鮮迷迭香", "Fresh rosemary", 1, "stalk"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1.5, "tbsp"],
      ["鹽", "Salt", 0.5, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
      ["檸檬汁", "Lemon juice", 1, "tsp"],
    ],
    steps: [
      ["焗爐預熱至220°C。薯仔洗淨抹乾，切成約2厘米方塊。", "Preheat the oven to 220°C. Wash and dry the potatoes, then cut into 2 cm cubes."],
      ["迷迭香摘葉切碎，蒜頭切片；薯仔與橄欖油、香草、蒜頭及調味料拌勻。", "Chop the rosemary leaves and slice the garlic; toss potatoes with oil, herbs, garlic and seasonings."],
      ["薯仔平鋪焗盤，焗30至35分鐘，中途翻拌一次，至金黃及中心熟透。", "Spread on a tray and roast 30–35 minutes, turning once, until golden and cooked through."],
      ["出爐後拌入檸檬汁，試味並按需要加鹽，趁熱享用。", "Toss with lemon juice, adjust the salt to taste and serve hot."],
    ],
    tip: {
      zh: "薯仔切得大小相近會更均勻受熱；焗盤不要擠得太密，較容易焗香脆。",
      en: "Cut evenly and leave space on the tray so the potatoes roast crisp rather than steam.",
    },
  }),
  westernRecipe({
    id: "caesar-style-salad",
    name: { zh: "凱撒風味沙律", en: "Caesar-Style Salad" },
    category: "vegetable",
    role: "side",
    description: {
      zh: "爽脆羅馬生菜配香煎雞肉、自製免生蛋凱撒醬及麵包粒。",
      en: "Crisp romaine with pan-seared chicken, an egg-free Caesar-style dressing and croutons.",
    },
    cost: 75,
    time: 25,
    difficulty: 1,
    ingredients: [
      ["羅馬生菜", "Romaine lettuce", 1, "piece"],
      ["雞胸肉", "Chicken breast", 220, "g"],
      ["麵包粒", "Croutons", 40, "g"],
      ["巴馬臣芝士碎", "Grated Parmesan", 25, "g"],
      ["原味希臘乳酪", "Plain Greek yogurt", 60, "g"],
      ["蛋黃醬", "Mayonnaise", 1, "tbsp"],
      ["檸檬汁", "Lemon juice", 1, "tbsp"],
    ],
    seasonings: [
      ["蒜蓉", "Minced garlic", 0.5, "tsp"],
      ["橄欖油", "Olive oil", 1, "tsp"],
      ["鹽", "Salt", 0.25, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["雞胸肉抹上橄欖油、鹽和黑胡椒；平底鑊中火煎每面約5至7分鐘，至中心全熟、沒有粉紅色，稍放涼後切片。", "Season the chicken with oil, salt and pepper; pan-fry 5–7 minutes per side until fully cooked with no pink in the centre, rest briefly and slice."],
      ["將希臘乳酪、蛋黃醬、檸檬汁及蒜蓉拌勻，按需要加少許鹽和黑胡椒。", "Mix the yogurt, mayonnaise, lemon juice and garlic; season with a little salt and pepper if needed."],
      ["生菜洗淨並徹底瀝乾，撕成易入口大小，加入一半醬汁拌勻。", "Wash and thoroughly dry the lettuce, tear into bite-sized pieces and toss with half the dressing."],
      ["鋪上雞肉片、麵包粒及巴馬臣芝士碎，淋上餘下醬汁即成。", "Top with chicken, croutons and Parmesan; drizzle with the remaining dressing and serve."],
    ],
    tip: {
      zh: "生菜洗後要徹底瀝乾，醬汁才會掛得住；雞肉可用溫度計確認中心達74°C。",
      en: "Dry the lettuce thoroughly so the dressing clings; check the chicken reaches 74°C at the centre.",
    },
  }),
  westernRecipe({
    id: "french-onion-soup",
    name: { zh: "法式洋蔥湯", en: "French Onion Soup" },
    category: "soup",
    role: "soup",
    description: {
      zh: "洋蔥慢炒至焦糖色，再以牛肉湯和少量白酒煮出香甜濃郁的法式湯。",
      en: "Slow-caramelised onions simmered in beef stock and a splash of white wine for a rich French soup.",
    },
    cost: 75,
    time: 55,
    difficulty: 2,
    ingredients: [
      ["黃洋蔥", "Yellow onions", 3, "pc"],
      ["無鹽牛油", "Unsalted butter", 25, "g"],
      ["牛肉湯", "Beef stock", 750, "ml"],
      ["乾白酒", "Dry white wine", 100, "ml"],
      ["中筋麵粉", "Plain flour", 1, "tbsp"],
      ["法包", "Baguette", 4, "slice"],
      ["格呂耶爾芝士（或瑞士芝士）", "Gruyère or Swiss cheese", 60, "g"],
    ],
    seasonings: [
      ["橄欖油", "Olive oil", 1, "tbsp"],
      ["百里香", "Thyme", 0.5, "tsp"],
      ["鹽及黑椒", "Salt and black pepper", 1, "pinch"],
    ],
    steps: [
      ["洋蔥去皮切薄片。厚底鍋中小火融化牛油並加入橄欖油，放入洋蔥炒約25分鐘至深金黃色、軟身；太乾可加少許水。", "Peel and thinly slice the onions. Melt butter with oil over medium-low heat and cook the onions for about 25 minutes until deep golden and soft; add a splash of water if dry."],
      ["加入麵粉和百里香炒1分鐘，倒入白酒刮起鍋底焦香，再加牛肉湯煮滾；轉細火半蓋煮15分鐘，以鹽和黑椒調味。", "Stir in flour and thyme for 1 minute. Add wine, scraping up browned bits, then stock; bring to a boil, partly cover and simmer for 15 minutes. Season."],
      ["焗爐預熱至220°C。法包片焗約4分鐘至微脆，灑上芝士再焗2至3分鐘至融化金黃。", "Preheat the oven to 220°C. Toast the baguette for 4 minutes, top with cheese and bake 2–3 minutes more until melted and golden."],
      ["熱湯盛入耐熱湯碗，各放兩片芝士麵包在湯面，趁熱享用。", "Ladle the hot soup into oven-safe bowls, float two cheesy toasts on each and serve hot."],
    ],
    tip: {
      zh: "洋蔥要用中小火慢炒至金黃，避免大火炒燶而帶苦味。",
      en: "Cook the onions slowly over medium-low heat until golden; high heat can burn them and make the soup bitter.",
    },
  }),
  internationalRecipe({
    id: "japanese-a5-wagyu-steak",
    name: { zh: "日本 A5 和牛鐵板燒", en: "Japanese A5 Wagyu Steak" },
    country: "japan",
    category: "meat",
    role: "main",
    protein: "beef",
    description: {
      zh: "以高溫快速煎香油花豐富的 A5 和牛，簡單調味突出肉香。",
      en: "A5 Wagyu with generous marbling, seared quickly over high heat and simply seasoned to let the beef shine.",
    },
    cost: 520,
    time: 20,
    difficulty: 2,
    ingredients: [["日本 A5 和牛扒", "Japanese A5 Wagyu steaks", 300, "g"]],
    seasonings: [
      ["海鹽", "Sea salt", 0.5, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
      ["蒜頭", "Garlic", 2, "clove"],
      ["牛油", "Butter", 15, "g"],
    ],
    steps: [
      ["和牛放室溫約20分鐘，用廚房紙印乾；煎前才撒上海鹽和黑胡椒。", "Bring the Wagyu to room temperature for about 20 minutes and pat dry; season with salt and pepper just before cooking."],
      ["厚底鑊燒至非常熱，不用加油，放入牛扒每面煎約60至90秒至焦香。", "Heat a heavy pan until very hot. Add no oil and sear the steaks for 60–90 seconds per side until deeply browned."],
      ["加入牛油及拍裂的蒜頭，將融化牛油淋在牛扒上約30秒。", "Add the butter and crushed garlic, then baste the steaks with the foaming butter for about 30 seconds."],
      ["離火靜置3分鐘，逆紋切片，趁熱享用。", "Rest off the heat for 3 minutes, slice against the grain and serve hot."],
    ],
    tip: {
      zh: "和牛油脂豐富，煎鑊毋須落油；時間短一點可保留軟嫩口感。",
      en: "Wagyu is richly marbled, so the pan needs no extra oil; a short sear keeps it tender.",
    },
  }),
  internationalRecipe({
    id: "korean-galbi-short-ribs",
    name: { zh: "韓式醬燒牛肋骨", en: "Korean Soy-Braised Galbi" },
    country: "korea",
    category: "meat",
    role: "main",
    protein: "beef",
    description: {
      zh: "牛肋骨以梨蓉、醬油和芝麻油醃香，再慢煮至軟腍入味。",
      en: "Beef short ribs marinated with pear, soy and sesame, then slowly braised until tender.",
    },
    cost: 380,
    time: 110,
    difficulty: 2,
    ingredients: [
      ["牛肋骨", "Beef short ribs", 650, "g"],
      ["韓國梨", "Korean pear", 0.5, "pc"],
      ["紅蘿蔔", "Carrot", 1, "pc"],
      ["白蘿蔔", "Daikon radish", 150, "g"],
    ],
    seasonings: [
      ["生抽", "Soy sauce", 4, "tbsp"],
      ["麻油", "Sesame oil", 1, "tbsp"],
      ["蒜蓉", "Minced garlic", 1, "tbsp"],
      ["紅糖", "Brown sugar", 1, "tbsp"],
      ["米酒", "Rice wine", 2, "tbsp"],
    ],
    steps: [
      ["牛肋骨浸冷水30分鐘，中途換水一次，瀝乾備用。", "Soak the ribs in cold water for 30 minutes, changing the water once, then drain."],
      ["韓國梨磨蓉，與生抽、麻油、蒜蓉、紅糖及米酒拌成醃汁，加入牛肋骨醃至少30分鐘。", "Grate the pear and mix with soy, sesame oil, garlic, brown sugar and rice wine. Marinate the ribs for at least 30 minutes."],
      ["連醃汁及約300毫升水放入厚底鍋煮滾，轉細火加蓋炆約75分鐘。", "Add the ribs, marinade and about 300 ml water to a heavy pot. Bring to a boil, cover and simmer gently for about 75 minutes."],
      ["加入紅蘿蔔及白蘿蔔再炆20分鐘，至牛肉軟腍、醬汁濃稠即成。", "Add the carrot and daikon and braise for another 20 minutes until the beef is tender and the sauce is glossy."],
    ],
    tip: {
      zh: "用梨蓉天然嫩化牛肉；炆煮時保持細火，肉質會更軟滑。",
      en: "Pear naturally tenderises the beef; keep the braise at a gentle simmer for the softest texture.",
    },
  }),
  internationalRecipe({
    id: "french-duck-breast",
    name: { zh: "法式香煎鴨胸橙汁", en: "French Duck Breast with Orange" },
    country: "france",
    category: "meat",
    role: "main",
    description: {
      zh: "鴨皮煎至金黃酥脆，配上橙汁與紅酒醋調成的亮澤醬汁。",
      en: "Crisp-skinned duck breast served with a glossy orange and red-wine-vinegar pan sauce.",
    },
    cost: 340,
    time: 35,
    difficulty: 2,
    ingredients: [
      ["鴨胸", "Duck breasts", 2, "pc"],
      ["橙", "Orange", 1, "pc"],
    ],
    seasonings: [
      ["紅酒醋", "Red wine vinegar", 1, "tbsp"],
      ["蜂蜜", "Honey", 1, "tbsp"],
      ["牛油", "Butter", 15, "g"],
      ["海鹽及黑胡椒", "Sea salt and black pepper", 1, "pinch"],
    ],
    steps: [
      ["鴨胸抹乾，在鴨皮以刀劃淺格紋，注意不要切到肉；兩面撒鹽和黑胡椒。", "Pat the duck dry and score a shallow crosshatch through the skin without cutting the meat. Season both sides."],
      ["冷鑊放入鴨胸，鴨皮向下，中細火煎8至10分鐘，倒走多餘鴨油。", "Place the duck skin-side down in a cold pan. Cook over medium-low heat for 8–10 minutes, pouring off excess fat."],
      ["翻面煎約4分鐘，移至碟上靜置8分鐘；倒去大部分鴨油。", "Turn and cook for about 4 minutes. Rest on a plate for 8 minutes and pour most of the duck fat from the pan."],
      ["原鑊加入橙汁、橙皮屑、紅酒醋及蜂蜜煮至略濃，熄火拌入牛油；鴨胸切片配醬汁。", "Add orange juice and zest, vinegar and honey to the pan and reduce until lightly syrupy. Off the heat, whisk in butter; slice the duck and serve with the sauce."],
    ],
    tip: {
      zh: "從冷鑊開始煎能慢慢逼出鴨皮脂肪，成品更酥脆。",
      en: "Starting in a cold pan slowly renders the fat and helps the duck skin turn crisp.",
    },
  }),
  internationalRecipe({
    id: "italian-lobster-risotto",
    name: { zh: "意式龍蝦藏紅花燴飯", en: "Italian Lobster Saffron Risotto" },
    country: "italy",
    category: "seafood",
    role: "main",
    protein: "seafood",
    description: {
      zh: "龍蝦肉、藏紅花與帕馬森芝士，煮成濃郁細滑的意大利燴飯。",
      en: "Lobster, saffron and Parmesan folded into a rich, creamy Italian risotto.",
    },
    cost: 420,
    time: 45,
    difficulty: 3,
    ingredients: [
      ["龍蝦尾肉", "Lobster tail meat", 250, "g"],
      ["意大利米", "Arborio rice", 180, "g"],
      ["洋蔥", "Onion", 0.5, "pc"],
      ["帕馬森芝士", "Parmesan cheese", 40, "g"],
      ["魚湯", "Fish stock", 700, "ml"],
    ],
    seasonings: [
      ["白酒", "White wine", 100, "ml"],
      ["藏紅花", "Saffron", 0.15, "g"],
      ["牛油", "Butter", 25, "g"],
      ["橄欖油", "Olive oil", 1, "tbsp"],
    ],
    steps: [
      ["魚湯加熱至微滾，加入藏紅花浸泡；龍蝦肉切件，洋蔥切碎。", "Warm the stock to a gentle simmer and steep the saffron in it. Cut the lobster into chunks and finely dice the onion."],
      ["鍋中以橄欖油炒香洋蔥，加入意大利米炒至米粒邊緣微透。", "Soften the onion in olive oil, then add the rice and toast until the edges look translucent."],
      ["加入白酒煮至吸收，之後每次加入一勺熱湯並持續攪拌，待吸收後再加，約18分鐘。", "Add the wine and cook until absorbed. Add hot stock a ladle at a time, stirring and allowing it to absorb; repeat for about 18 minutes."],
      ["最後5分鐘加入龍蝦煮熟；熄火拌入牛油及芝士，趁熱享用。", "Add the lobster for the final 5 minutes. Off the heat, stir in the butter and Parmesan and serve immediately."],
    ],
    tip: {
      zh: "高湯要保持熱，燴飯邊煮邊攪，才能煮出自然滑順的口感。",
      en: "Keep the stock hot and stir as you cook for a naturally silky risotto.",
    },
  }),
  internationalRecipe({
    id: "spanish-seafood-paella",
    name: { zh: "西班牙藏紅花海鮮飯", en: "Spanish Saffron Seafood Paella" },
    country: "spain",
    category: "seafood",
    role: "main",
    protein: "seafood",
    description: {
      zh: "大蝦、青口與藏紅花飯同煮，鍋底帶一層香脆鍋巴。",
      en: "Prawns and mussels cooked with saffron rice, finished with a prized crisp layer at the bottom.",
    },
    cost: 390,
    time: 50,
    difficulty: 2,
    ingredients: [
      ["大蝦", "Jumbo prawns", 250, "g"],
      ["青口", "Mussels", 300, "g"],
      ["西班牙短米", "Spanish short-grain rice", 180, "g"],
      ["雞湯", "Chicken stock", 550, "ml"],
      ["紅甜椒", "Red bell pepper", 1, "pc"],
      ["番茄", "Tomato", 1, "pc"],
    ],
    seasonings: [
      ["藏紅花", "Saffron", 0.1, "g"],
      ["煙燻紅椒粉", "Smoked paprika", 1, "tsp"],
      ["橄欖油", "Olive oil", 1.5, "tbsp"],
      ["檸檬", "Lemon", 0.5, "pc"],
      ["鹽", "Salt", 0.5, "tsp"],
    ],
    steps: [
      ["青口刷洗乾淨，大蝦去腸；番茄切粒，甜椒切條，藏紅花放入熱雞湯浸泡。", "Scrub the mussels and devein the prawns. Dice the tomato, slice the pepper and steep the saffron in hot stock."],
      ["平底鍋燒熱橄欖油，將大蝦兩面煎至轉色後盛起；炒香甜椒和番茄。", "Heat the oil in a wide pan. Sear the prawns until just coloured and set aside; cook the pepper and tomato until fragrant."],
      ["加入米和煙燻紅椒粉拌炒，倒入藏紅花雞湯，調味後鋪平米粒。", "Stir in the rice and paprika. Pour in the saffron stock, season and spread the rice evenly."],
      ["中火煮約15分鐘，不要攪拌；放上青口及大蝦，再煮5至8分鐘至米熟、青口打開，配檸檬享用。", "Cook uncovered over medium heat for about 15 minutes without stirring. Add the mussels and prawns and cook 5–8 minutes more until the rice is tender and mussels open; serve with lemon."],
    ],
    tip: {
      zh: "最後數分鐘不要攪動米飯，鍋底才會形成香脆的 socarrat。",
      en: "Leave the rice undisturbed for the final minutes to develop a crisp socarrat on the bottom.",
    },
  }),
  internationalRecipe({
    id: "indian-lamb-rogan-josh",
    name: { zh: "印度羊肉咖喱 Rogan Josh", en: "Indian Lamb Rogan Josh" },
    country: "india",
    category: "meat",
    role: "main",
    protein: "lamb",
    description: {
      zh: "羊肩肉以香料、番茄及乳酪慢煮，醬汁濃厚帶暖香。",
      en: "Lamb shoulder slowly simmered with warm spices, tomato and yogurt in a rich, aromatic sauce.",
    },
    cost: 320,
    time: 105,
    difficulty: 2,
    ingredients: [
      ["羊肩肉", "Lamb shoulder", 500, "g"],
      ["洋蔥", "Onion", 1, "pc"],
      ["番茄碎", "Crushed tomatoes", 200, "g"],
      ["原味乳酪", "Plain yogurt", 100, "g"],
      ["薑蓉", "Grated ginger", 1, "tbsp"],
      ["蒜蓉", "Minced garlic", 1, "tbsp"],
    ],
    seasonings: [
      ["印度綜合香料", "Garam masala", 1, "tsp"],
      ["孜然粉", "Ground cumin", 1, "tsp"],
      ["辣椒粉", "Chilli powder", 0.5, "tsp"],
      ["植物油", "Vegetable oil", 1, "tbsp"],
      ["鹽", "Salt", 0.75, "tsp"],
    ],
    steps: [
      ["羊肉切大塊，乳酪拌入一半綜合香料和少許鹽，與羊肉拌勻醃30分鐘。", "Cut the lamb into large chunks. Mix the yogurt with half the garam masala and a little salt, then marinate the lamb for 30 minutes."],
      ["厚底鍋燒熱油，洋蔥炒至金黃，加入薑蓉、蒜蓉及餘下香料炒香。", "Heat the oil in a heavy pot. Cook the onion until golden, then add the ginger, garlic and remaining spices."],
      ["加入羊肉連醃料煎至表面上色，拌入番茄碎及約200毫升水。", "Add the lamb and marinade and brown the outside. Stir in the tomatoes and about 200 ml water."],
      ["加蓋以細火炆約75分鐘至羊肉軟腍，試味後配飯享用。", "Cover and simmer gently for about 75 minutes until the lamb is tender. Adjust the seasoning and serve with rice."],
    ],
    tip: {
      zh: "羊肉以乳酪醃過會更嫩；炆煮期間偶爾攪拌，避免醬汁黏底。",
      en: "Yogurt tenderises the lamb; stir occasionally while braising to keep the sauce from catching.",
    },
  }),
  internationalRecipe({
    id: "mexican-birria-tacos",
    name: { zh: "墨西哥慢燉牛肉 Birria Taco", en: "Mexican Slow-Braised Birria Tacos" },
    country: "mexico",
    category: "meat",
    role: "main",
    protein: "beef",
    description: {
      zh: "牛腩以乾辣椒及香料慢燉至軟腍，再煎成外脆內嫩的 taco。",
      en: "Beef braised with dried chillies and spices until tender, then crisped in tortillas for richly flavoured tacos.",
    },
    cost: 310,
    time: 150,
    difficulty: 3,
    ingredients: [
      ["牛腩", "Beef brisket", 500, "g"],
      ["粟米餅", "Corn tortillas", 8, "pc"],
      ["牛肉湯", "Beef stock", 500, "ml"],
      ["番茄", "Tomato", 1, "pc"],
      ["白洋蔥", "White onion", 1, "pc"],
      ["車打芝士", "Cheddar cheese", 60, "g"],
    ],
    seasonings: [
      ["乾辣椒", "Dried chillies", 3, "pc"],
      ["孜然粉", "Ground cumin", 1, "tsp"],
      ["牛至", "Dried oregano", 1, "tsp"],
      ["蘋果醋", "Apple cider vinegar", 1, "tbsp"],
      ["鹽", "Salt", 0.75, "tsp"],
    ],
    steps: [
      ["乾辣椒去籽，以熱水浸軟；與番茄、孜然、牛至及醋打成醬。", "Remove the seeds from the dried chillies and soak them in hot water until soft. Blend with the tomato, cumin, oregano and vinegar."],
      ["牛腩切大塊，厚底鍋中煎至表面焦香，倒入辣椒醬及牛肉湯。", "Cut the brisket into large chunks and brown in a heavy pot. Pour in the chilli sauce and beef stock."],
      ["加蓋以細火炆約2小時，至牛肉可輕易撕開；撈起牛肉撕成絲，保留湯汁。", "Cover and braise gently for about 2 hours until the beef pulls apart easily. Shred the beef and keep the broth."],
      ["粟米餅沾少許湯汁，放入平底鍋，加入牛肉及芝士，對摺煎至兩面香脆；配洋蔥碎及湯汁享用。", "Dip each tortilla lightly in the broth. Fill with beef and cheese, fold and pan-fry until crisp on both sides. Serve with diced onion and broth."],
    ],
    tip: {
      zh: "牛肉要炆到容易撕開，餅皮只沾薄薄一層湯汁便可，避免煎時散開。",
      en: "Braise the beef until it shreds easily; dip tortillas lightly so they crisp instead of falling apart.",
    },
  }),
  internationalRecipe({
    id: "thai-river-prawn-salad",
    name: { zh: "泰式炭燒大頭蝦沙律", en: "Thai Grilled River Prawn Salad" },
    country: "thailand",
    category: "seafood",
    role: "side",
    description: {
      zh: "炭燒大頭蝦配香草、青檸和魚露，酸辣鮮香的泰式沙律。",
      en: "Char-grilled river prawns with fresh herbs, lime and fish sauce in a bright Thai-style salad.",
    },
    cost: 230,
    time: 30,
    difficulty: 2,
    ingredients: [
      ["大頭蝦", "Giant river prawns", 2, "pc"],
      ["青檸", "Lime", 2, "pc"],
      ["紫洋蔥", "Red onion", 0.5, "pc"],
      ["薄荷葉", "Mint leaves", 10, "g"],
      ["芫荽", "Coriander", 10, "g"],
      ["車厘茄", "Cherry tomatoes", 100, "g"],
    ],
    seasonings: [
      ["魚露", "Fish sauce", 1, "tbsp"],
      ["棕櫚糖", "Palm sugar", 1, "tsp"],
      ["紅辣椒", "Red chilli", 1, "pc"],
      ["橄欖油", "Oil", 1, "tsp"],
    ],
    steps: [
      ["大頭蝦洗淨抹乾，表面掃少許油；紫洋蔥切薄片，車厘茄切半。", "Rinse and dry the prawns, then brush lightly with oil. Thinly slice the red onion and halve the tomatoes."],
      ["魚露、青檸汁、棕櫚糖及切碎紅辣椒拌勻成酸辣汁。", "Mix the fish sauce, lime juice, palm sugar and finely chopped chilli into a dressing."],
      ["燒熱烤鍋，大頭蝦每面烤約3至4分鐘至熟透，取出剪開蝦殼取肉。", "Heat a grill pan and cook the prawns for 3–4 minutes per side until opaque. Remove and split the shells to take out the meat."],
      ["蝦肉與洋蔥、車厘茄及香草拌勻，淋上酸辣汁即成。", "Toss the prawn meat with onion, tomatoes and herbs, then dress with the lime mixture."],
    ],
    tip: {
      zh: "大頭蝦容易過熟，蝦肉轉橙紅且不透明便可離火。",
      en: "River prawns overcook quickly; remove them as soon as the flesh turns orange and opaque.",
    },
  }),
  internationalRecipe({
    id: "greek-feta-salad",
    name: { zh: "希臘菲達芝士沙律", en: "Greek Feta and Olive Salad" },
    country: "greece",
    category: "vegetable",
    role: "side",
    description: {
      zh: "菲達芝士、卡拉馬塔橄欖、番茄及青瓜拌上初榨橄欖油。",
      en: "Feta, Kalamata olives, ripe tomatoes and cucumber dressed with extra-virgin olive oil.",
    },
    cost: 165,
    time: 15,
    difficulty: 1,
    ingredients: [
      ["菲達芝士", "Feta cheese", 120, "g"],
      ["卡拉馬塔橄欖", "Kalamata olives", 60, "g"],
      ["番茄", "Tomatoes", 2, "pc"],
      ["青瓜", "Cucumber", 1, "pc"],
      ["紅洋蔥", "Red onion", 0.5, "pc"],
    ],
    seasonings: [
      ["初榨橄欖油", "Extra-virgin olive oil", 2, "tbsp"],
      ["乾牛至", "Dried oregano", 0.5, "tsp"],
      ["紅酒醋", "Red wine vinegar", 1, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["番茄切角，青瓜切厚片，紅洋蔥切薄片；菲達芝士切大塊。", "Cut the tomatoes into wedges, slice the cucumber thickly and the onion thinly, and break the feta into large pieces."],
      ["將番茄、青瓜、洋蔥及橄欖放入大碗，輕輕拌勻。", "Place the tomatoes, cucumber, onion and olives in a large bowl and toss gently."],
      ["放上菲達芝士，淋上橄欖油及紅酒醋，撒上牛至和黑胡椒。", "Top with feta, drizzle with olive oil and red wine vinegar, and sprinkle with oregano and black pepper."],
      ["室溫靜置5分鐘讓味道融合，配新鮮麵包享用。", "Leave at room temperature for 5 minutes to let the flavours mingle, then serve with fresh bread."],
    ],
    tip: {
      zh: "菲達芝士本身偏鹹，先試味再決定是否另加鹽。",
      en: "Feta is naturally salty, so taste before adding any extra salt.",
    },
  }),
  internationalRecipe({
    id: "vietnamese-beef-pho-soup",
    name: { zh: "越南香料牛肉河粉湯", en: "Vietnamese Beef Pho Soup" },
    country: "vietnam",
    category: "soup",
    role: "soup",
    description: {
      zh: "牛骨湯加入八角、肉桂和薑，配牛肉片及河粉，香氣層次豐富。",
      en: "Beef broth infused with star anise, cinnamon and ginger, served with sliced beef and rice noodles.",
    },
    cost: 240,
    time: 90,
    difficulty: 2,
    ingredients: [
      ["牛腱片", "Sliced beef shank", 220, "g"],
      ["牛骨湯", "Beef stock", 1000, "ml"],
      ["河粉", "Rice noodles", 180, "g"],
      ["洋蔥", "Onion", 0.5, "pc"],
      ["薑", "Fresh ginger", 30, "g"],
      ["青檸", "Lime", 1, "pc"],
      ["九層塔", "Thai basil", 10, "g"],
    ],
    seasonings: [
      ["八角", "Star anise", 2, "pc"],
      ["肉桂枝", "Cinnamon stick", 1, "pc"],
      ["魚露", "Fish sauce", 1, "tbsp"],
      ["冰糖", "Rock sugar", 1, "tsp"],
      ["豆芽", "Bean sprouts", 80, "g"],
    ],
    steps: [
      ["薑及洋蔥切半，放乾鑊煎至表面微焦；八角和肉桂稍稍烘香。", "Halve the ginger and onion and char them in a dry pan. Briefly toast the star anise and cinnamon until fragrant."],
      ["牛骨湯加入薑、洋蔥、八角及肉桂，小火煮45分鐘；以魚露和冰糖調味。", "Simmer the stock with ginger, onion, star anise and cinnamon for 45 minutes. Season with fish sauce and rock sugar."],
      ["河粉依包裝指示煮熟，瀝乾分入碗中；生牛肉片鋪在河粉上。", "Cook the rice noodles according to the package, drain into bowls and arrange the raw beef slices on top."],
      ["湯煮至大滾，直接沖入碗中燙熟牛肉；配豆芽、九層塔及青檸享用。", "Bring the broth to a rolling boil and pour over the bowls to cook the beef. Serve with sprouts, basil and lime."],
    ],
    tip: {
      zh: "湯必須滾燙才可沖熟薄牛肉片；香料浸得愈久，湯底愈醇厚。",
      en: "Pour the broth over the beef while it is at a rolling boil; a longer spice infusion deepens the broth.",
    },
  }),
  internationalRecipe({
    id: "portuguese-custard-tarts",
    name: { zh: "葡式焦糖蛋撻", en: "Portuguese Pastéis de Nata" },
    country: "portugal",
    category: "dessert",
    role: "dessert",
    description: {
      zh: "千層酥皮包著香草蛋奶餡，表面焗出焦糖色斑點。",
      en: "Flaky pastry filled with vanilla custard and baked until the tops are beautifully blistered.",
    },
    cost: 185,
    time: 50,
    difficulty: 3,
    ingredients: [
      ["冷凍千層酥皮", "Frozen puff pastry", 250, "g"],
      ["蛋黃", "Egg yolks", 4, "pc"],
      ["淡忌廉", "Heavy cream", 200, "ml"],
      ["全脂牛奶", "Whole milk", 120, "ml"],
      ["砂糖", "Granulated sugar", 100, "g"],
    ],
    seasonings: [
      ["雲呢拿香油", "Vanilla extract", 1, "tsp"],
      ["檸檬皮", "Lemon zest", 1, "tsp"],
      ["肉桂粉", "Ground cinnamon", 0.25, "tsp"],
    ],
    steps: [
      ["焗爐預熱至230°C。酥皮捲成長卷，切成6段，切面向上放入撻模並壓出薄底及高邊。", "Preheat the oven to 230°C. Roll the pastry into a log, cut into 6 pieces and press each cut-side up into a tart mould."],
      ["牛奶、忌廉、砂糖及檸檬皮加熱至糖溶化，稍放涼後拌入蛋黃及雲呢拿。", "Warm the milk, cream, sugar and lemon zest until the sugar dissolves. Cool slightly, then whisk in the yolks and vanilla."],
      ["蛋奶餡過篩後倒入酥皮約八成滿，放入焗爐焗約15至18分鐘。", "Strain the custard into the pastry shells, filling each about four-fifths full, and bake for 15–18 minutes."],
      ["表面出現深色焦斑、酥皮金黃即可取出；放涼後撒上肉桂粉。", "Remove when the tops are deeply blistered and the pastry is golden. Cool slightly and dust with cinnamon."],
    ],
    tip: {
      zh: "焗爐要預熱足夠熱，蛋撻表面才會出現葡式焦糖斑點。",
      en: "A thoroughly preheated hot oven is essential for the signature blistered tops.",
    },
  }),
  internationalRecipe({
    id: "french-black-truffle-beef",
    name: { zh: "法式黑松露忌廉牛柳", en: "French Beef Tenderloin with Black Truffle" },
    country: "france",
    category: "meat",
    role: "main",
    protein: "beef",
    description: {
      zh: "香煎牛柳配新鮮黑松露忌廉汁，帶出法式餐廳級的濃郁香氣。",
      en: "Pan-seared tenderloin finished with a luxurious cream sauce scented with fresh black truffle.",
    },
    cost: 880,
    time: 40,
    difficulty: 3,
    ingredients: [
      ["牛柳", "Beef tenderloin steaks", 400, "g"],
      ["新鮮黑松露", "Fresh black truffle", 18, "g"],
      ["紅蔥頭", "Shallot", 2, "pc"],
      ["淡忌廉", "Heavy cream", 180, "ml"],
      ["牛肉湯", "Beef stock", 100, "ml"],
    ],
    seasonings: [
      ["牛油", "Butter", 30, "g"],
      ["干邑", "Cognac", 30, "ml"],
      ["橄欖油", "Olive oil", 1, "tbsp"],
      ["海鹽及黑胡椒", "Sea salt and black pepper", 1, "pinch"],
    ],
    steps: [
      ["牛柳放室溫約20分鐘並印乾，兩面撒上海鹽及黑胡椒。黑松露刨薄片，留少量作最後裝飾。", "Bring the tenderloin to room temperature for about 20 minutes and pat dry. Season well; shave the truffle and reserve a little for garnish."],
      ["厚底鑊燒熱橄欖油，牛柳每面煎2至3分鐘至所需熟度，移至暖碟靜置。", "Heat olive oil in a heavy pan and sear the steaks for 2–3 minutes per side, to your preferred doneness. Rest on a warm plate."],
      ["原鑊放牛油及切碎紅蔥頭炒香，加入干邑煮至酒氣散去，再倒入牛肉湯及忌廉煮至略濃。", "Add butter and finely chopped shallot to the pan. Cook until fragrant, add cognac and reduce, then pour in the stock and cream and simmer until slightly thickened."],
      ["熄火拌入大部分黑松露片，試味後淋在牛柳上，放上餘下松露即成。", "Off the heat, stir in most of the truffle. Adjust the seasoning, spoon the sauce over the steaks and finish with the remaining truffle."],
    ],
    tip: {
      zh: "黑松露不宜大火久煮，熄火後才加入可保留其細緻香氣。",
      en: "Avoid boiling the truffle; stirring it in off the heat preserves its delicate aroma.",
    },
  }),
  internationalRecipe({
    id: "french-lobster-thermidor",
    name: { zh: "法式芝士焗龍蝦 Thermidor", en: "French Lobster Thermidor" },
    country: "france",
    category: "seafood",
    role: "main",
    protein: "seafood",
    description: {
      zh: "龍蝦肉拌白酒忌廉芥末醬，放回蝦殼鋪芝士焗至金黃。",
      en: "Lobster folded through a white-wine mustard cream, returned to its shell and gratinéed until golden.",
    },
    cost: 720,
    time: 55,
    difficulty: 3,
    ingredients: [
      ["龍蝦", "Whole lobster", 1, "fish"],
      ["蘑菇", "Mushrooms", 100, "g"],
      ["格呂耶爾芝士", "Gruyère cheese", 70, "g"],
      ["淡忌廉", "Heavy cream", 120, "ml"],
    ],
    seasonings: [
      ["白酒", "White wine", 80, "ml"],
      ["第戎芥末", "Dijon mustard", 1, "tsp"],
      ["牛油", "Butter", 25, "g"],
      ["麵粉", "Plain flour", 1, "tsp"],
      ["海鹽及白胡椒", "Sea salt and white pepper", 1, "pinch"],
    ],
    steps: [
      ["龍蝦放入沸水煮約8分鐘至半熟，取出放涼，縱向切半並小心取出蝦肉，保留蝦殼。", "Boil the lobster for about 8 minutes until partly cooked. Cool, halve lengthways, remove the meat carefully and reserve the shells."],
      ["蝦肉切塊；鑊中融化牛油，蘑菇炒軟，加入麵粉拌勻，再倒入白酒煮至略收。", "Cut the lobster meat into chunks. Melt the butter, soften the mushrooms, stir in the flour and add the wine; reduce slightly."],
      ["加入忌廉及第戎芥末煮至醬汁濃稠，放回蝦肉拌勻，以鹽和白胡椒調味。", "Add cream and Dijon mustard and simmer until thick. Fold in the lobster and season with salt and white pepper."],
      ["將餡料放回蝦殼，撒上芝士，以220°C焗約8分鐘至芝士金黃冒泡。", "Spoon the filling into the shells, top with cheese and bake at 220°C for about 8 minutes until bubbling and golden."],
    ],
    tip: {
      zh: "蝦肉只先煮至半熟，焗完仍然彈牙；切蝦殼時小心使用廚房剪。",
      en: "Part-cook the lobster so it stays tender after baking, and use kitchen shears carefully to split the shell.",
    },
  }),
  internationalRecipe({
    id: "italian-black-truffle-tagliolini",
    name: { zh: "意式黑松露牛油手工麵", en: "Italian Tagliolini with Black Truffle" },
    country: "italy",
    category: "pasta",
    role: "main",
    protein: "other",
    description: {
      zh: "新鮮手工細蛋麵裹上帕馬森牛油汁，再刨上黑松露薄片。",
      en: "Fresh egg tagliolini coated in Parmesan butter and finished with delicate shavings of black truffle.",
    },
    cost: 620,
    time: 25,
    difficulty: 2,
    ingredients: [
      ["新鮮手工 Tagliolini", "Fresh tagliolini pasta", 250, "g"],
      ["新鮮黑松露", "Fresh black truffle", 20, "g"],
      ["帕馬森芝士", "Parmesan cheese", 60, "g"],
      ["無鹽牛油", "Unsalted butter", 60, "g"],
    ],
    seasonings: [
      ["特級初榨橄欖油", "Extra-virgin olive oil", 1, "tbsp"],
      ["海鹽", "Sea salt", 0.5, "tsp"],
      ["黑胡椒", "Black pepper", 0.25, "tsp"],
    ],
    steps: [
      ["黑松露用軟刷清潔，刨出薄片；帕馬森芝士磨碎備用。", "Clean the truffle gently with a soft brush and shave it thinly. Finely grate the Parmesan."],
      ["大鍋鹽水煮滾，按包裝時間煮 Tagliolini 至彈牙，保留一杯意粉水。", "Bring a large pot of salted water to a boil. Cook the tagliolini until al dente and reserve a cup of pasta water."],
      ["平底鑊以小火融化牛油，加入橄欖油及約半杯意粉水，拌至乳化。", "Melt the butter gently in a skillet. Add the olive oil and about half a cup of pasta water, stirring to emulsify."],
      ["加入瀝乾意粉及帕馬森芝士快速拌勻，以黑胡椒調味，盛碟後刨上黑松露即成。", "Add the drained pasta and Parmesan and toss quickly. Season with black pepper, plate and shave the truffle over the top."],
    ],
    tip: {
      zh: "黑松露在上桌前才刨，香氣最突出；意粉水要分次加入，令牛油汁滑身不油膩。",
      en: "Shave the truffle just before serving for the fullest aroma, and add pasta water gradually for a silky sauce.",
    },
  }),
];
RECIPES.push(...ADDITIONAL_RECIPES);

// Recipes predating the style tags are home-style Chinese dishes. Infer a
// consistent primary ingredient category for every course from its ingredients.
for (const recipe of RECIPES) {
  recipe.cuisine ??= "chinese";
  if (recipe.protein && recipe.protein !== "other") continue;
  const text = [recipe.name.zh, recipe.name.en, ...recipe.ingredients.map((i) => `${i.name.zh} ${i.name.en}`)]
    .join(" ")
    .toLowerCase();
  if (
    recipe.category === "seafood" ||
    /(seafood|shrimp|prawn|fish|salmon|cod|scallop|squid|clam|oyster|蝦|魚|蜆|貝|魷|蠔)/i.test(text)
  ) recipe.protein = "seafood";
  else if (/(lamb|羊)/i.test(text)) recipe.protein = "lamb";
  else if (/(beef|牛肉|牛腩|牛扒|牛筋|牛丸|steak)/i.test(text)) recipe.protein = "beef";
  else if (/(pork|豬|排骨|叉燒|肋骨|ribs)/i.test(text)) recipe.protein = "pork";
  else if (/(chicken|雞|雞翼|雞腿|雞扒)/i.test(text)) recipe.protein = "chicken";
  else if (
    recipe.category === "vegetable" ||
    (recipe.role !== "dessert" && /(vegetable|tofu|mushroom|potato|eggplant|cabbage|broccoli|bean|lettuce|spinach|carrot|onion|tomato|茄|豆腐|菇|薯|菜|瓜|蘿蔔|菠菜|椰菜|青瓜)/i.test(text))
  ) recipe.protein = "vegetable";
  else recipe.protein = "other";
}

const SPICY_INGREDIENT_PATTERN =
  /辣|chilli?|jalape[ñn]o|cayenne|sriracha|gochujang|sambal|harissa|hot\s+(?:pepper|paprika|sauce)|sichuan\s+pepper/i;
const OPTIONAL_INGREDIENT_PATTERN = /可選|optional/i;

export function isSpicyRecipe(recipe: Recipe): boolean {
  return [...recipe.ingredients, ...recipe.seasonings].some(({ name }) => {
    const ingredientName = `${name.zh} ${name.en}`;
    return (
      SPICY_INGREDIENT_PATTERN.test(ingredientName) &&
      !OPTIONAL_INGREDIENT_PATTERN.test(ingredientName)
    );
  });
}

export const RECIPE_MAP: Record<string, Recipe> = RECIPES.reduce(
  (acc, recipe) => {
    acc[recipe.id] = recipe;
    return acc;
  },
  {} as Record<string, Recipe>
);

export const MAIN_RECIPES = RECIPES.filter(r => r.role === "main");
export const SIDE_RECIPES = RECIPES.filter(r => r.role === "side");
export const SOUP_RECIPES = RECIPES.filter(r => r.role === "soup");
export const DESSERT_RECIPES = RECIPES.filter(r => r.role === "dessert");
