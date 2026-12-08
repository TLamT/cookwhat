import type { Ingredient, Recipe } from "@/data/recipes";
import rawProfiles from "./nutritionProfiles.json";

export interface Nutrients {
  energyKcal: number;
  proteinG: number;
  carbohydrateG: number;
  fatG: number;
  fiberG: number;
  sodiumMg: number;
}

export interface NutritionEstimate {
  perServing: Nutrients;
  coverage: {
    matchedItems: number;
    totalItems: number;
    percentage: number;
    unknownIngredients: string[];
    approximatedIngredients: string[];
  };
}

interface Profile extends Nutrients {
  key: string;
  fdcId: number;
  description: string;
}

interface Alias {
  key: string;
  words: string[];
  approximate?: boolean;
}

const profiles: Record<string, Profile> = Object.fromEntries(
  (rawProfiles as Array<{
    key: string;
    fdcId: number;
    description: string;
    per100g: Nutrients;
  }>).map(({ key, fdcId, description, per100g }) => [
    key,
    { key, fdcId, description, ...per100g },
  ])
);

/**
 * Profiles use representative SR Legacy foods. Brand-specific products and
 * differently named varieties intentionally resolve to a generic proxy.
 */
const aliases: Alias[] = [
  { key: "pork-ribs", words: ["排骨", "豬肋骨", "pork ribs", "pork spareribs", "spare ribs"] },
  { key: "pork-chop", words: ["豬扒", "豬排", "pork chop", "pork chops", "pork loin"] },
  { key: "pork-ground", words: ["免治豬肉", "絞豬肉", "ground pork", "minced pork"] },
  { key: "pork-shoulder", words: ["梅頭豬肉", "豬肩肉", "pork shoulder", "pork belly", "pork"] , approximate: true},
  { key: "pork-shoulder", words: ["排骨肉", "叉燒肉", "ham", "bacon"], approximate: true },
  { key: "chicken-wing", words: ["雞翼", "chicken wing", "chicken wings"] },
  { key: "chicken-thigh", words: ["雞髀", "雞腿", "雞扒", "雞件", "去骨雞髀肉", "boneless chicken thigh", "chicken thigh", "chicken thighs"] },
  { key: "chicken-breast", words: ["雞胸", "雞胸肉", "chicken breast"] },
  { key: "chicken-thigh", words: ["雞肉", "chicken", "poultry"], approximate: true },
  { key: "beef-ground", words: ["免治牛肉", "ground beef", "minced beef"] },
  { key: "beef-tenderloin", words: ["牛柳", "牛柳扒", "beef tenderloin", "filet mignon"] },
  { key: "beef-brisket", words: ["牛腩", "牛胸肉", "beef brisket"] },
  { key: "beef-short-ribs", words: ["牛肋骨", "beef short ribs", "short ribs"] },
  { key: "beef-ground", words: ["牛肉片", "牛腱片", "牛肉", "beef", "steak", "beef shank"], approximate: true },
  { key: "lamb-shoulder", words: ["羊肩", "羊肉", "lamb", "mutton"] },
  { key: "duck-breast", words: ["鴨胸", "鴨肉", "duck breast", "duck"] },
  { key: "salmon", words: ["三文魚", "三文魚柳", "salmon"] },
  { key: "cod", words: ["鱈魚", "鱈魚柳", "cod"] },
  { key: "sea-bass", words: ["鱸魚", "sea bass"] },
  { key: "white-fish", words: ["白肉魚", "白肉魚柳", "魚柳", "魚片", "fish fillet", "white fish"], approximate: true },
  { key: "white-fish", words: ["鯇魚", "草魚", "grass carp", "carp"], approximate: true },
  { key: "shrimp", words: ["蝦", "蝦仁", "大蝦", "中蝦", "大頭蝦", "蝦尾", "shrimp", "prawn", "prawns"] },
  { key: "white-fish", words: ["魚", "魚肉", "魚片", "fish"], approximate: true },
  { key: "scallop", words: ["扇貝", "瑤柱", "dried scallop", "scallop"] },
  { key: "squid", words: ["魷魚", "鮮魷", "squid", "calamari"] },
  { key: "clam", words: ["蜆", "蛤蜊", "clams", "clam"] },
  { key: "mussel", words: ["青口", "mussel", "mussels"] },
  { key: "lobster", words: ["龍蝦", "lobster"] },
  { key: "silken-tofu", words: ["軟豆腐", "嫩豆腐", "silken tofu", "soft tofu"] },
  { key: "tofu", words: ["豆腐", "tofu"], approximate: true },
  { key: "egg", words: ["雞蛋", "蛋黃", "蛋", "egg yolk", "egg", "eggs"] },
  { key: "white-rice", words: ["白米", "米", "意大利米", "西班牙短米", "rice", "arborio rice", "short-grain rice", "white rice"] },
  { key: "pasta", words: ["意大利粉", "意粉", "tagliolini", "spaghetti", "pasta", "麵粉糰"] },
  { key: "rice-noodles", words: ["河粉", "米粉", "米線", "rice noodles", "rice vermicelli"] },
  { key: "glass-noodles", words: ["粉絲", "冬粉", "乾粉絲", "vermicelli", "glass noodles", "cellophane noodles"] },
  { key: "barley", words: ["薏米", "大麥", "barley"] },
  { key: "potato", words: ["薯仔", "薯仔", "馬鈴薯", "中型薯仔", "potato", "potatoes"] },
  { key: "sweet-potato", words: ["番薯", "sweet potato"] },
  { key: "corn-tortilla", words: ["粟米餅", "玉米餅", "corn tortilla", "tortilla"] },
  { key: "oats", words: ["原片燕麥", "燕麥", "oats", "rolled oats"] },
  { key: "flour", words: ["中筋麵粉", "麵粉", "plain flour", "all-purpose flour", "wheat flour"] },
  { key: "cornstarch", words: ["生粉", "粟粉", "玉米澱粉", "cornstarch", "corn starch"] },
  { key: "pearl-sago", words: ["西米", "西米粒", "sago", "tapioca pearls"], approximate: true },
  { key: "french-bread", words: ["冷凍千層酥皮", "千層酥皮", "puff pastry"], approximate: true },
  { key: "onion", words: ["洋蔥", "黃洋蔥", "白洋蔥", "紅洋蔥", "onion", "onions", "red onion", "yellow onion", "white onion"] },
  { key: "shallot", words: ["紅蔥頭", "乾蔥", "shallot", "shallots"] },
  { key: "carrot", words: ["紅蘿蔔", "胡蘿蔔", "carrot", "carrots"] },
  { key: "tomato", words: ["番茄", "蕃茄", "車厘茄", "車厘子番茄", "tomato", "tomatoes", "cherry tomato"] },
  { key: "cabbage", words: ["椰菜", "高麗菜", "包心菜", "cabbage"] },
  { key: "cucumber", words: ["冬瓜", "冬瓜肉", "winter melon"], approximate: true },
  { key: "green-pepper", words: ["青椒", "甜椒", "綠椒", "green pepper", "green bell pepper", "pepper"] , approximate: true},
  { key: "red-pepper", words: ["紅椒", "紅甜椒", "紅燈籠椒", "red pepper", "red bell pepper", "bell pepper"] },
  { key: "chili-red", words: ["紅辣椒", "紅辣椒", "red chilli", "red chili", "red chillies", "red chiles"] },
  { key: "chili-green", words: ["青辣椒", "green chilli", "green chili", "green chillies" ] },
  { key: "chili-powder", words: ["乾辣椒", "乾辣椒碎", "乾辣椒碎（可選）", "辣椒粉", "chilli flakes", "chili flakes", "dried chilli", "dried chillies", "dried chili", "chilli powder", "chili powder"] , approximate: true},
  { key: "shiitake", words: ["冬菇", "香菇", "乾冬菇", "shiitake"] },
  { key: "enoki", words: ["金菇", "金針菇", "enoki"] },
  { key: "brown-mushrooms", words: ["啡蘑菇", "蘑菇", "mushroom", "mushrooms", "brown mushrooms", "cremini mushrooms"] , approximate: true},
  { key: "napa-cabbage", words: ["紹菜", "大白菜", "娃娃菜", "napa cabbage", "chinese cabbage"] },
  { key: "bok-choy", words: ["菜心", "白菜仔", "小白菜", "青江菜", "bok choy", "pak choi", "choy sum"] },
  { key: "spinach", words: ["菠菜", "spinach"] },
  { key: "lettuce", words: ["生菜", "羅馬生菜", "lettuce", "romaine"] },
  { key: "watercress", words: ["西洋菜", "watercress"] },
  { key: "cucumber", words: ["青瓜", "小黃瓜", "cucumber"] },
  { key: "eggplant", words: ["茄子", "eggplant", "aubergine"] },
  { key: "green-beans", words: ["四季豆", "青豆角", "豆角", "green beans", "string beans"] },
  { key: "broccoli", words: ["西蘭花", "花椰菜", "broccoli"] },
  { key: "sweetcorn", words: ["粟米", "玉米", "甜粟米", "sweetcorn", "sweet corn", "corn kernels"] },
  { key: "lotus-root", words: ["蓮藕", "lotus root"] },
  { key: "ginger", words: ["薑", "薑片", "薑蓉", "新鮮老薑", "ginger", "fresh ginger"] },
  { key: "garlic", words: ["蒜頭", "蒜蓉", "蒜", "蒜瓣", "garlic", "minced garlic"] },
  { key: "chives", words: ["韭菜", "韭黃", "chinese chives", "chives"] },
  { key: "scallion", words: ["蔥", "青蔥", "葱", "蔥花", "spring onion", "scallion", "green onion"] },
  { key: "bean-sprouts", words: ["豆芽", "芽菜", "bean sprouts", "bean sprout"], approximate: true },
  { key: "radish", words: ["白蘿蔔", "蘿蔔", "daikon", "radish"] },
  { key: "lemon", words: ["檸檬", "檸檬汁", "檸檬皮", "lemon", "lemon juice", "lemon zest"] },
  { key: "orange", words: ["橙", "橙皮", "orange", "oranges"] },
  { key: "apple", words: ["蘋果", "apple", "apples"] },
  { key: "pineapple", words: ["菠蘿", "鳳梨", "pineapple"] },
  { key: "mango", words: ["芒果", "mango", "mangoes"] , approximate: true},
  { key: "pomelo", words: ["柚子", "柚子肉", "pomelo", "grapefruit"] , approximate: true},
  { key: "dates", words: ["蜜棗", "紅棗", "棗", "dried dates", "dates"] },
  { key: "coriander", words: ["芫荽", "香菜", "coriander", "cilantro", "parsley"] , approximate: true},
  { key: "basil", words: ["九層塔", "新鮮羅勒", "羅勒", "thai basil", "basil"] },
  { key: "dried-seaweed", words: ["紫菜", "海苔", "紫菜乾", "dried seaweed", "seaweed", "nori"] , approximate: true},
  { key: "black-beans", words: ["豆豉", "發酵黑豆", "fermented black beans"], approximate: true },
  { key: "taro", words: ["芋頭", "芋頭肉", "taro"] },
  { key: "black-sesame", words: ["黑芝麻", "芝麻", "black sesame", "sesame seeds"], approximate: true },
  { key: "olives", words: ["卡拉馬塔橄欖", "橄欖", "kalamata olives", "olives"] , approximate: true},
  { key: "peanuts", words: ["花生", "peanut", "peanuts"] },
  { key: "red-beans", words: ["紅豆", "赤小豆", "adzuki", "red beans"] },
  { key: "asian-pear", words: ["韓國梨", "亞洲梨", "梨", "korean pear", "asian pear"], approximate: true },
  { key: "lime", words: ["青檸", "青檸汁", "lime", "limes" ] },
  { key: "mint", words: ["薄荷葉", "薄荷", "mint leaves", "mint"] },
  { key: "soy-sauce", words: ["生抽", "老抽", "蒸魚豉油", "豉油", "醬油", "soy sauce", "light soy", "dark soy", "shoyu"] },
  { key: "oyster-sauce", words: ["蠔油", "oyster sauce"] },
  { key: "fish-sauce", words: ["魚露", "fish sauce"] },
  { key: "barbecue-sauce", words: ["沙嗲醬", "satay sauce", "barbecue sauce", "bbq sauce"] , approximate: true},
  { key: "soy-sauce", words: ["豆瓣醬", "辣豆瓣醬", "chilli bean paste", "chili bean paste", "doubanjiang"], approximate: true },
  { key: "tomato-sauce", words: ["茄汁", "番茄醬", "茄膏", "罐裝碎番茄", "番茄碎", "碎番茄", "tomato ketchup", "ketchup", "crushed tomatoes", "tomato paste", "tomato sauce"] , approximate: true},
  { key: "vinegar", words: ["醋", "白醋", "蘋果醋", "紅酒醋", "鎮江香醋", "vinegar", "apple cider vinegar", "red wine vinegar"] , approximate: true},
  { key: "balsamic-vinegar", words: ["balsamic vinegar"] },
  { key: "cooking-wine", words: ["紹興酒", "米酒", "酒", "烹調酒", "shaoxing wine", "rice wine", "cooking wine", "cognac", "brandy"], approximate: true },
  { key: "honey", words: ["蜂蜜", "honey"] },
  { key: "sugar", words: ["糖", "砂糖", "片糖", "黃糖", "冰糖", "棕櫚糖", "紅糖", "rock sugar", "brown sugar", "palm sugar", "sugar"] , approximate: true},
  { key: "salt", words: ["鹽", "幼鹽", "海鹽", "鹽及黑椒", "海鹽及黑胡椒", "salt and black pepper", "sea salt and black pepper", "sea salt and white pepper", "sea salt", "salt"] },
  { key: "sesame-oil", words: ["麻油", "芝麻油", "sesame oil"] },
  { key: "olive-oil", words: ["橄欖油", "初榨橄欖油", "特級初榨橄欖油", "olive oil"] },
  { key: "vegetable-oil", words: ["油", "食油", "食用油", "植物油", "中性食油", "煮食油", "cooking oil", "vegetable oil", "neutral oil", "oil"] , approximate: true},
  { key: "butter", words: ["牛油", "無鹽牛油", "butter"] },
  { key: "milk", words: ["全脂牛奶", "牛奶", "milk", "whole milk"] },
  { key: "cream", words: ["淡忌廉", "忌廉", "淡奶油", "heavy cream", "cooking cream", "cream"] },
  { key: "greek-yogurt", words: ["原味希臘乳酪", "greek yogurt", "greek yoghurt"] },
  { key: "yogurt", words: ["原味乳酪", "乳酪", "優格", "yogurt", "yoghurt"] },
  { key: "coconut-milk", words: ["椰漿", "椰奶", "椰奶", "coconut milk", "coconut cream"] },
  { key: "parmesan", words: ["巴馬臣芝士", "帕馬森芝士", "parmesan"] },
  { key: "cheddar", words: ["車打芝士", "格呂耶爾芝士", "瑞士芝士", "gruyere", "swiss cheese", "cheddar"] , approximate: true},
  { key: "feta", words: ["菲達芝士", "feta"] },
  { key: "soy-milk", words: ["無糖豆漿", "豆漿", "soy milk", "soymilk"] , approximate: true},
  { key: "mustard", words: ["第戎芥末", "芥末", "dijon mustard", "mustard"] , approximate: true},
  { key: "black-pepper", words: ["黑椒", "黑胡椒", "黑椒碎", "黑胡椒碎", "白胡椒粉", "白胡椒", "black pepper", "white pepper", "peppercorn"] , approximate: true},
  { key: "curry-powder", words: ["咖喱粉", "印度綜合香料", "五香粉", "煙燻紅椒粉", "乾意大利香草", "乾燥意大利香草", "牛至", "乾牛至", "garam masala", "curry powder", "five spice", "paprika", "italian herbs", "dried herbs", "oregano", "dried oregano"] , approximate: true},
  { key: "curry-powder", words: ["八角", "星茴香", "star anise", "丁香", "clove spice"], approximate: true },
  { key: "saffron", words: ["藏紅花", "番紅花", "saffron"] },
  { key: "dried-thyme", words: ["乾百里香", "百里香", "thyme", "dried thyme"] },
  { key: "fresh-thyme", words: ["新鮮百里香", "fresh thyme"] },
  { key: "dried-rosemary", words: ["乾迷迭香", "乾燥迷迭香", "dried rosemary"] },
  { key: "fresh-rosemary", words: ["新鮮迷迭香", "迷迭香", "rosemary", "fresh rosemary"] },
  { key: "ginger-powder", words: ["薑粉", "ground ginger"] },
  { key: "cumin", words: ["孜然粉", "ground cumin", "cumin"] },
  { key: "cinnamon", words: ["肉桂粉", "肉桂枝", "cinnamon"] },
  { key: "stock", words: ["雞湯", "牛肉湯", "牛骨湯", "魚湯", "高湯", "雞高湯", "beef stock", "chicken stock", "fish stock", "broth"] , approximate: true},
  { key: "french-bread", words: ["法包", "麵包糠", "麵包粒", "麵包丁", "法國麵包", "breadcrumbs", "croutons", "baguette", "french bread"], approximate: true },
  { key: "white-wine", words: ["白酒", "乾白酒", "white wine", "dry white wine"], approximate: true },
  { key: "ginger-powder", words: ["雲呢拿香油", "香草精", "vanilla extract"], approximate: true },
  { key: "orange", words: ["陳皮", "乾橘皮", "dried tangerine peel"], approximate: true },
  { key: "brown-mushrooms", words: ["新鮮黑松露", "黑松露", "truffle", "truffles"], approximate: true },
  { key: "cola", words: ["可樂", "cola"] },
  { key: "water", words: ["清水", "暖水", "溫水", "水", "water"] },
  { key: "green-peas", words: ["青豆", "青豆仁", "青豌豆", "green peas", "frozen peas", "peas, green"], approximate: true },
  { key: "bitter-melon", words: ["苦瓜", "bitter melon", "bitter gourd"] },
  { key: "zucchini", words: ["翠玉瓜", "西葫蘆", "courgette", "zucchini"] },
  { key: "chickpeas", words: ["熟鷹嘴豆", "鷹嘴豆", "cooked chickpeas", "chickpeas", "chickpea", "garbanzo beans"], approximate: true },
  { key: "mozzarella", words: ["馬蘇里拉芝士", "mozzarella", "mozzarella cheese"] },
  { key: "mozzarella", words: ["水牛芝士", "buffalo mozzarella"], approximate: true },
  { key: "red-wine", words: ["乾紅酒", "dry red wine", "red wine"], approximate: true },
  { key: "cherries", words: ["去核櫻桃", "櫻桃", "pitted cherries", "cherries"], approximate: true },
  { key: "pumpkin", words: ["南瓜", "pumpkin"], approximate: true },
  { key: "miso", words: ["味噌", "白味噌", "miso paste", "miso"], approximate: true },
  { key: "red-lentils", words: ["紅扁豆", "紅扁豆（去殼開邊）", "red split lentils", "red lentils" ] },
  { key: "gelatin", words: ["魚膠粉", "gelatin powder", "gelatin"] },
  { key: "raisins", words: ["提子乾", "葡萄乾", "raisins", "raisin"], approximate: true },
  { key: "active-dry-yeast", words: ["即溶酵母", "instant yeast", "active dry yeast", "dry yeast"], approximate: true },
  { key: "kimchi", words: ["韓式泡菜", "泡菜", "kimchi"], approximate: true },
  { key: "worcestershire", words: ["喼汁", "worcestershire sauce", "worcestershire"] },
  { key: "sake", words: ["清酒", "sake"] },
  { key: "soy-sauce", words: ["柱侯醬", "chu hou sauce", "chu hou paste"], approximate: true },
  { key: "black-beans", words: ["罐裝黑豆", "熟黑豆", "canned black beans", "black beans"], approximate: true },
  { key: "coriander", words: ["新鮮蒔蘿", "蒔蘿", "fresh dill", "dill"], approximate: true },
  { key: "stock", words: ["蔬菜清湯", "vegetable stock"], approximate: true },
  { key: "dried-seaweed", words: ["乾裙帶菜", "裙帶菜", "dried wakame", "wakame"], approximate: true },
  { key: "pasta", words: ["意式寬麵", "乾意式寬麵", "dried tagliatelle", "tagliatelle"] },
];

