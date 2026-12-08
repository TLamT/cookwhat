export type Category = "meat" | "seafood" | "vegetable" | "egg" | "soup";
export type Role = "main" | "side" | "soup";
export type CourseKey = "main" | "side" | "soup";
export type Difficulty = 1 | 2 | 3;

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

function ing(nameZh: string, nameEn: string, qty: number, unit: LocalizedText): Ingredient {
  return { name: { zh: nameZh, en: nameEn }, qty, unit };
}

function season(nameZh: string, nameEn: string, qty: number, unit: LocalizedText): Ingredient {
  return { name: { zh: nameZh, en: nameEn }, qty, unit };
}

export const CATEGORIES: CategoryMeta[] = [
  { key: "meat", label: { zh: "肉類", en: "Meat" }, color: "#B85C45", soft: "#F3E1D9" },
  { key: "seafood", label: { zh: "海鮮", en: "Seafood" }, color: "#4E7C86", soft: "#DFEBED" },
  { key: "vegetable", label: { zh: "蔬菜", en: "Vegetables" }, color: "#5C7A4E", soft: "#E5ECDD" },
  { key: "egg", label: { zh: "蛋類", en: "Eggs" }, color: "#B8892E", soft: "#F4EAD3" },
  { key: "soup", label: { zh: "湯品", en: "Soup" }, color: "#8A6A4F", soft: "#EEE3D8" },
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
    name: { zh: "蒜蓉粉絲蒸扇貝", en: "Steamed Scallops with Garlic and Vermicelli" },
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
    seasonings: [season("鹽", "Salt", 0.25, u.tsp), season("油", "Oil", 1, u.tbsp)],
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
    ingredients: [ing("生菜", "Lettuce", 1, u.pc), ing("蒜頭", "Garlic", 2, u.clove)],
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
    ingredients: [ing("青瓜", "Cucumber", 2, u.pc), ing("蒜頭", "Garlic", 2, u.clove)],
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
    seasonings: [season("鹽", "Salt", 0.25, u.tsp), season("糖", "Sugar", 0.5, u.tsp)],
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
    ingredients: [ing("韭菜", "Chinese chives", 200, u.g), ing("雞蛋", "Eggs", 3, u.piece)],
    seasonings: [season("鹽", "Salt", 0.25, u.tsp), season("油", "Oil", 1, u.tbsp)],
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
    seasonings: [season("鹽", "Salt", 0.5, u.tsp), season("白胡椒粉", "White pepper", 0.25, u.tsp)],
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
    seasonings: [season("鹽", "Salt", 0.5, u.tsp), season("白胡椒粉", "White pepper", 0.25, u.tsp)],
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
];

export const RECIPE_MAP: Record<string, Recipe> = RECIPES.reduce(
  (acc, recipe) => {
    acc[recipe.id] = recipe;
    return acc;
  },
  {} as Record<string, Recipe>
);

export const MAIN_RECIPES = RECIPES.filter((r) => r.role === "main");
export const SIDE_RECIPES = RECIPES.filter((r) => r.role === "side");
export const SOUP_RECIPES = RECIPES.filter((r) => r.role === "soup");