const normalize = (value: string) =>
  value
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\s\p{P}\p{S}]+/gu, "");

const normalizedAliases = aliases.flatMap((entry) =>
  entry.words.map((word) => ({ ...entry, word: normalize(word) }))
);

function resolveProfile(ingredient: Ingredient) {
  const zh = normalize(ingredient.name.zh);
  const en = normalize(ingredient.name.en);
  const names = [zh, en].filter(Boolean);
  const candidates = normalizedAliases
    .filter(({ word }) => names.some((name) => name === word))
    .sort((a, b) => b.word.length - a.word.length);
  if (candidates.length) {
    const candidate = candidates[0];
    return { profile: profiles[candidate.key], approximate: Boolean(candidate.approximate) };
  }
  const partial = normalizedAliases
    .filter(({ word }) => word.length >= 2 && names.some((name) => name.includes(word)))
    .sort((a, b) => b.word.length - a.word.length);
  if (partial.length) {
    const candidate = partial[0];
    return { profile: profiles[candidate.key], approximate: true };
  }
  return undefined;
}

function edibleGrams(ingredient: Ingredient, profile: Profile): number {
  const qty = Number.isFinite(ingredient.qty) ? Math.max(0, ingredient.qty) : 0;
  const unitZh = ingredient.unit.zh.trim().toLocaleLowerCase();
  const unitEn = ingredient.unit.en.trim().toLocaleLowerCase();
  const key = profile.key;
  if (["克", "g", "gram", "grams"].includes(unitZh) || ["g", "gram", "grams"].includes(unitEn)) return qty;
  if (["毫升", "ml", "milliliter", "milliliters"].includes(unitZh) || ["ml", "milliliter", "milliliters"].includes(unitEn)) {
    const density = key.includes("oil") ? 0.91 : key === "honey" ? 1.42 : ["soy-sauce", "oyster-sauce", "fish-sauce"].includes(key) ? 1.05 : 1;
    return qty * density;
  }
  if (["湯匙", "tbsp", "tablespoon", "tablespoons"].includes(unitZh) || ["tbsp", "tablespoon", "tablespoons"].includes(unitEn)) {
    const density = key.includes("oil") ? 0.91 : key === "honey" ? 1.42 : key === "salt" ? 1.2 : ["sugar", "cornstarch"].includes(key) ? 0.8 : 1;
    return qty * 15 * density;
  }
  if (["茶匙", "tsp", "teaspoon", "teaspoons"].includes(unitZh) || ["tsp", "teaspoon", "teaspoons"].includes(unitEn)) {
    const density = key.includes("oil") ? 0.91 : key === "honey" ? 1.42 : key === "salt" ? 1.2 : ["sugar", "cornstarch"].includes(key) ? 0.8 : 1;
    return qty * 5 * density;
  }
  if (["少許", "pinch", "a pinch"].includes(unitZh) || ["pinch", "a pinch"].includes(unitEn)) return qty * 0.35;

  const perUnit: Record<string, number> = {
    egg: 50, garlic: 3, ginger: 5, scallion: 15, onion: 150, shallot: 25,
    carrot: 60, tomato: 120, "green-pepper": 120, "red-pepper": 120,
    potato: 150, "sweet-potato": 150, lemon: 60, orange: 130, apple: 180,
    pineapple: 80, mango: 200, pomelo: 120, dates: 8, shrimp: 15, scallop: 25,
    squid: 80, clam: 10, mussel: 15, lobster: 150, "chicken-wing": 45,
    "chicken-thigh": 100, "chicken-breast": 150, "pork-ribs": 45,
    "pork-chop": 180, "beef-tenderloin": 150, "beef-brisket": 100,
    "beef-short-ribs": 70, "lamb-shoulder": 120, "duck-breast": 150,
    salmon: 150, cod: 150, "sea-bass": 200, "white-fish": 150,
    "silken-tofu": 300, tofu: 300, "shiitake": 15, enoki: 100,
    "bok-choy": 80, broccoli: 250, sweetcorn: 100, cucumber: 250,
    eggplant: 250, "green-beans": 5, lettuce: 300, "watercress": 100,
    "napa-cabbage": 500, cabbage: 100, taro: 100, "black-sesame": 3,
    "chili-red": 5, "chili-green": 5, "chili-powder": 2, "dried-thyme": 1,
    "fresh-thyme": 2, "dried-rosemary": 1, "fresh-rosemary": 2,
    "white-rice": 50, pasta: 100, "rice-noodles": 50, "glass-noodles": 50,
    barley: 50, "pearl-sago": 50, "corn-tortilla": 25,
  };
  if (unitEn === "whole" || unitZh === "whole" || unitEn === "fish") return qty * (perUnit[key] ?? 250);
  if (["瓣", "clove", "cloves"].includes(unitZh) || ["clove", "cloves"].includes(unitEn)) return qty * (key === "garlic" ? 3 : 4);
  if (["片", "slice", "slices"].includes(unitZh) || ["slice", "slices"].includes(unitEn)) return qty * (key === "ginger" ? 2 : key === "garlic" ? 3 : key.includes("cheese") ? 20 : 20);
  if (["條", "stalk", "stalks", "cob"].includes(unitZh) || ["stalk", "stalks", "cob"].includes(unitEn)) return qty * (key === "scallion" ? 15 : key === "sweetcorn" ? 100 : perUnit[key] ?? 40);
  if (["束", "bunch"].includes(unitZh) || unitEn === "bunch") return qty * (key === "scallion" ? 100 : 100);
  if (["盒", "pack", "block", "塊", "粒", "grain", "個", "pcs", "隻"].includes(unitZh) || ["pack", "block", "pcs", "piece", "pieces"].includes(unitEn)) {
    if (key.includes("tofu")) return qty * 300;
    if (key === "egg") return qty * 50;
    if (key === "garlic") return qty * 3;
    return qty * (perUnit[key] ?? (unitZh === "粒" ? 0.5 : 50));
  }
  return qty * (perUnit[key] ?? 50);
}

const ROUNDING: Record<keyof Nutrients, number> = {
  energyKcal: 5,
  proteinG: 0.1,
  carbohydrateG: 0.1,
  fatG: 0.1,
  fiberG: 0.1,
  sodiumMg: 10,
};

function roundTo(value: number, step: number): number {
  return Math.max(0, Math.round(value / step) * step);
}

/** Estimate nutrients per original base serving; changing the dialog servings does not alter this result. */
export function estimateNutrition(recipe: Pick<Recipe, "ingredients" | "seasonings" | "baseServings">): NutritionEstimate {
  const items = [...recipe.ingredients, ...recipe.seasonings];
  const totals: Nutrients = {
    energyKcal: 0,
    proteinG: 0,
    carbohydrateG: 0,
    fatG: 0,
    fiberG: 0,
    sodiumMg: 0,
  };
  const unknown = new Set<string>();
  const approximated = new Set<string>();
  let matchedItems = 0;
  for (const ingredient of items) {
    const resolved = resolveProfile(ingredient);
    if (!resolved?.profile) {
      unknown.add(`${ingredient.name.zh} / ${ingredient.name.en}`);
      continue;
    }
    matchedItems += 1;
    if (resolved.approximate) approximated.add(`${ingredient.name.zh} / ${ingredient.name.en}`);
    const weight = edibleGrams(ingredient, resolved.profile);
    for (const nutrient of Object.keys(totals) as (keyof Nutrients)[]) {
      const value = resolved.profile[nutrient] * weight / 100;
      totals[nutrient] += Number.isFinite(value) && value >= 0 ? value : 0;
    }
  }
  const divisor = Number.isFinite(recipe.baseServings) && recipe.baseServings > 0 ? recipe.baseServings : 1;
  const perServing = Object.fromEntries(
    (Object.keys(totals) as (keyof Nutrients)[]).map((key) => [key, roundTo(totals[key] / divisor, ROUNDING[key])])
  ) as unknown as Nutrients;
  return {
    perServing,
    coverage: {
      matchedItems,
      totalItems: items.length,
      percentage: items.length ? Math.round(matchedItems * 100 / items.length) : 100,
      unknownIngredients: [...unknown],
      approximatedIngredients: [...approximated],
    },
  };
}

/** Number of curated, compact profile entries backed by USDA SR Legacy records. */
export const NUTRITION_PROFILE_COUNT = rawProfiles.length;
