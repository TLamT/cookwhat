import type { Recipe } from "./recipes";

export const ADDITIONAL_RECIPES: Recipe[] = [
  {
    "id": "new-taro-pork-ribs",
    "name": {
      "zh": "芋頭炆排骨",
      "en": "Pork Ribs Braised with Taro"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "排骨先煎香，再以醬汁慢炆至入味，加入芋頭炆至粉糯而不散；芋香吸收肉汁，適合配白飯享用。",
      "en": "Pork ribs are browned and gently braised until savoury, then cooked with taro until creamy but still holding its shape. The taro absorbs the rich juices, making this a comforting dish with rice."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 60,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "豬排骨",
          "en": "Pork ribs"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "芋頭",
          "en": "Taro"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞湯",
          "en": "Chicken stock"
        },
        "qty": 300,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "排骨洗淨並抹乾；芋頭去皮切約 3 厘米方塊，蒜頭拍裂，薑切片。",
        "鍋中下食油，以中火把排骨煎至表面金黃，加入蒜頭和薑片炒香。",
        "加入生抽、蠔油、砂糖及白胡椒粉拌勻，倒入雞湯；煮滾後轉細火，加蓋炆約 30 分鐘。",
        "加入芋頭輕輕拌勻，加蓋續炆 15–18 分鐘，至排骨熟透、芋頭粉糯而仍成形；如汁太多，可開蓋略收汁後上碟。"
      ],
      "en": [
        "Rinse and pat the pork ribs dry. Peel the taro and cut it into roughly 3 cm cubes; lightly crush the garlic and slice the ginger.",
        "Heat the cooking oil in a pot over medium heat. Brown the ribs, then add the garlic and ginger and fry until fragrant.",
        "Stir in the light soy sauce, oyster sauce, sugar and ground white pepper. Pour in the chicken stock; bring to a boil, then cover and simmer over low heat for about 30 minutes.",
        "Gently stir in the taro, cover and simmer for 15–18 minutes, until the pork is thoroughly cooked and the taro is tender but still holds its shape. If the sauce is too loose, uncover and reduce it briefly before serving."
      ]
    },
    "tip": {
      "zh": "芋頭切成大小相若的方塊，較易同步熟透；加入芋頭後輕手拌動，避免炆至散碎。",
      "en": "Cut the taro into evenly sized cubes so it cooks uniformly. Stir gently after adding it to keep the pieces intact."
    }
  },
  {
    "id": "new-soy-braised-pork-belly",
    "name": {
      "zh": "豉油炆五花腩",
      "en": "Soy-Braised Pork Belly"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "五花腩先煎香，再以豉油和薑蒜慢炆至軟腍入味，醬汁濃香而不過鹹，是簡單下飯的家常菜。",
      "en": "Pork belly is browned, then gently braised with soy, ginger and garlic until tender and deeply savoury. The rich, glossy sauce makes this a comforting dish to serve with rice."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 75,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "五花腩",
          "en": "pork belly"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽雞湯",
          "en": "unsalted chicken stock"
        },
        "qty": 250,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 25,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "老抽",
          "en": "dark soy sauce"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紹興酒",
          "en": "Shaoxing wine"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "vegetable oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "五花腩切成約 3 厘米方塊；薑切片，蒜頭略拍裂。",
        "煲滾水（不計入食材）後放入五花腩汆燙 2 分鐘，撈起沖淨並抹乾。",
        "厚底煲以中火加 5 毫升食油，放入五花腩煎至各面微金黃，逼出部分油脂；加入薑片和蒜頭炒香。",
        "加入紹興酒、生抽、老抽、砂糖和無鹽雞湯，拌勻煮滾；轉細火，加蓋炆約 50 分鐘，中途翻動一兩次。",
        "揭蓋以細火再煮約 8 分鐘，至肉腍、醬汁濃稠並均勻掛在肉上；即時上碟，連醬汁享用。"
      ],
      "en": [
        "Cut the pork belly into roughly 3 cm cubes. Slice the ginger and lightly crush the garlic cloves.",
        "Bring a pot of water to a boil (not included in the ingredients). Blanch the pork belly for 2 minutes, then drain, rinse and pat dry.",
        "Heat the 5 ml vegetable oil in a heavy-based pot over medium heat. Brown the pork on all sides, rendering some of the fat, then add the ginger and garlic and cook until fragrant.",
        "Add the Shaoxing wine, light and dark soy sauces, sugar and unsalted chicken stock. Stir and bring to a boil, then cover and simmer over low heat for about 50 minutes, turning the pork once or twice.",
        "Uncover and simmer gently for about 8 minutes, until the pork is tender and the sauce has thickened enough to coat it. Serve hot with the sauce."
      ]
    },
    "tip": {
      "zh": "煎肉時毋須煎到全熟；先把表面煎香有助醬汁更有肉香。炆煮期間保持微滾，若煲底醬汁收得太快，可提早轉小火。",
      "en": "The pork does not need to cook through while browning; searing the surface first builds a deeper savoury flavour. Keep the braise at a gentle simmer, lowering the heat if the sauce reduces too quickly."
    }
  },
  {
    "id": "new-salted-egg-pork-patty",
    "name": {
      "zh": "鹹蛋蒸肉餅",
      "en": "Steamed Pork Patty with Salted Egg"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "家常蒸肉餅拌入鹹蛋白提鮮，面層放上鹹蛋黃同蒸，鹹香惹味而肉質嫩滑，配白飯尤其合適。",
      "en": "A comforting steamed pork patty mixed with salted egg white for savouriness and topped with salted egg yolk. It is tender, richly flavoured and especially good with steamed rice."
    },
    "baseServings": 2,
    "cost": 35,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "免治豬肉",
          "en": "Ground pork"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹹蛋（去殼可食部分）",
          "en": "Salted duck egg, shelled"
        },
        "qty": 55,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "Spring onion"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "Cornstarch"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 3,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "鹹蛋去殼，分開蛋白和蛋黃；把蛋白切碎，蛋黃切成四份。薑切幼粒，葱切葱花。",
        "免治豬肉加入切碎的鹹蛋白、薑、葱、生抽、粟粉、砂糖、麻油和白胡椒粉，順同一方向攪拌至黏身。",
        "把肉餡放入淺碟，攤成約1.5厘米厚的肉餅，將鹹蛋黃均勻放在表面。",
        "蒸鍋水滾後放入肉餅，蓋好以中大火蒸12至15分鐘，直至肉餅中心熟透（中心溫度達71°C）。",
        "小心取出，稍放1分鐘讓肉汁回流；連同碟內肉汁趁熱上桌。"
      ],
      "en": [
        "Shell the salted egg and separate the white from the yolk. Finely chop the white and cut the yolk into four pieces. Finely dice the ginger and slice the spring onion.",
        "Add the chopped salted egg white, ginger, spring onion, light soy sauce, cornstarch, sugar, sesame oil and white pepper to the ground pork. Mix in one direction until sticky.",
        "Transfer the mixture to a shallow dish and shape it into a patty about 1.5 cm thick. Arrange the salted egg yolk pieces evenly on top.",
        "Once the water in the steamer is boiling, add the patty, cover and steam over medium-high heat for 12–15 minutes, until cooked through (the centre reaches 71°C).",
        "Carefully remove the dish and let it rest for 1 minute so the juices settle. Serve hot with the juices in the dish."
      ]
    },
    "tip": {
      "zh": "鹹蛋本身已有鹹味，調味毋須另加鹽；肉餅不要壓得太實，蒸好會更嫩。",
      "en": "Salted egg is already quite salty, so no extra salt is needed. Shape the patty gently rather than packing it tightly for a more tender result."
    }
  },
  {
    "id": "new-hakka-stuffed-tofu",
    "name": {
      "zh": "客家釀豆腐",
      "en": "Hakka Stuffed Tofu"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "嫩滑豆腐釀入豬肉和冬菇餡，先煎至金黃，再以豉油蠔油汁慢煮入味，是家常客家風味主菜。",
      "en": "Tender tofu is filled with a savoury pork and mushroom mixture, pan-fried until golden, then gently simmered in a soy and oyster sauce for a comforting Hakka-style main."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "硬豆腐",
          "en": "firm tofu"
        },
        "qty": 400,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "免治豬肉",
          "en": "ground pork"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鮮冬菇",
          "en": "shiitake mushrooms"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "spring onion"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "低鈉雞湯",
          "en": "low-sodium chicken stock"
        },
        "qty": 100,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 12,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "oyster sauce"
        },
        "qty": 12,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "cornstarch"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "冬菇切幼粒，葱切粒。將免治豬肉、冬菇、葱、5毫升生抽和2克粟粉拌勻，順同一方向攪至略帶黏性。",
        "豆腐瀝乾，切成約4厘米方塊；用小匙在每塊中央挖出淺凹位，留起挖出的豆腐。將肉餡分成小份，釀入凹位並輕輕壓實。",
        "平底鑊以中火燒熱食油，先將釀肉的一面向下煎約3分鐘至金黃，再小心翻面，煎豆腐底部約2分鐘。",
        "加入雞湯、餘下的7毫升生抽及蠔油，連同挖出的豆腐放入鑊中；煮至微滾後轉細火，蓋上鑊蓋煮約8至10分鐘，直至豬肉中心熟透。",
        "用餘下的3克粟粉加少量鑊中熱汁調勻，倒回鑊內輕輕推勻；煮至汁稍為濃稠即可上碟，連汁享用。"
      ],
      "en": [
        "Finely dice the mushrooms and slice the spring onion. Mix the ground pork with the mushrooms, spring onion, 5 ml soy sauce and 2 g cornstarch, stirring in one direction until slightly sticky.",
        "Drain the tofu and cut it into roughly 4 cm cubes. Use a teaspoon to make a shallow hollow in each piece, reserving the scooped-out tofu. Divide the pork mixture into small portions, fill the hollows and press gently to secure.",
        "Heat the cooking oil in a frying pan over medium heat. Place the stuffed side down and fry for about 3 minutes until golden, then carefully turn and fry the tofu side for about 2 minutes.",
        "Add the chicken stock, the remaining 7 ml soy sauce and the oyster sauce, along with the reserved tofu. Bring to a gentle simmer, cover and cook over low heat for 8–10 minutes, until the pork is thoroughly cooked through.",
        "Mix the remaining 3 g cornstarch with a little hot sauce from the pan, then stir it back in gently. Cook until the sauce lightly thickens, then serve with the sauce."
      ]
    },
    "tip": {
      "zh": "豆腐瀝乾後較易釀餡；翻面時用薄鑊鏟托住豆腐，避免餡料脫落。豬肉須煮至中心完全熟透。",
      "en": "Draining the tofu well makes it easier to fill. Support each piece with a thin spatula when turning so the filling stays in place, and make sure the pork is fully cooked through."
    }
  },
  {
    "id": "new-chestnut-chicken",
    "name": {
      "zh": "栗子炆雞",
      "en": "Chicken Braised with Chestnuts"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞腿肉煎香後與栗子及醬汁一同炆煮，雞肉嫩滑入味，栗子粉糯，醬汁香濃而帶自然甜味。",
      "en": "Golden-seared chicken thighs are braised with chestnuts in a savoury sauce. The chicken turns tender and flavourful, while the chestnuts become soft and naturally sweet."
    },
    "baseServings": 2,
    "cost": 58,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去骨雞髀肉",
          "en": "boneless chicken thighs"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "去殼栗子",
          "en": "peeled chestnuts"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "食油",
          "en": "cooking oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "oyster sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紹興酒",
          "en": "Shaoxing wine"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽雞湯",
          "en": "unsalted chicken stock"
        },
        "qty": 150,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞髀肉抹乾後切成一口大小；洋蔥切塊，薑切片，蒜頭略拍。",
        "燒熱鑊下食油，將雞肉分面煎至表面金黃，盛起備用。",
        "用原鑊炒香薑片、蒜頭及洋蔥，加入栗子略炒，再放回雞肉。",
        "加入生抽、蠔油、紹興酒、砂糖及雞湯拌勻，煮滾後加蓋轉細火炆約 22 分鐘，中途翻動一次。",
        "揭蓋檢查雞肉中心已完全熟透（至少 75°C）及栗子軟糯；如醬汁偏稀，開蓋再煮 2–3 分鐘至略為濃稠，即可上碟。"
      ],
      "en": [
        "Pat the chicken thighs dry and cut them into bite-sized pieces. Cut the onion into chunks, slice the ginger, and lightly crush the garlic.",
        "Heat the oil in a pan and sear the chicken on all sides until golden. Transfer to a plate.",
        "In the same pan, sauté the ginger, garlic, and onion until fragrant. Add the chestnuts and toss briefly, then return the chicken to the pan.",
        "Stir in the light soy sauce, oyster sauce, Shaoxing wine, sugar, and chicken stock. Bring to a boil, cover, and simmer over low heat for about 22 minutes, turning once halfway through.",
        "Uncover and check that the chicken is fully cooked through (at least 75°C in the centre) and the chestnuts are tender. If the sauce is thin, simmer uncovered for a further 2–3 minutes until lightly thickened, then serve."
      ]
    },
    "tip": {
      "zh": "用已去殼的栗子可省去預備時間；炆煮時保持微滾，栗子較完整，雞肉亦不易變韌。",
      "en": "Using peeled chestnuts saves prep time. Keep the braise at a gentle simmer so the chestnuts hold their shape and the chicken stays tender."
    }
  },
  {
    "id": "new-ginger-scallion-chicken",
    "name": {
      "zh": "薑蔥雞扒",
      "en": "Ginger and Scallion Chicken"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞扒煎至外香內嫩，再以薑片、蔥白和簡單豉油汁炒香，薑蔥香氣突出，是容易做的家常主菜。",
      "en": "Golden, tender chicken thighs are finished with fragrant ginger, scallion whites and a simple soy-based sauce for an easy home-style main dish."
    },
    "baseServings": 2,
    "cost": 38,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去骨雞髀扒",
          "en": "boneless chicken thighs"
        },
        "qty": 320,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "fresh ginger"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "scallions"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "食油",
          "en": "cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紹興酒",
          "en": "Shaoxing wine"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 3,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞扒抹乾，兩面均勻撒上鹽。薑切片；蔥白和蔥綠分開切段；蒜頭剁碎。",
        "平底鑊以中火燒熱食油10毫升，雞扒皮面向下煎約5分鐘至金黃，翻面再煎約4分鐘；轉中小火加蓋煮至中心熟透（至少74°C），盛起靜置3分鐘。",
        "原鑊加入餘下食油5毫升，放入薑片、蔥白和蒜蓉，以中火炒約1分鐘至香。",
        "加入生抽、紹興酒和砂糖，煮至微滾並拌勻；放入蔥綠及麻油，炒約20秒。",
        "雞扒切件上碟，淋上鑊中的薑蔥汁，趁熱享用。"
      ],
      "en": [
        "Pat the chicken thighs dry and season both sides evenly with the salt. Slice the ginger; cut the scallions into lengths, keeping the white and green parts separate; mince the garlic.",
        "Heat 10 ml of the cooking oil in a frying pan over medium heat. Sear the chicken skin-side down for about 5 minutes until golden, then turn and cook for about 4 minutes. Reduce to medium-low, cover and cook until the centre is fully cooked (at least 74°C); transfer to a plate and rest for 3 minutes.",
        "Add the remaining 5 ml of cooking oil to the same pan. Stir-fry the ginger, scallion whites and garlic over medium heat for about 1 minute until fragrant.",
        "Add the light soy sauce, Shaoxing wine and sugar; bring to a gentle simmer and stir to combine. Add the scallion greens and sesame oil, then stir-fry for about 20 seconds.",
        "Slice the chicken, arrange it on a plate and spoon over the ginger-scallion sauce. Serve hot."
      ]
    },
    "tip": {
      "zh": "雞扒厚薄不一時，以最厚位置的中心溫度達74°C作準；煎好先靜置再切，肉汁會更易保留。",
      "en": "If the thighs vary in thickness, check the thickest part and cook until it reaches 74°C. Resting the chicken before slicing helps keep it juicy."
    }
  },
  {
    "id": "new-beef-brisket-daikon",
    "name": {
      "zh": "柱侯蘿蔔炆牛腩",
      "en": "Beef Brisket and Daikon Stew"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "beef",
    "description": {
      "zh": "牛腩以柱侯醬慢火炆至軟腍入味，再加入蘿蔔吸收濃郁醬汁，是經典港式家常主菜。",
      "en": "Brisket is slowly braised in rich chu hou sauce until tender, with daikon added to soak up the savoury gravy—a classic Hong Kong home-style main dish."
    },
    "baseServings": 2,
    "cost": 78,
    "time": 130,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "牛腩",
          "en": "Beef brisket"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白蘿蔔",
          "en": "Daikon radish"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "牛肉湯",
          "en": "Beef broth"
        },
        "qty": 450,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "柱侯醬",
          "en": "Chu hou sauce"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "老抽",
          "en": "Dark soy sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紹興酒",
          "en": "Shaoxing wine"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "冰糖",
          "en": "Rock sugar"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "牛腩切成約 4 厘米方塊；白蘿蔔去皮切大件，薑切片，蒜頭拍鬆。",
        "牛腩放入冷水煮滾後汆水 3 分鐘，撈起以清水沖淨並瀝乾。",
        "鍋中下植物油，以中火炒香薑片和蒜頭；加入柱侯醬、生抽及老抽炒勻，再放入牛腩炒至均勻裹上醬料。",
        "加入紹興酒、冰糖及牛肉湯煮滾，轉小火加蓋炆約 75 分鐘；期間偶爾翻動，保持微滾。",
        "加入白蘿蔔拌勻，加蓋再炆約 30–40 分鐘，至牛腩軟腍、蘿蔔透明入味；如醬汁過多，開蓋略煮至濃稠即可。"
      ],
      "en": [
        "Cut the brisket into roughly 4 cm cubes. Peel and cut the daikon into large chunks, slice the ginger, and lightly crush the garlic.",
        "Bring the brisket to a boil in a pot of cold water and blanch for 3 minutes. Drain, rinse clean, and set aside.",
        "Heat the vegetable oil in a pot over medium heat. Stir-fry the ginger and garlic until fragrant; add the chu hou, light soy, and dark soy sauces and stir, then add the brisket and coat it evenly.",
        "Add the Shaoxing wine, rock sugar, and beef broth. Bring to a boil, then cover and simmer gently for about 75 minutes, turning occasionally and keeping it at a gentle simmer.",
        "Stir in the daikon, cover, and simmer for another 30–40 minutes, until the brisket is tender and the daikon is translucent and flavourful. If the gravy is too thin, uncover and simmer briefly to reduce."
      ]
    },
    "tip": {
      "zh": "牛腩切大件較不易炆散；柱侯醬及醬油已有鹹味，建議試味後才按需要另加鹽。",
      "en": "Larger brisket pieces are less likely to fall apart during braising. Chu hou and soy sauces are already salty, so taste the gravy before adding any extra salt."
    }
  },
  {
    "id": "new-tomato-beef-stew",
    "name": {
      "zh": "番茄燴牛肉",
      "en": "Tomato-Braised Beef"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "beef",
    "description": {
      "zh": "牛肉先煎香，再與番茄慢火燴煮，配上薯仔和紅蘿蔔；醬汁酸甜濃郁，牛肉軟腍入味。",
      "en": "Beef is seared, then gently braised with tomatoes, potato and carrot until tender. The sauce is rich, savoury and pleasantly tangy-sweet."
    },
    "baseServings": 2,
    "cost": 75,
    "time": 80,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "牛肩肉",
          "en": "Beef chuck"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "Tomatoes"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蘿蔔",
          "en": "Carrot"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薯仔",
          "en": "Potato"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "牛肉湯",
          "en": "Beef stock"
        },
        "qty": 250,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "Soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "茄膏",
          "en": "Tomato paste"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "牛肩肉切成約 2 厘米方粒並抹乾；番茄切件，洋蔥切粒，紅蘿蔔和薯仔去皮切約 2 厘米塊。",
        "厚底鍋以中大火燒熱植物油，分批將牛肉煎至各面微焦上色，盛起備用。",
        "用原鍋炒香洋蔥約 3 分鐘，加入茄膏炒勻；放入番茄炒至稍軟，倒入牛肉湯，加入豉油和砂糖，再放回牛肉。",
        "煮至微滾後蓋上鍋蓋，轉小火燴煮 35 分鐘；加入紅蘿蔔和薯仔，再蓋好煮 25 至 30 分鐘，直至牛肉軟腍、薯仔熟透。",
        "加入 2 克鹽拌勻，試味後即成；醬汁應濃稠並能掛在牛肉和蔬菜上。"
      ],
      "en": [
        "Cut the beef chuck into roughly 2 cm cubes and pat dry. Cut the tomatoes into wedges, dice the onion, and peel and cut the carrot and potato into roughly 2 cm chunks.",
        "Heat the vegetable oil in a heavy-based pot over medium-high heat. Sear the beef in batches until lightly browned on all sides, then set aside.",
        "In the same pot, sauté the onion for about 3 minutes until fragrant. Stir in the tomato paste, then add the tomatoes and cook until beginning to soften. Pour in the beef stock, add the soy sauce and sugar, and return the beef to the pot.",
        "Bring to a gentle simmer, cover and braise over low heat for 35 minutes. Add the carrot and potato, cover again and cook for another 25 to 30 minutes, until the beef is tender and the potato is cooked through.",
        "Stir in the measured 2 g salt and serve. The sauce should be thick enough to coat the beef and vegetables."
      ]
    },
    "tip": {
      "zh": "牛肉分批煎香，避免鍋中擠得太滿而出水；全程保持小火微滾，肉質會更軟腍，番茄醬汁亦更濃。",
      "en": "Sear the beef in batches so the pot does not become crowded and the meat browns instead of steaming. Keep the braise at a gentle simmer for tender beef and a fuller tomato sauce."
    }
  },
  {
    "id": "new-beef-broccoli",
    "name": {
      "zh": "蠔油西蘭花炒牛肉",
      "en": "Beef and Broccoli in Oyster Sauce"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "beef",
    "description": {
      "zh": "牛肉嫩滑、西蘭花爽脆，配上鹹香鮮甜的蠔油芡汁，是簡單惹味的家常快炒。",
      "en": "Tender beef and crisp broccoli are tossed in a savoury, gently sweet oyster sauce for a quick, comforting home-style stir-fry."
    },
    "baseServings": 2,
    "cost": 58,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "牛肉（切薄片）",
          "en": "Beef, thinly sliced"
        },
        "qty": 240,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "西蘭花（切小朵）",
          "en": "Broccoli florets"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭（切片）",
          "en": "Garlic, sliced"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 25,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "無鹽雞湯",
          "en": "Unsalted chicken stock"
        },
        "qty": 50,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "Cornstarch"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食用油",
          "en": "Cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "將蠔油、生抽、無鹽雞湯、粟粉和砂糖拌勻，調成芡汁備用。",
        "西蘭花切成大小均勻的小朵；牛肉切薄片，蒜頭切片。",
        "炒鑊以中大火燒熱，加入一半食用油，將牛肉炒至完全轉色並熟透，盛起備用。",
        "原鑊加入餘下食用油，爆香蒜片，加入西蘭花炒約 2 分鐘至鮮綠。",
        "倒入芡汁，炒勻後加蓋煮 2–3 分鐘至西蘭花爽脆而熟；放回牛肉，再炒至醬汁濃稠並均勻裹住食材，即可上碟。"
      ],
      "en": [
        "Stir together the oyster sauce, light soy sauce, unsalted chicken stock, cornstarch and sugar to make the sauce; set aside.",
        "Cut the broccoli into evenly sized florets. Thinly slice the beef and slice the garlic.",
        "Heat a wok over medium-high heat and add half the cooking oil. Stir-fry the beef until fully browned and cooked through, then transfer to a plate.",
        "Add the remaining cooking oil to the wok. Fragrance the garlic, add the broccoli and stir-fry for about 2 minutes until bright green.",
        "Pour in the sauce and toss to coat. Cover and cook for 2–3 minutes, until the broccoli is crisp-tender. Return the beef and stir-fry until the sauce thickens and coats everything evenly, then serve."
      ]
    },
    "tip": {
      "zh": "牛肉切薄片並逆紋下刀，口感會較嫩；芡汁倒入前先再拌勻，避免粟粉沉底。",
      "en": "Slice the beef thinly against the grain for a more tender bite. Stir the sauce again just before adding it so the cornstarch has not settled."
    }
  },
  {
    "id": "new-black-pepper-pork-tenderloin",
    "name": {
      "zh": "黑椒豬柳",
      "en": "Black Pepper Pork Tenderloin"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "豬柳切條快炒，配洋蔥和青椒，黑椒香氣突出，肉質嫩滑，是簡單惹味的家常主菜。",
      "en": "Quick-fried pork tenderloin strips with onion and green pepper, coated in a savoury sauce with a bold black-pepper aroma."
    },
    "baseServings": 2,
    "cost": 35,
    "time": 20,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "豬柳",
          "en": "Pork tenderloin"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青椒",
          "en": "Green bell pepper"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "黑胡椒碎",
          "en": "Cracked black pepper"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "Cornstarch"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "糖",
          "en": "Sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食用油",
          "en": "Cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "豬柳逆紋切成約 1 厘米粗條；洋蔥切絲，青椒去籽後切條。",
        "豬柳加入生抽、粟粉及黑胡椒碎 1 克拌勻，醃 10 分鐘；另將蠔油、糖及餘下黑胡椒碎拌勻。",
        "燒熱鑊，下食用油 5 毫升，炒香洋蔥和青椒約 2 分鐘，盛起。",
        "原鑊加入餘下食用油，放入豬柳以中大火炒約 3–4 分鐘至熟透，期間翻炒令各面均勻受熱。",
        "倒回洋蔥和青椒，加入蠔油黑椒調味料，快手炒勻約 1 分鐘至醬汁包裹食材，即可上碟。"
      ],
      "en": [
        "Cut the pork across the grain into strips about 1 cm thick. Slice the onion and deseed and slice the green pepper.",
        "Mix the pork with the light soy sauce, cornstarch and 1 g of the cracked black pepper; leave to marinate for 10 minutes. Separately mix the oyster sauce, sugar and remaining black pepper.",
        "Heat 5 ml of the cooking oil in a wok. Stir-fry the onion and green pepper for about 2 minutes until fragrant, then transfer to a plate.",
        "Add the remaining cooking oil to the wok. Stir-fry the pork over medium-high heat for 3–4 minutes, turning the strips so they cook evenly and are thoroughly cooked through.",
        "Return the onion and green pepper to the wok. Add the oyster and black-pepper mixture and toss for about 1 minute, until the sauce coats everything, then serve."
      ]
    },
    "tip": {
      "zh": "豬柳切得粗幼一致，並用中大火快炒，較容易保持嫩滑；黑胡椒分兩次加入，香氣會更突出。",
      "en": "Cut the pork into evenly sized strips and cook quickly over medium-high heat to keep it tender. Adding the black pepper in two stages gives the dish a more pronounced aroma."
    }
  },
  {
    "id": "new-steamed-cod-ginger-scallion",
    "name": {
      "zh": "薑蔥蒸鱈魚",
      "en": "Steamed Cod with Ginger and Scallion"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "以薑片和蔥段蒸出鱈魚的鮮甜，最後淋上熱油與豉油，魚肉嫩滑而帶清香。",
      "en": "Cod is gently steamed with ginger and scallion, then finished with hot oil and soy sauce for tender, sweet fish with a fragrant savoury finish."
    },
    "baseServings": 2,
    "cost": 65,
    "time": 20,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "鱈魚柳",
          "en": "cod fillet"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "scallion"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "soy sauce"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "食用油",
          "en": "cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "鱈魚柳如有冰，先完全解凍並抹乾；薑切薄片，蔥切段，蔥白與蔥綠分開。",
        "把薑片和蔥白鋪在耐熱碟上，放上鱈魚，均勻撒上鹽。",
        "蒸鍋水滾後放入魚碟，蓋好以大火蒸約8至10分鐘；按魚塊厚度調整，至魚肉不透明、可用叉子輕易分開並熟透。",
        "蒸魚期間把生抽和砂糖拌勻；魚蒸好後小心取出，倒走碟中多餘的蒸魚汁，再淋上生抽糖汁，放上蔥綠。",
        "小鍋把食用油加熱至微微冒煙，均勻淋在蔥綠和魚面上，趁熱上桌。"
      ],
      "en": [
        "If frozen, thaw the cod completely and pat it dry. Thinly slice the ginger; cut the scallion into lengths, keeping the white and green parts separate.",
        "Arrange the ginger and scallion whites on a heatproof plate, place the cod on top, and season evenly with the salt.",
        "Once the steamer is boiling, place the plate inside, cover, and steam over high heat for about 8–10 minutes. Adjust for thickness; the fish should be opaque, flake easily with a fork, and be fully cooked.",
        "While the fish steams, stir together the soy sauce and sugar. Carefully remove the cooked fish, pour off excess liquid from the plate, then drizzle over the soy mixture and add the scallion greens.",
        "Heat the cooking oil in a small pan until just smoking, carefully pour it evenly over the scallions and fish, and serve hot."
      ]
    },
    "tip": {
      "zh": "鱈魚容易蒸過火，魚塊較薄時提早檢查；倒走碟中蒸汁可令豉油味更清晰，熱油則能帶出蔥薑香氣。",
      "en": "Cod can overcook quickly, so check thinner pieces early. Pouring off the steaming liquid keeps the soy flavour clean, while the hot oil releases the aroma of the ginger and scallion."
    }
  },
  {
    "id": "new-garlic-shrimp-vermicelli",
    "name": {
      "zh": "蒜蓉粉絲蝦煲",
      "en": "Garlic Shrimp and Vermicelli Pot"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "蒜香濃郁的鮮蝦與爽滑粉絲在煲中燜煮，粉絲吸收蝦汁和醬香，熱辣辣上桌最惹味。",
      "en": "Juicy shrimp and silky vermicelli are gently braised in a pot with plenty of garlic. The noodles soak up the savoury shrimp juices and sauce for a fragrant, comforting dish."
    },
    "baseServings": 2,
    "cost": 85,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "蝦仁（去殼去腸）",
          "en": "Peeled and deveined shrimp"
        },
        "qty": 240,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "綠豆粉絲（乾）",
          "en": "Dried mung bean vermicelli"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭（去皮）",
          "en": "Peeled garlic"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "Spring onion"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞湯",
          "en": "Chicken stock"
        },
        "qty": 120,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 18,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "粉絲用溫水浸約 8 分鐘至軟身，瀝乾；蝦仁抹乾，蒜頭剁蓉，蔥切段。",
        "將生抽、蠔油、砂糖與雞湯拌勻備用。",
        "燒熱煲，以食油中火炒香蒜蓉約 1 分鐘，留意不要炒焦。",
        "加入蝦仁炒至表面轉粉紅，放入粉絲並倒入調好的雞湯醬汁，拌勻後蓋上煲蓋，以中小火燜 4–5 分鐘至蝦熟、粉絲吸收湯汁。",
        "熄火後淋上麻油，撒入蔥段拌勻，趁熱上桌。"
      ],
      "en": [
        "Soak the vermicelli in warm water for about 8 minutes until pliable, then drain well. Pat the shrimp dry, finely chop the garlic, and cut the spring onion into short lengths.",
        "Mix the light soy sauce, oyster sauce, sugar, and chicken stock together and set aside.",
        "Heat a pot over medium heat. Add the cooking oil and fry the garlic for about 1 minute until fragrant, taking care not to let it burn.",
        "Add the shrimp and stir-fry until the surfaces turn pink. Add the vermicelli and pour in the stock mixture; toss to coat, cover, and braise over medium-low heat for 4–5 minutes, until the shrimp are cooked through and the noodles have absorbed the sauce.",
        "Turn off the heat, drizzle with sesame oil, and fold in the spring onion. Serve hot from the pot."
      ]
    },
    "tip": {
      "zh": "粉絲浸軟後要瀝乾，燜煮時較易吸收醬汁而不會變得水汪汪；蝦仁一熟便熄火，保持爽嫩。",
      "en": "Drain the soaked vermicelli well so it absorbs the sauce instead of becoming watery. Take the pot off the heat as soon as the shrimp are cooked to keep them tender."
    }
  },
  {
    "id": "new-salt-pepper-fish",
    "name": {
      "zh": "椒鹽魚柳",
      "en": "Salt and Pepper Fish Fillets"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "魚柳薄薄裹上生粉煎至外脆內嫩，再與蒜香、蔥香和椒鹽拌勻，鹹香惹味，適合作家常主菜。",
      "en": "Lightly coated fish fillets are pan-fried until crisp outside and tender inside, then tossed with garlic, spring onion, salt and pepper for a savoury home-style main dish."
    },
    "baseServings": 2,
    "cost": 45,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "白肉魚柳",
          "en": "white fish fillets"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "生粉",
          "en": "cornstarch"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "spring onion"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅辣椒",
          "en": "red chili pepper"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "菜油",
          "en": "vegetable oil"
        },
        "qty": 35,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "ground white pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "魚柳抹乾水分，切成約 3 厘米闊的塊；蒜頭切碎，蔥切粒，紅辣椒切細圈。",
        "將鹽和白胡椒粉拌勻，取一半均勻撒在魚柳上；再把生粉薄薄沾滿魚塊，抖去多餘粉。",
        "平底鑊加入菜油，以中火燒熱；分批放入魚塊，每面煎約 3 分鐘至金黃熟透，盛起瀝油。",
        "留約 5 毫升鑊中油，加入蒜蓉及紅辣椒，以中小火炒約 30 秒至有香味，不要炒焦。",
        "放回魚柳，加入蔥及餘下的椒鹽，輕輕翻拌約 30 秒，讓魚塊均勻沾上香料後即上碟。"
      ],
      "en": [
        "Pat the fish dry and cut it into pieces about 3 cm wide. Finely chop the garlic, slice the spring onion, and cut the red chili into thin rings.",
        "Mix the salt and white pepper, then sprinkle half evenly over the fish. Lightly coat the pieces with cornstarch and shake off any excess.",
        "Heat the vegetable oil in a frying pan over medium heat. Fry the fish in batches for about 3 minutes per side, until golden and cooked through; transfer to drain.",
        "Leave about 5 ml of oil in the pan. Add the garlic and red chili and stir-fry over medium-low heat for about 30 seconds until fragrant, without letting them burn.",
        "Return the fish to the pan, add the spring onion and the remaining salt-and-pepper mixture, and gently toss for about 30 seconds to coat before serving."
      ]
    },
    "tip": {
      "zh": "魚柳煎前要抹乾，並分批下鑊，避免鑊溫下降令外層不夠酥脆；魚肉中心熟透即可，避免過度煎煮變乾。",
      "en": "Dry the fish well and fry in batches so the pan stays hot and the coating crisps. Cook just until the fish is opaque and cooked through to keep it tender."
    }
  },
  {
    "id": "new-shrimp-scrambled-eggs",
    "name": {
      "zh": "蝦仁炒蛋",
      "en": "Shrimp Scrambled Eggs"
    },
    "category": "egg",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "鮮甜爽彈的蝦仁配上嫩滑炒蛋，調味簡單，家常又下飯。",
      "en": "Sweet, springy shrimp meet soft, silky scrambled eggs in this simply seasoned Cantonese home-style dish."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "蝦仁（去殼）",
          "en": "Peeled shrimp"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "Eggs"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "Spring onion"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Neutral cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "蝦仁解凍後抹乾；葱切粒。雞蛋打入碗中，加入鹽和白胡椒粉，打勻。",
        "將生抽拌入蝦仁，醃約5分鐘。",
        "燒熱易潔鑊，下約8毫升油；放入蝦仁，以中火炒至轉粉紅並剛熟，盛起備用。",
        "抹淨鑊後下餘下約7毫升油，倒入蛋液；待底部略凝固時，用鑊鏟由外向內輕推。",
        "蛋仍略帶濕潤時，將蝦仁和葱粒回鑊，輕輕拌炒至蛋剛熟即上碟，避免炒得過老。"
      ],
      "en": [
        "Thaw the shrimp if needed and pat dry; finely slice the spring onion. Beat the eggs with the salt and white pepper.",
        "Mix the light soy sauce into the shrimp and leave to marinate for about 5 minutes.",
        "Heat a non-stick pan and add about 8 ml of the oil. Stir-fry the shrimp over medium heat until pink and just cooked; transfer to a plate.",
        "Wipe the pan, add the remaining 7 ml oil and pour in the eggs. When the base begins to set, gently push the eggs from the edges towards the centre with a spatula.",
        "While the eggs are still slightly moist, return the shrimp to the pan with the spring onion. Fold gently until the eggs are just cooked, then serve promptly so they stay tender."
      ]
    },
    "tip": {
      "zh": "蝦仁先抹乾並只炒至剛熟，回鑊後用餘溫令蛋液凝固，口感會更嫩滑。",
      "en": "Pat the shrimp dry and cook them only until just done. Let residual heat finish the eggs after the shrimp go back in for a softer texture."
    }
  },
  {
    "id": "new-mushroom-tofu-braise",
    "name": {
      "zh": "冬菇豆腐燴",
      "en": "Braised Tofu with Shiitake Mushrooms"
    },
    "category": "vegetable",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "other",
    "description": {
      "zh": "嫩滑豆腐配鮮冬菇和蔬菜，以醬油燴至入味；醬汁鮮香清爽，適合作為家常主菜。",
      "en": "Tender tofu is braised with shiitake mushrooms and vegetables until savoury and flavourful, making a comforting home-style main dish."
    },
    "baseServings": 2,
    "cost": 45,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "硬豆腐",
          "en": "firm tofu"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮冬菇",
          "en": "fresh shiitake mushrooms"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蘿蔔",
          "en": "carrot"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "小棠菜",
          "en": "bok choy"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽蔬菜高湯",
          "en": "unsalted vegetable stock"
        },
        "qty": 150,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "食油",
          "en": "neutral cooking oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "老抽",
          "en": "dark soy sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 3,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "豆腐瀝乾，切成約 2 厘米厚片；冬菇抹淨去蒂後切厚片，紅蘿蔔切薄片，小棠菜洗淨切段。",
        "平底鑊以中火燒熱食油，放入豆腐煎約 2 分鐘至底面微金黃，輕手翻面再煎 1 分鐘，盛起備用。",
        "原鑊放入冬菇和紅蘿蔔，炒約 2 分鐘至冬菇散出香氣。",
        "加入蔬菜高湯、生抽、老抽和砂糖拌勻，放回豆腐；煮滾後轉細火，加蓋燴 8 分鐘，期間輕輕搖鑊一次，避免弄碎豆腐。",
        "加入小棠菜，加蓋再煮 2 至 3 分鐘至菜梗剛軟、醬汁略為收濃；熄火後淋上麻油，輕輕拌勻即成。"
      ],
      "en": [
        "Drain the tofu and cut it into slices about 2 cm thick. Wipe the shiitake mushrooms clean, remove the stems and slice thickly; thinly slice the carrot, and wash and cut the bok choy into sections.",
        "Heat the cooking oil in a frying pan over medium heat. Pan-fry the tofu for about 2 minutes until lightly golden underneath, gently turn and cook for 1 more minute, then set aside.",
        "Add the shiitake mushrooms and carrot to the pan and stir-fry for about 2 minutes, until the mushrooms become fragrant.",
        "Stir in the vegetable stock, light soy sauce, dark soy sauce and sugar, then return the tofu to the pan. Bring to a boil, reduce to low, cover and braise for 8 minutes, gently shaking the pan once to keep the tofu intact.",
        "Add the bok choy, cover and cook for another 2–3 minutes, until the stems are just tender and the sauce has reduced slightly. Turn off the heat, drizzle in the sesame oil and gently combine before serving."
      ]
    },
    "tip": {
      "zh": "煎豆腐時先讓表面定形再翻面，燴煮時以搖鑊代替大力翻炒，豆腐較完整；如高湯本身含鹽，宜選低鈉款以免過鹹。",
      "en": "Let the tofu set and colour before turning it, and shake the pan rather than stirring vigorously during braising to keep it intact. If your stock contains salt, choose a low-sodium version to avoid an overly salty sauce."
    }
  },
  {
    "id": "new-fish-fragrant-eggplant-pork",
    "name": {
      "zh": "魚香茄子肉碎",
      "en": "Eggplant with Pork in Garlic-Chilli Sauce"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "茄子煮至柔軟入味，配上肉碎、蒜香及微辣豆瓣醬，酸甜鹹香平衡，是下飯的家常菜。",
      "en": "Soft, savoury eggplant is cooked with minced pork, fragrant garlic and mildly spicy bean paste, balanced with a touch of sweetness and vinegar. A comforting dish to serve with rice."
    },
    "baseServings": 2,
    "cost": 32,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "茄子",
          "en": "Eggplant"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "豬肉碎",
          "en": "Ground pork"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "Spring onion"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 25,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "辣豆瓣醬",
          "en": "Chilli bean paste"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "Soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "米醋",
          "en": "Rice vinegar"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "茄子切成約 4 厘米長條；蒜頭及薑切碎，蔥切粒，蔥白與蔥綠分開。",
        "燒熱鑊，以食油 15 毫升分批煎炒茄子約 5 分鐘，至表面微金黃、開始變軟，盛起備用。",
        "原鑊加入餘下 10 毫升食油，放入豬肉碎炒散，炒至轉色並熟透。",
        "加入蒜、薑及蔥白炒香，拌入辣豆瓣醬炒約 30 秒；加入茄子、豉油、米醋及砂糖，翻炒均勻。",
        "加蓋以中小火煮約 5 分鐘至茄子柔軟入味，期間翻炒一次；拌入蔥綠即可上碟。"
      ],
      "en": [
        "Cut the eggplant into batons about 4 cm long. Finely chop the garlic and ginger, and slice the spring onion, keeping the white and green parts separate.",
        "Heat a wok and stir-fry the eggplant in 15 ml of the oil in batches for about 5 minutes, until lightly golden and beginning to soften. Transfer to a plate.",
        "Add the remaining 10 ml of oil to the wok. Add the ground pork, breaking it up as it cooks, until browned and cooked through.",
        "Add the garlic, ginger and spring onion whites and stir-fry until fragrant. Stir in the chilli bean paste for about 30 seconds, then add the eggplant, soy sauce, rice vinegar and sugar; toss to coat.",
        "Cover and cook over medium-low heat for about 5 minutes, until the eggplant is tender and well seasoned, turning it once. Stir in the spring onion greens and serve."
      ]
    },
    "tip": {
      "zh": "茄子先分批煎炒，較容易均勻軟身；豆瓣醬和豉油已有鹹味，試味後通常毋須再加鹽。",
      "en": "Stir-fry the eggplant in batches so it softens evenly. Bean paste and soy sauce are already salty, so taste before adding any extra salt."
    }
  },
  {
    "id": "new-yangzhou-shrimp-fried-rice",
    "name": {
      "zh": "揚州蝦仁炒飯",
      "en": "Yangzhou Fried Rice with Shrimp"
    },
    "category": "egg",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "粒粒分明的冷飯炒至乾爽，配上鮮甜蝦仁、嫩蛋、青豆和甘筍，味道清鮮而有層次。",
      "en": "Fluffy, separate grains of rice are stir-fried until dry, then tossed with sweet shrimp, tender egg, peas and carrot for a clean, savoury finish."
    },
    "baseServings": 2,
    "cost": 38,
    "time": 20,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "冷飯",
          "en": "Cooked white rice"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蝦仁（去殼去腸）",
          "en": "Peeled and deveined shrimp"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "Egg"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青豆",
          "en": "Green peas"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "甘筍",
          "en": "Carrot"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "Spring onion"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "冷飯先用飯匙輕輕撥散；蝦仁抹乾，甘筍切小粒，葱切粒，雞蛋拂勻。",
        "炒鑊燒熱，加入約三分之一植物油，放蝦仁炒至兩面轉粉紅、中心不透明並熟透，盛起。",
        "加入少許餘下植物油，倒入蛋液炒至剛凝固但仍嫩，盛起備用。",
        "加入其餘植物油，先炒甘筍和青豆約兩分鐘至熟，再加入冷飯，以大火炒散至熱透、飯粒乾爽分明。",
        "加入蝦仁、炒蛋和葱，淋上生抽，加入鹽及白胡椒粉，快速炒勻至材料熱透即可上碟。"
      ],
      "en": [
        "Gently loosen the chilled rice with a rice paddle. Pat the shrimp dry, dice the carrot, finely slice the spring onion and beat the eggs.",
        "Heat a wok over high heat and add about one-third of the oil. Stir-fry the shrimp until pink on both sides, opaque in the centre and fully cooked; transfer to a plate.",
        "Add a little of the remaining oil, pour in the eggs and scramble until just set but still tender. Transfer to the plate with the shrimp.",
        "Add the remaining oil and stir-fry the carrot and peas for about 2 minutes until cooked. Add the chilled rice and toss over high heat, breaking up clumps, until piping hot and dry with separate grains.",
        "Return the shrimp and egg to the wok and add the spring onion. Drizzle in the light soy sauce, add the salt and white pepper, and toss quickly until everything is hot; serve at once."
      ]
    },
    "tip": {
      "zh": "用預先煮好並冷藏的飯，炒起來較易保持粒粒分明；如用急凍青豆，先解凍並瀝乾。",
      "en": "Chilled rice cooked ahead is less sticky and fries into distinct grains. If using frozen peas, thaw and drain them first."
    }
  },
  {
    "id": "new-pork-belly-preserved-mustard",
    "name": {
      "zh": "梅菜炆五花腩",
      "en": "Pork Belly with Preserved Mustard Greens"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "五花腩先煎香，再與鹹香梅菜慢火炆至軟腍入味；肉香油潤，配飯尤其合適。",
      "en": "Pork belly is browned first, then gently braised with savoury preserved mustard greens until tender and deeply flavoured. Rich and comforting, it is especially good with rice."
    },
    "baseServings": 2,
    "cost": 58,
    "time": 85,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "五花腩",
          "en": "pork belly"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "梅菜（已浸洗、瀝乾）",
          "en": "preserved mustard greens, rinsed and drained"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽雞湯",
          "en": "unsalted chicken stock"
        },
        "qty": 250,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 12,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "老抽",
          "en": "dark soy sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紹興酒",
          "en": "Shaoxing wine"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "梅菜用清水沖洗並浸泡 10 分鐘，瀝乾後切碎；五花腩切成約 3 厘米方塊，薑切片、蒜頭拍鬆。",
        "燒熱鍋，下植物油，將五花腩煎至各面金黃並逼出部分油脂，盛起備用。",
        "用鍋中餘油爆香薑片和蒜頭，加入梅菜炒約 2 分鐘，炒出香氣。",
        "五花腩回鍋，加入生抽、老抽、紹興酒、砂糖及無鹽雞湯，煮至微滾後加蓋，以小火炆約 55 分鐘；中途翻拌一次。",
        "揭蓋檢查肉身是否軟腍，轉中火煮 3–5 分鐘收濃醬汁，盛起趁熱享用。"
      ],
      "en": [
        "Rinse the preserved mustard greens and soak for 10 minutes, then drain and chop. Cut the pork belly into roughly 3 cm cubes; slice the ginger and lightly crush the garlic.",
        "Heat the vegetable oil in a pot. Brown the pork belly on all sides until some of its fat has rendered, then set it aside.",
        "Use the remaining fat to sauté the ginger and garlic until fragrant. Add the mustard greens and stir-fry for about 2 minutes.",
        "Return the pork to the pot. Add the light and dark soy sauces, Shaoxing wine, sugar and unsalted chicken stock. Bring to a gentle simmer, cover and braise over low heat for about 55 minutes, turning once halfway through.",
        "Uncover and check that the pork is tender. Simmer over medium heat for 3–5 minutes to reduce the sauce, then serve hot."
      ]
    },
    "tip": {
      "zh": "梅菜鹹度各有不同，沖洗後先試味；若仍很鹹，可多浸泡一會並瀝乾，避免額外加鹽。",
      "en": "Preserved mustard greens vary in saltiness. Taste them after rinsing; if they are still very salty, soak them a little longer and drain well. No extra salt should be needed."
    }
  },
  {
    "id": "new-garlic-pork-chop",
    "name": {
      "zh": "蒜香煎豬扒",
      "en": "Garlic Pan-fried Pork Chops"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "豬扒先以豉油和紹酒簡單醃味，再煎至外香內嫩，最後淋上金黃蒜香油，家常惹味又下飯。",
      "en": "Pork chops are lightly marinated with soy sauce and Shaoxing wine, pan-fried until golden and tender, then finished with fragrant golden garlic oil—a comforting, savoury dish for rice."
    },
    "baseServings": 2,
    "cost": 38,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "豬扒（去骨）",
          "en": "Boneless pork chops"
        },
        "qty": 360,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紹興酒",
          "en": "Shaoxing wine"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "豬扒抹乾；如厚薄不均，放在保鮮紙之間輕輕拍至厚度一致。蒜頭去皮剁碎，洋蔥切幼粒。",
        "將豉油、紹酒、鹽、砂糖及白胡椒粉拌勻，與豬扒拌合，醃約15分鐘。",
        "平底鑊以中火燒熱，加入10毫升食油；放入豬扒，每面煎約3至4分鐘，按厚度調整時間，煎至兩面金黃並熟透。",
        "將豬扒移至碟上，靜置至少3分鐘。鑊轉小火，加入餘下5毫升食油及蒜蓉，慢炒約30秒至金黃出香；加入洋蔥粒再炒約1分鐘至軟身，切勿炒燶。",
        "將蒜香洋蔥油連蒜蓉及洋蔥粒淋在豬扒上即成。豬肉中心須達攝氏63度，並靜置至少3分鐘後食用。"
      ],
      "en": [
        "Pat the pork chops dry. If they are uneven in thickness, place them between sheets of cling film and gently flatten to an even thickness. Peel and finely chop the garlic; finely dice the onion.",
        "Mix the soy sauce, Shaoxing wine, salt, sugar and white pepper. Coat the pork chops in the mixture and marinate for about 15 minutes.",
        "Heat a frying pan over medium heat and add 10 ml of the oil. Fry the chops for about 3–4 minutes per side, adjusting for thickness, until golden on both sides and cooked through.",
        "Transfer the chops to a plate and rest for at least 3 minutes. Reduce the pan to low heat, add the remaining 5 ml oil and garlic, and gently fry for about 30 seconds until golden and fragrant. Add the diced onion and cook for about 1 minute until softened; do not let the garlic burn.",
        "Spoon the fragrant garlic-onion oil, garlic and onion over the chops and serve. The centre of the pork should reach 63°C, followed by a rest of at least 3 minutes before eating."
      ]
    },
    "tip": {
      "zh": "煎豬扒時不要頻繁翻動；蒜蓉另以小火煎香，可避免煎肉時蒜頭過焦，保留清晰蒜香。",
      "en": "Avoid turning the chops too often. Frying the garlic separately over low heat keeps it fragrant and prevents it from scorching while the pork cooks."
    }
  },
  {
    "id": "new-chicken-shiitake-claypot",
    "name": {
      "zh": "香菇滑雞煲",
      "en": "Chicken and Shiitake Claypot"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞腿肉醃得入味，與香菇、薑片同煲至嫩滑，醬汁濃香而不膩，是暖胃的家常主菜。",
      "en": "Tender marinated chicken thighs are claypot-cooked with shiitake mushrooms and ginger until fragrant and succulent, making a comforting, savoury home-style main."
    },
    "baseServings": 2,
    "cost": 68,
    "time": 35,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮去骨雞腿肉",
          "en": "Boneless, skinless chicken thighs"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮香菇",
          "en": "Fresh shiitake mushrooms"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "Scallions"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "Cornstarch"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞腿肉切成約 3 厘米大小；香菇去蒂切半，薑切片，葱切段並分開葱白和葱綠。",
        "將雞肉與生抽 10 毫升、蠔油 5 毫升及粟粉拌勻，醃 15 分鐘；餘下生抽和蠔油留作煮汁。",
        "砂鍋以中火預熱，加入食油和薑片炒香，放入雞肉煎至表面轉色，再加入香菇及葱白略炒。",
        "加入餘下的生抽和蠔油拌勻，蓋上煲蓋轉小火煮 10–12 分鐘；中途翻拌一次，確保雞肉熟透並由內至外達 74°C。",
        "熄火後淋上麻油，拌入葱綠，蓋上煲蓋焗 2 分鐘即可上桌。"
      ],
      "en": [
        "Cut the chicken into roughly 3 cm pieces. Remove the shiitake stems and halve the caps; slice the ginger and cut the scallions into lengths, separating the white and green parts.",
        "Mix the chicken with 10 ml light soy sauce, 5 ml oyster sauce and the cornstarch; marinate for 15 minutes. Reserve the remaining soy sauce and oyster sauce for cooking.",
        "Preheat a claypot over medium heat. Add the cooking oil and ginger and fry until fragrant, then add the chicken and sear until the surface changes colour. Stir in the shiitake and scallion whites.",
        "Stir in the remaining light soy sauce and oyster sauce, cover and cook over low heat for 10–12 minutes. Turn the chicken once midway; cook until fully done and at least 74°C at the centre.",
        "Turn off the heat, drizzle in the sesame oil and fold in the scallion greens. Cover and let stand for 2 minutes before serving."
      ]
    },
    "tip": {
      "zh": "雞肉切得大小一致，較容易同時熟透；香菇切半可吸收煲汁，亦保留鮮嫩口感。",
      "en": "Cut the chicken into evenly sized pieces so it cooks through at the same time. Halved shiitake soak up the savoury juices while staying pleasantly tender."
    }
  },
  {
    "id": "new-stuffed-bitter-melon-pork",
    "name": {
      "zh": "苦瓜釀肉煲",
      "en": "Bitter Melon Stuffed with Pork"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "苦瓜切成厚圈釀入香菇豬肉餡，先煎香再以蠔油醬汁炆煮，瓜香微甘、肉餡飽滿，適合配飯享用。",
      "en": "Thick bitter melon rings are filled with shiitake pork, lightly seared and gently braised in an oyster sauce broth. The melon is pleasantly bittersweet and the savoury filling pairs well with rice."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "苦瓜",
          "en": "bitter melon"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "免治豬肉",
          "en": "ground pork"
        },
        "qty": 220,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鮮冬菇",
          "en": "fresh shiitake mushrooms"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞湯",
          "en": "chicken stock"
        },
        "qty": 300,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "oyster sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "cornstarch"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中性食油",
          "en": "neutral cooking oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "苦瓜洗淨，切成約 3 厘米厚圈，刮去籽和白色瓤；鮮冬菇及薑切碎。",
        "將免治豬肉、冬菇、薑、5 毫升生抽及 4 克粟粉拌勻，順同一方向攪至略帶黏性，釀入苦瓜圈並壓實。",
        "把餘下 10 毫升生抽、蠔油、砂糖及 270 毫升雞湯拌勻；另以餘下 30 毫升雞湯調開餘下 4 克粟粉備用。",
        "燒熱煲或厚底鍋，下食油，以中火將釀好的苦瓜圈兩面煎至略金黃，約每面 2 分鐘。",
        "倒入調好的雞湯醬汁，煮滾後轉小火加蓋炆 12–15 分鐘，至苦瓜軟身、豬肉餡完全熟透；加入粟粉水拌勻，再煮至醬汁略濃即可。"
      ],
      "en": [
        "Rinse the bitter melon and cut it into rings about 3 cm thick. Scoop out the seeds and white pith, then finely chop the shiitake mushrooms and ginger.",
        "Mix the ground pork with the mushrooms, ginger, 5 ml light soy sauce and 4 g cornstarch. Stir in one direction until slightly sticky, then fill and gently pack the mixture into the melon rings.",
        "Combine the remaining 10 ml light soy sauce with the oyster sauce, sugar and 270 ml chicken stock. Separately, stir the remaining 4 g cornstarch into the reserved 30 ml stock and set aside.",
        "Heat the oil in a casserole or heavy-based pan over medium heat. Sear the stuffed melon rings until lightly golden, about 2 minutes on each side.",
        "Pour in the seasoned stock and bring to a boil. Cover and simmer over low heat for 12–15 minutes, until the melon is tender and the pork filling is thoroughly cooked. Stir in the cornstarch mixture and cook until the sauce lightly thickens."
      ]
    },
    "tip": {
      "zh": "苦瓜圈切得厚薄一致，釀餡時壓實但不要塞得過滿，較容易保持形狀；炆煮時保持微滾，避免餡料散開。",
      "en": "Cut the melon into evenly thick rings and pack the filling firmly without overstuffing. Keep the braise at a gentle simmer so the filling holds together."
    }
  },
  {
    "id": "new-ginger-pork-chives",
    "name": {
      "zh": "薑絲韭菜炒肉絲",
      "en": "Ginger Pork with Chinese Chives"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "chinese",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "嫩滑肉絲與辛香薑絲快炒，再加入韭菜炒至剛熟，鹹香中帶韭菜清甜，適合配飯享用。",
      "en": "Tender pork strips are quickly stir-fried with fragrant ginger, then tossed with Chinese chives until just cooked for a savoury dish with a fresh, gently sweet finish."
    },
    "baseServings": 2,
    "cost": 38,
    "time": 20,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "豬肉（瘦肉）",
          "en": "Lean pork"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "韭菜",
          "en": "Chinese chives"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "Cornstarch"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "豬肉逆紋切幼條；薑去皮切絲；韭菜洗淨抹乾，切成約4厘米段。",
        "取生抽5毫升與粟粉、白胡椒粉拌勻，加入豬肉抓勻醃5分鐘；另將餘下生抽、蠔油及砂糖拌成調味汁。",
        "燒熱鑊，下食油及薑絲，以中火炒約30秒至聞到薑香。",
        "加入肉絲轉大火炒約2至3分鐘至表面轉色、肉絲大致熟透。",
        "加入韭菜及調味汁，快速翻炒約1分鐘至韭菜剛軟、肉絲全熟，即可上碟。"
      ],
      "en": [
        "Cut the pork across the grain into thin strips. Peel and julienne the ginger; rinse and dry the Chinese chives, then cut them into roughly 4 cm lengths.",
        "Mix 5 ml of the soy sauce with the cornstarch and white pepper, then toss with the pork and marinate for 5 minutes. Separately mix the remaining soy sauce with the oyster sauce and sugar.",
        "Heat a wok over medium heat, add the oil and ginger, and stir-fry for about 30 seconds until fragrant.",
        "Add the pork and stir-fry over high heat for 2–3 minutes, until the outside changes colour and the strips are nearly cooked through.",
        "Add the Chinese chives and sauce; toss quickly for about 1 minute, until the chives have just softened and the pork is fully cooked, then serve."
      ]
    },
    "tip": {
      "zh": "韭菜容易出水，落鑊後用大火快炒並即時上碟，口感會更爽脆；豬肉切得均勻，熟度也較一致。",
      "en": "Chinese chives release moisture easily, so stir-fry them briefly over high heat and serve straight away for the best texture. Cut the pork evenly to help it cook at the same rate."
    }
  },
  {
    "id": "new-chicken-parmesan",
    "name": {
      "zh": "香脆芝士焗雞扒",
      "en": "Chicken Parmesan"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞扒裹上脆香麵包糠煎至金黃，再配番茄醬及融化芝士焗香，是經典的西式家常主菜。",
      "en": "Golden, crisp breaded chicken is topped with tomato sauce and melted cheese for a comforting Western-style main."
    },
    "baseServings": 2,
    "cost": 95,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮雞胸肉",
          "en": "skinless chicken breast"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "all-purpose flour"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "egg"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麵包糠",
          "en": "breadcrumbs"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "罐裝切粒番茄",
          "en": "canned chopped tomatoes"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "馬蘇里拉芝士",
          "en": "mozzarella cheese"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "巴馬臣芝士",
          "en": "Parmesan cheese"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "ground black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾牛至",
          "en": "dried oregano"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "預熱焗爐至 200°C。將雞胸肉橫切成兩塊較薄雞扒，夾在保鮮紙間輕拍至厚約 1.5 厘米；兩面以 2 克鹽及黑胡椒調味。",
        "把麵粉放一碟，雞蛋打勻放另一碟，麵包糠放第三碟。雞扒先沾麵粉並抖走多餘粉，再沾蛋液，最後均勻裹上麵包糠。",
        "小鍋加入罐裝切粒番茄、乾牛至及餘下 1 克鹽，以中火煮 8–10 分鐘至略為濃稠；試味後熄火。",
        "平底鑊以橄欖油中火加熱，將雞扒每面煎約 3 分鐘至金黃，然後轉放焗盤。雞肉尚未熟透是正常的，稍後會入爐焗熟。",
        "將番茄醬分鋪在雞扒上，撒上馬蘇里拉芝士及巴馬臣芝士，焗約 8–12 分鐘，直至芝士融化、雞肉中心達 74°C；即時上碟。"
      ],
      "en": [
        "Preheat the oven to 200°C. Cut the chicken breasts horizontally into two thinner cutlets. Between sheets of cling film, gently pound them to about 1.5 cm thick; season both sides with 2 g salt and the black pepper.",
        "Place the flour, beaten egg and breadcrumbs in three separate shallow dishes. Coat each cutlet in flour and shake off the excess, dip in egg, then coat evenly with breadcrumbs.",
        "In a small saucepan, combine the canned chopped tomatoes, dried oregano and remaining 1 g salt. Simmer over medium heat for 8–10 minutes until slightly thickened, then remove from the heat.",
        "Heat the olive oil in a frying pan over medium heat. Fry the cutlets for about 3 minutes per side until golden, then transfer them to a baking dish. It is fine if the chicken is not fully cooked yet; it will finish cooking in the oven.",
        "Spoon the tomato sauce over the cutlets, top with the mozzarella and Parmesan, and bake for 8–12 minutes until the cheese has melted and the chicken reaches 74°C in the centre. Serve immediately."
      ]
    },
    "tip": {
      "zh": "煎雞扒時不要擠滿鑊面，麵包糠才容易煎得香脆；如沒有食物溫度計，切開最厚處確認肉色全熟、不見粉紅。",
      "en": "Avoid crowding the pan so the breadcrumb coating browns and crisps. If you do not have a food thermometer, cut into the thickest part and check that the chicken is fully cooked with no pink centre."
    }
  },
  {
    "id": "new-lemon-herb-roast-chicken",
    "name": {
      "zh": "檸檬香草烤雞",
      "en": "Lemon Herb Roast Chicken"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞腿肉以檸檬汁、蒜蓉和香草調味，連同薯仔及洋蔥一同烤焗，外層微焦香，肉質多汁，帶清新柑橘香氣。",
      "en": "Chicken thighs are roasted with lemon, garlic and herbs alongside potatoes and onion. The chicken turns lightly golden and juicy, with a fresh citrus aroma."
    },
    "baseServings": 2,
    "cost": 75,
    "time": 55,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去骨連皮雞腿肉",
          "en": "Boneless skin-on chicken thighs"
        },
        "qty": 500,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薯仔",
          "en": "Potato"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬汁",
          "en": "Lemon juice"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾百里香",
          "en": "Dried thyme"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "焗爐預熱至 200°C。薯仔切成約 2 厘米方粒，洋蔥切粗條；蒜頭剁碎。",
        "將雞腿肉抹乾。拌勻檸檬汁、蒜蓉、百里香、鹽、黑胡椒及一半橄欖油，抹勻雞肉，醃 10 分鐘。",
        "薯仔和洋蔥放入烤盤，加入餘下橄欖油拌勻，鋪平；雞肉皮向上放在蔬菜上。",
        "放入焗爐烤 35–40 分鐘，中途可將烤盤轉向一次；雞肉最厚處中心溫度須達 74°C，薯仔亦應烤至軟身及邊緣金黃。",
        "出爐後讓雞肉靜置 5 分鐘，連同烤盤中的薯仔和洋蔥分成兩份上碟。"
      ],
      "en": [
        "Preheat the oven to 200°C. Cut the potatoes into roughly 2 cm cubes, slice the onion into thick strips, and finely chop the garlic.",
        "Pat the chicken thighs dry. Mix the lemon juice, garlic, thyme, salt, black pepper and half the olive oil; rub over the chicken and leave to marinate for 10 minutes.",
        "Toss the potatoes and onion with the remaining olive oil in a roasting tray and spread them out. Place the chicken on top, skin-side up.",
        "Roast for 35–40 minutes, turning the tray once if needed. The thickest part of the chicken must reach 74°C, and the potatoes should be tender and golden at the edges.",
        "Rest the chicken for 5 minutes after roasting, then divide it between two plates with the potatoes and onion from the tray."
      ]
    },
    "tip": {
      "zh": "雞皮向上烤可令表面更香脆；用食物溫度計量度雞肉最厚處，確保中心達 74°C，切開前先靜置，肉汁會更穩定。",
      "en": "Roasting the chicken skin-side up helps it brown. Check the thickest part with a food thermometer and make sure it reaches 74°C; resting before serving helps keep the meat juicy."
    }
  },
  {
    "id": "new-creamy-mushroom-chicken",
    "name": {
      "zh": "忌廉蘑菇雞",
      "en": "Creamy Mushroom Chicken"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "嫩滑雞肉配上煎香蘑菇，裹着香濃幼滑的忌廉汁；配飯或麵包都合適。",
      "en": "Tender chicken and browned mushrooms are coated in a rich, silky cream sauce. Serve with rice or bread."
    },
    "baseServings": 2,
    "cost": 60,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮去骨雞上髀肉",
          "en": "Boneless skinless chicken thighs"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白蘑菇",
          "en": "White mushrooms"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋葱",
          "en": "Onion"
        },
        "qty": 70,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "淡忌廉",
          "en": "Light cream"
        },
        "qty": 120,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "雞湯",
          "en": "Chicken stock"
        },
        "qty": 100,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "牛油",
          "en": "Butter"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞肉抹勻鹽和黑胡椒。蘑菇切片，洋葱切粒，蒜頭切碎。",
        "平底鑊中以中大火燒熱橄欖油，放入雞肉煎約每面 4 分鐘至兩面金黃，先盛起。",
        "轉中火，加入牛油、洋葱和蘑菇炒約 5 分鐘至蘑菇軟身並略為上色；加入蒜蓉炒約 30 秒。",
        "倒入雞湯，刮起鑊底焦香，加入淡忌廉拌勻，煮至微滾。",
        "雞肉回鑊，轉小火煮約 6–8 分鐘至雞肉中心熟透（中心溫度達 74°C），並讓醬汁稍為收濃；分碟上桌。"
      ],
      "en": [
        "Season the chicken evenly with the salt and black pepper. Slice the mushrooms, dice the onion, and mince the garlic.",
        "Heat the olive oil in a frying pan over medium-high heat. Sear the chicken for about 4 minutes per side until golden, then transfer it to a plate.",
        "Reduce to medium heat. Add the butter, onion, and mushrooms; cook for about 5 minutes until the mushrooms soften and brown lightly. Add the garlic and cook for about 30 seconds.",
        "Pour in the chicken stock, scraping up the browned bits from the pan. Stir in the light cream and bring to a gentle simmer.",
        "Return the chicken to the pan and simmer gently for 6–8 minutes, until cooked through (74°C / 165°F at the centre) and the sauce has thickened slightly. Divide between two plates and serve."
      ]
    },
    "tip": {
      "zh": "蘑菇先煎至略帶焦香，忌廉汁會更有層次；加入忌廉後保持微滾，避免大火煮沸令醬汁分離。",
      "en": "Let the mushrooms brown lightly for a deeper flavour. Once the cream is added, keep the sauce at a gentle simmer rather than boiling hard to help prevent it from splitting."
    }
  },
  {
    "id": "new-beef-meatball-spaghetti",
    "name": {
      "zh": "意式番茄牛肉丸意粉",
      "en": "Italian Beef Meatball Spaghetti"
    },
    "category": "pasta",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "beef",
    "description": {
      "zh": "牛肉丸外層煎香後以番茄醬汁慢煮，配上爽口意粉，酸甜濃郁又飽肚。",
      "en": "Golden-seared beef meatballs simmer in a gently tangy tomato sauce, served with satisfying spaghetti."
    },
    "baseServings": 2,
    "cost": 65,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "意粉",
          "en": "spaghetti"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "免治牛肉",
          "en": "ground beef"
        },
        "qty": 220,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 70,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "罐裝番茄粒",
          "en": "canned chopped tomatoes"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麵包糠",
          "en": "breadcrumbs"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "egg"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾燥牛至",
          "en": "dried oregano"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥切碎，蒜頭切蓉；雞蛋打散。免治牛肉加入麵包糠、雞蛋、鹽1克及黑胡椒拌勻，搓成約10粒牛肉丸。",
        "煮滾一鍋水，加入鹽2克，按包裝指示煮意粉至彈牙；瀝乾備用，保留少量煮麵水（不需加入食材份量）。",
        "平底鍋加入橄欖油，以中火煎牛肉丸約6至8分鐘，間中翻動至表面均勻金黃；先盛起。",
        "原鍋加入洋蔥炒約3分鐘至軟身，加入蒜蓉炒香；倒入罐裝番茄粒、乾燥牛至、砂糖及餘下鹽1克，煮滾後轉細火煮5分鐘。",
        "將牛肉丸放回鍋中，蓋上鍋蓋以細火煮約8至10分鐘至熟透；拌入意粉，如醬汁太稠便加入少量預留煮麵水，拌勻後趁熱上碟。"
      ],
      "en": [
        "Finely chop the onion and garlic, and beat the egg. Mix the ground beef with the breadcrumbs, egg, 1 g salt and black pepper, then shape into about 10 meatballs.",
        "Bring a pot of water to the boil, add 2 g salt and cook the spaghetti until al dente according to the packet. Drain and set aside, reserving a little pasta water (not part of the ingredient quantities).",
        "Heat the olive oil in a frying pan over medium heat. Sear the meatballs for 6–8 minutes, turning occasionally until evenly browned, then transfer to a plate.",
        "In the same pan, cook the onion for about 3 minutes until softened, then add the garlic and cook until fragrant. Stir in the canned chopped tomatoes, dried oregano, sugar and the remaining 1 g salt. Bring to a simmer and cook for 5 minutes.",
        "Return the meatballs to the pan, cover and simmer gently for 8–10 minutes until cooked through. Toss in the spaghetti; loosen the sauce with a little reserved pasta water if needed, then serve hot."
      ]
    },
    "tip": {
      "zh": "牛肉丸煎至金黃先盛起，可鎖住肉汁並令番茄醬底更香；煮麵水的澱粉亦有助醬汁掛上意粉。",
      "en": "Brown the meatballs before simmering to build flavour and help keep them juicy. The starch in the reserved pasta water also helps the sauce cling to the spaghetti."
    }
  },
  {
    "id": "new-salmon-dill-cream",
    "name": {
      "zh": "香煎三文魚配蒔蘿忌廉汁",
      "en": "Pan-seared Salmon with Dill Cream Sauce"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "三文魚煎至外香內嫩，配上蒔蘿、檸檬提味的濃滑忌廉汁，是簡單而有西式風味的家常主菜。",
      "en": "Salmon is seared until crisp outside and tender within, then served with a smooth cream sauce brightened with dill and lemon for an easy Western-style main."
    },
    "baseServings": 2,
    "cost": 110,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "三文魚柳（連皮）",
          "en": "Skin-on salmon fillets"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "淡忌廉",
          "en": "Cooking cream"
        },
        "qty": 120,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "新鮮蒔蘿",
          "en": "Fresh dill"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬汁",
          "en": "Lemon juice"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "無鹽牛油",
          "en": "Unsalted butter"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "蒜頭切碎，蒔蘿切細；三文魚柳用廚房紙抹乾，兩面均勻撒上鹽和黑胡椒。",
        "平底鑊以中大火燒熱橄欖油，放入三文魚，魚皮向下煎約4至5分鐘至魚皮金黃香脆；翻面再煎約2至3分鐘，至魚肉熟透（中心溫度達63°C），盛起保溫。",
        "轉中小火，原鑊加入牛油；融化後加入蒜蓉炒約30秒至聞到香味，避免炒焦。",
        "倒入淡忌廉，輕輕攪拌並以微火煮2至3分鐘至略為濃稠；熄火後逐少拌入檸檬汁，再加入蒔蘿。",
        "將蒔蘿忌廉汁淋在三文魚旁或面上，趁熱上碟。"
      ],
      "en": [
        "Finely chop the garlic and dill. Pat the salmon fillets dry with kitchen paper, then season both sides evenly with the salt and black pepper.",
        "Heat the olive oil in a frying pan over medium-high heat. Add the salmon skin-side down and sear for 4–5 minutes, until the skin is golden and crisp. Turn and cook for another 2–3 minutes, until cooked through (the centre reaches 63°C); transfer to a plate and keep warm.",
        "Reduce the heat to medium-low and add the butter to the same pan. Once melted, add the garlic and cook for about 30 seconds until fragrant, without letting it brown.",
        "Pour in the cooking cream, stir gently and simmer for 2–3 minutes until slightly thickened. Take the pan off the heat, gradually stir in the lemon juice, then add the dill.",
        "Spoon the dill cream sauce beside or over the salmon and serve hot."
      ]
    },
    "tip": {
      "zh": "煎魚前要充分抹乾，魚皮才容易煎脆；檸檬汁離火後才拌入，可減低忌廉汁分離的機會。",
      "en": "Dry the salmon well before searing for crisp skin. Stir in the lemon juice off the heat to help keep the cream sauce smooth."
    }
  },
  {
    "id": "new-baked-cod-tomato-olive",
    "name": {
      "zh": "番茄橄欖焗鱈魚",
      "en": "Baked Cod with Tomatoes and Olives"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "鱈魚連同多汁番茄、鹹香橄欖一同焗熟，魚肉嫩滑，醬汁帶清新的檸檬香，配麵包或薯菜都合適。",
      "en": "Cod is baked with juicy tomatoes and savoury olives until tender, with a bright hint of lemon. Serve with bread or potatoes."
    },
    "baseServings": 2,
    "cost": 110,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "鱈魚柳",
          "en": "cod fillet"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "tomato"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "去核黑橄欖",
          "en": "pitted black olives"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬汁",
          "en": "lemon juice"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾牛至",
          "en": "dried oregano"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "焗爐預熱至攝氏200度。鱈魚柳抹乾；番茄切件，洋蔥切薄片，蒜頭切碎，橄欖瀝乾。",
        "將番茄、洋蔥、蒜蓉及橄欖放入焗盤，加入橄欖油、檸檬汁、牛至、鹽及黑胡椒拌勻，鋪成均勻底層。",
        "把鱈魚柳放在蔬菜上，將少量盤中汁料淋到魚面。放入焗爐焗約12至15分鐘，視乎魚柳厚度調整。",
        "確認魚肉已不透明、可用叉輕易分開；較厚魚柳應焗至中心達攝氏63度。趁熱連同番茄橄欖汁上碟。"
      ],
      "en": [
        "Preheat the oven to 200°C. Pat the cod dry; cut the tomatoes into chunks, thinly slice the onion, chop the garlic, and drain the olives.",
        "Put the tomatoes, onion, garlic, and olives in a baking dish. Toss with the olive oil, lemon juice, oregano, salt, and black pepper, then spread into an even layer.",
        "Place the cod fillets on top of the vegetables and spoon a little of the pan juices over them. Bake for about 12–15 minutes, adjusting for the thickness of the fillets.",
        "Check that the fish is opaque and flakes easily with a fork; thicker fillets should reach 63°C at the centre. Serve hot with the tomato and olive juices."
      ]
    },
    "tip": {
      "zh": "橄欖本身帶鹹味，先按食譜份量落鹽即可；鱈魚厚薄不一，接近時間時留意魚肉狀態，避免焗過火變乾。",
      "en": "Olives are already salty, so start with the measured salt. Cod fillets vary in thickness; check for doneness near the end to keep the fish moist."
    }
  },
  {
    "id": "new-pasta-primavera",
    "name": {
      "zh": "春日蔬菜意粉",
      "en": "Pasta Primavera"
    },
    "category": "pasta",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "other",
    "description": {
      "zh": "以意粉拌炒翠綠西蘭花、翠玉瓜、甜椒及車厘茄，帶出清新蔬菜甜味，再以蒜香橄欖油和芝士收尾，是色彩繽紛、清爽飽足的家常西式主食。",
      "en": "Pasta tossed with broccoli, courgette, sweet pepper and cherry tomatoes for a fresh, colourful meal. Garlic-scented olive oil and Parmesan bring the vegetables together in a satisfying home-style Western main."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "乾意粉",
          "en": "dried pasta"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "翠玉瓜",
          "en": "courgette"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅甜椒",
          "en": "red bell pepper"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "車厘茄",
          "en": "cherry tomatoes"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "西蘭花",
          "en": "broccoli"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "巴馬臣芝士碎",
          "en": "grated Parmesan cheese"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "將翠玉瓜切半月片，紅甜椒切條，車厘茄對半切，西蘭花切成細朵，洋蔥切絲，蒜頭切碎。",
        "按包裝指示將意粉放入滾水煮至彈牙；起鍋前加入西蘭花同煮最後 3 分鐘，然後瀝乾。",
        "意粉煮好時，以中火燒熱平底鑊，加入橄欖油及洋蔥炒 2 分鐘，再加入蒜頭炒香約 30 秒。",
        "加入翠玉瓜及紅甜椒炒 3 分鐘，放入車厘茄再炒 2 分鐘至略軟；以鹽和黑胡椒調味。",
        "加入瀝乾的意粉和西蘭花，拌炒約 1 分鐘至均勻熱透；熄火後拌入巴馬臣芝士碎，趁熱上碟。"
      ],
      "en": [
        "Cut the courgette into half-moons and the red bell pepper into strips. Halve the cherry tomatoes, cut the broccoli into small florets, slice the onion and finely chop the garlic.",
        "Cook the pasta in boiling water according to the packet until al dente; add the broccoli for the final 3 minutes. Drain together.",
        "As the pasta cooks, heat a frying pan over medium heat. Add the olive oil and onion and cook for 2 minutes, then add the garlic and fry until fragrant, about 30 seconds.",
        "Add the courgette and red bell pepper and stir-fry for 3 minutes. Add the cherry tomatoes and cook for 2 minutes until just softened; season with the salt and black pepper.",
        "Add the drained pasta and broccoli and toss for about 1 minute until evenly coated and hot. Remove from the heat, stir in the grated Parmesan and serve hot."
      ]
    },
    "tip": {
      "zh": "意粉煮至剛好彈牙即可，蔬菜炒至略軟仍帶爽口，能保留春日蔬菜的鮮甜和色澤。",
      "en": "Cook the pasta just to al dente and keep the vegetables slightly crisp; this preserves their fresh sweetness and bright spring colours."
    }
  },
  {
    "id": "new-beef-bourguignon",
    "name": {
      "zh": "法式紅酒燴牛肉",
      "en": "French Beef Bourguignon"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "western",
    "premium": true,
    "protein": "beef",
    "description": {
      "zh": "以紅酒慢燴牛肩肉，配煙肉、洋蔥、甘筍及蘑菇，燉至牛肉軟腍、醬汁濃香，是經典法式家常主菜。",
      "en": "Beef chuck is gently braised in red wine with bacon, onion, carrot and mushrooms until tender, creating a rich, savoury French home-style main course."
    },
    "baseServings": 2,
    "cost": 180,
    "time": 150,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "牛肩肉",
          "en": "beef chuck"
        },
        "qty": 400,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "煙肉",
          "en": "bacon"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "甘筍",
          "en": "carrot"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蘑菇",
          "en": "mushrooms"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "all-purpose flour"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "乾紅酒",
          "en": "dry red wine"
        },
        "qty": 250,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "牛肉高湯",
          "en": "beef stock"
        },
        "qty": 180,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "牛肩肉抹乾，切成約 3 厘米方塊；洋蔥切粒、甘筍切厚片、蘑菇切半，蒜頭切碎。牛肉以鹽 1 克及黑胡椒 0.5 克拌勻。",
        "厚底鍋以中火加熱橄欖油，分批將牛肉煎至各面金黃後盛起；放入煙肉煎香，再加入洋蔥及甘筍炒 5 分鐘至略軟，拌入蒜頭炒 30 秒。",
        "將牛肉放回鍋中，撒上麵粉拌勻，炒 1 分鐘；倒入紅酒，刮起鍋底焦香，煮滾 2 分鐘，再加入牛肉高湯、鹽 1 克及黑胡椒 0.25 克。",
        "煮滾後轉最小火，加蓋慢燉約 90 分鐘，期間偶爾攪拌；保持微滾，直至牛肉接近軟腍。",
        "加入蘑菇及餘下的鹽 1 克、黑胡椒 0.25 克，再加蓋燉 20–25 分鐘至牛肉軟腍、蘑菇熟透及醬汁濃稠；如醬汁過稀，開蓋再煮數分鐘即可上桌。"
      ],
      "en": [
        "Pat the beef chuck dry and cut it into roughly 3 cm cubes. Dice the onion, cut the carrot into thick slices, halve the mushrooms and mince the garlic. Toss the beef with 1 g salt and 0.5 g black pepper.",
        "Heat the olive oil in a heavy pot over medium heat. Brown the beef on all sides in batches and set aside. Fry the bacon until fragrant, then add the onion and carrot and cook for 5 minutes until slightly softened. Stir in the garlic and cook for 30 seconds.",
        "Return the beef to the pot, sprinkle in the flour and stir for 1 minute. Pour in the red wine, scraping up the browned bits, and let it boil for 2 minutes. Add the beef stock, 1 g salt and 0.25 g black pepper.",
        "Bring to a boil, then cover and simmer over very low heat for about 90 minutes, stirring occasionally. Keep it at a gentle simmer until the beef is nearly tender.",
        "Add the mushrooms and the remaining 1 g salt and 0.25 g black pepper. Cover and simmer for another 20–25 minutes, until the beef is tender, the mushrooms are cooked and the sauce has thickened. If the sauce is still thin, simmer uncovered for a few minutes before serving."
      ]
    },
    "tip": {
      "zh": "選用乾型紅酒及厚底鍋，以微滾慢燉，牛肉會更軟腍，紅酒醬汁亦更醇厚；避免大火沸騰，以免牛肉變韌。",
      "en": "Use a dry red wine and a heavy-based pot, and keep the braise at a gentle simmer for tender beef and a rounded wine sauce. Avoid a hard boil, which can make the meat tough."
    }
  },
  {
    "id": "new-chicken-pot-pie",
    "name": {
      "zh": "香濃雞肉批",
      "en": "Creamy Chicken Pot Pie"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "嫩滑雞肉與蔬菜裹在濃滑白汁之中，蓋上酥脆金黃的酥皮，焗成暖胃又飽足的西式家常雞肉批。",
      "en": "Tender chicken and vegetables are coated in a creamy white sauce and topped with crisp, golden puff pastry for a comforting, satisfying home-style pie."
    },
    "baseServings": 2,
    "cost": 65,
    "time": 55,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮雞胸肉",
          "en": "skinless chicken breast"
        },
        "qty": 220,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "急凍酥皮",
          "en": "frozen puff pastry"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "甘筍",
          "en": "carrot"
        },
        "qty": 70,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "急凍青豆",
          "en": "frozen peas"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "全脂牛奶",
          "en": "whole milk"
        },
        "qty": 180,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "無鹽牛油",
          "en": "unsalted butter"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "all-purpose flour"
        },
        "qty": 18,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "ground black pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "預熱焗爐至 200°C。雞胸肉切約 1.5 厘米粒，洋蔥切粒，甘筍去皮切小粒；青豆解凍。酥皮按包裝指示解凍，保持冷藏備用。",
        "用平底鍋以中火融化約一半牛油，加入雞肉炒至各面轉白並熟透；最大粒切開確認中心不再呈粉紅色，或以食物溫度計確認中心達 74°C。盛起雞肉。",
        "用同一鍋加入餘下牛油，炒香洋蔥和甘筍約 4 分鐘。拌入麵粉炒 1 分鐘，逐少加入牛奶並持續攪拌至醬汁順滑濃稠。加入青豆、熟雞肉、鹽和黑胡椒，拌勻後熄火。",
        "將餡料倒入約 18 厘米的焗盤。把酥皮裁成略大於焗盤的尺寸，蓋在餡料上並輕壓盤邊封口；在酥皮中央切兩道小口排氣。",
        "焗約 20–25 分鐘，至酥皮膨起並呈金黃色、餡料邊緣冒泡。出爐後放置 5 分鐘再分作兩份享用。"
      ],
      "en": [
        "Preheat the oven to 200°C. Cut the chicken into roughly 1.5 cm cubes, dice the onion, peel and finely dice the carrot, and thaw the peas. Thaw the pastry according to the packet directions and keep it chilled.",
        "Melt about half the butter in a frying pan over medium heat. Cook the chicken until white on all sides and fully cooked; cut open the largest piece to check that the centre is no longer pink, or use a food thermometer to confirm it reaches 74°C. Transfer the chicken to a plate.",
        "Add the remaining butter to the same pan and cook the onion and carrot for about 4 minutes. Stir in the flour and cook for 1 minute. Gradually pour in the milk, stirring continuously until the sauce is smooth and thick. Stir in the peas, cooked chicken, salt and black pepper, then remove from the heat.",
        "Spoon the filling into an approximately 18 cm ovenproof dish. Cut the pastry slightly larger than the dish, lay it over the filling and press the edges to seal; cut two small vents in the centre.",
        "Bake for 20–25 minutes, until the pastry is puffed and golden and the filling bubbles at the edges. Rest for 5 minutes after baking, then divide into two portions and serve."
      ]
    },
    "tip": {
      "zh": "酥皮保持冰涼會較易膨脹酥脆；如表面提早上色，可鬆鬆地蓋上錫紙，繼續焗至餡料邊緣冒泡。",
      "en": "Keeping the pastry cold helps it rise and turn crisp. If it browns too quickly, loosely cover it with foil and continue baking until the filling bubbles at the edges."
    }
  },
  {
    "id": "new-chickpea-ratatouille",
    "name": {
      "zh": "鷹嘴豆普羅旺斯燉菜",
      "en": "Chickpea Ratatouille"
    },
    "category": "vegetable",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "other",
    "description": {
      "zh": "茄子、西葫蘆、甜椒和番茄慢煮至柔軟入味，再加入鷹嘴豆，成為帶有普羅旺斯香草氣息的家常燉菜。",
      "en": "Eggplant, zucchini, bell pepper and tomatoes are gently simmered until tender, then combined with chickpeas for a comforting Provençal-style vegetable stew."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "熟鷹嘴豆（瀝乾）",
          "en": "Cooked chickpeas, drained"
        },
        "qty": 240,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "茄子",
          "en": "Eggplant"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "西葫蘆",
          "en": "Zucchini"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅甜椒",
          "en": "Red bell pepper"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "Tomatoes"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾百里香",
          "en": "Dried thyme"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "茄子、西葫蘆和紅甜椒切成約 2 厘米粒；番茄切粒，洋蔥切碎，蒜頭剁蓉。",
        "用中火燒熱橄欖油，加入洋蔥和紅甜椒炒約 4 分鐘至洋蔥轉軟，再加入蒜蓉炒 30 秒。",
        "加入茄子和西葫蘆，翻炒 5 分鐘至表面略軟，拌入乾百里香、鹽和黑胡椒。",
        "加入番茄及其汁液，煮至微滾後轉小火，加蓋燉煮約 20 分鐘；中途攪拌一兩次，直至蔬菜柔軟、番茄成醬汁。",
        "拌入瀝乾的熟鷹嘴豆，再加蓋煮 5 分鐘至熱透；試味後即可上桌。"
      ],
      "en": [
        "Cut the eggplant, zucchini and red bell pepper into roughly 2 cm pieces. Dice the tomatoes and onion, and finely chop the garlic.",
        "Heat the olive oil in a pan over medium heat. Cook the onion and red bell pepper for about 4 minutes until the onion softens, then add the garlic and cook for 30 seconds.",
        "Add the eggplant and zucchini and stir-fry for 5 minutes, until slightly softened. Stir in the dried thyme, salt and black pepper.",
        "Add the tomatoes and their juices. Bring to a gentle simmer, cover and cook over low heat for about 20 minutes, stirring once or twice, until the vegetables are tender and the tomatoes form a sauce.",
        "Stir in the drained cooked chickpeas, cover and cook for 5 minutes until heated through. Taste and serve."
      ]
    },
    "tip": {
      "zh": "燉煮時保持小火，並避免頻密攪拌，蔬菜較能保留形狀；若番茄汁收得太快，可轉更細火並加蓋燉煮。",
      "en": "Keep the stew at a low simmer and avoid stirring too often so the vegetables hold their shape. If the tomato juices reduce too quickly, lower the heat and keep the pan covered."
    }
  },
  {
    "id": "new-pork-schnitzel",
    "name": {
      "zh": "香脆德式豬扒",
      "en": "Crispy Pork Schnitzel"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "薄切豬扒裹上麵粉、蛋液和麵包糠，煎至外層金黃酥脆、肉心嫩滑；配檸檬汁享用，簡單又有德式風味。",
      "en": "Thin pork cutlets are coated in flour, egg and breadcrumbs, then pan-fried until golden and crisp outside while staying tender within. A squeeze of lemon gives this German-style favourite a fresh finish."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "豬扒（無骨豬扒肉）",
          "en": "Boneless pork cutlets"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "All-purpose flour"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "Egg"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麵包糠",
          "en": "Breadcrumbs"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬",
          "en": "Lemon"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 80,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "用刀背或肉槌把兩塊豬扒逐塊拍薄至約5毫米，兩面均勻撒上鹽和黑胡椒。",
        "把麵粉、打勻的雞蛋和麵包糠分別放在三個淺碟；豬扒先沾麵粉並抖走多餘粉，再沾蛋液，最後均勻裹上麵包糠，輕輕按實。",
        "平底鑊加入植物油，以中火加熱至油面微微波動；分批放入豬扒，避免重疊。",
        "每面煎約2至3分鐘，至外層金黃酥脆；用食物溫度計確認最厚處達攝氏63度，離火後靜置至少3分鐘。",
        "瀝去多餘油分，檸檬切開，將檸檬汁擠在豬扒上，趁熱享用。"
      ],
      "en": [
        "Pound each pork cutlet with the back of a knife or a meat mallet until about 5 mm thick. Season both sides evenly with the salt and black pepper.",
        "Set the flour, beaten egg and breadcrumbs in three separate shallow dishes. Coat each cutlet in flour and shake off the excess, dip it in the egg, then coat it evenly in breadcrumbs, pressing gently to help them adhere.",
        "Pour the vegetable oil into a frying pan and heat over medium heat until it shimmers lightly. Fry the cutlets in batches without overlapping.",
        "Fry for about 2 to 3 minutes per side, until golden and crisp. Check that the thickest part reaches 63°C (145°F) with a food thermometer, then remove from the heat and rest for at least 3 minutes.",
        "Drain off excess oil, cut the lemon and squeeze its juice over the pork. Serve hot."
      ]
    },
    "tip": {
      "zh": "豬扒拍得厚薄均勻，較易同時煎熟而不會過乾；裹好麵包糠後稍等幾分鐘再煎，外層會更穩固酥脆。",
      "en": "Pound the cutlets to an even thickness so they cook through without drying out. Let the breadcrumb coating sit for a few minutes before frying to help it hold together and crisp up."
    }
  },
  {
    "id": "new-mushroom-risotto",
    "name": {
      "zh": "意式蘑菇燴飯",
      "en": "Italian Mushroom Risotto"
    },
    "category": "pasta",
    "role": "main",
    "cuisine": "western",
    "premium": false,
    "protein": "other",
    "description": {
      "zh": "以意大利米慢慢吸收熱蔬菜高湯，煮出柔滑濃郁的米粒口感，再拌入煎香蘑菇、牛油及巴馬臣芝士，是暖胃的西式主菜。",
      "en": "Italian rice is slowly cooked with hot vegetable stock until creamy yet pleasantly al dente, then folded with golden mushrooms, butter and Parmesan for a comforting Western-style main course."
    },
    "baseServings": 2,
    "cost": 65,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "意大利米（燴飯米）",
          "en": "Arborio rice"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蘑菇",
          "en": "Mushrooms"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔬菜高湯",
          "en": "Vegetable stock"
        },
        "qty": 600,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "巴馬臣芝士",
          "en": "Parmesan cheese"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "牛油",
          "en": "Butter"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥切幼粒，蘑菇抹淨後切片，巴馬臣芝士磨碎。將蔬菜高湯放入小鍋加熱至微滾，之後保持熱度。",
        "平底鍋中加入約 10 毫升橄欖油，中火煎蘑菇 4–5 分鐘至金黃及水分收乾；以約 0.3 克鹽調味，盛起備用。",
        "同一鍋加入餘下 5 毫升橄欖油，炒香洋蔥約 3 分鐘。加入意大利米拌炒 1–2 分鐘，直至米粒邊緣略呈半透明。",
        "每次加入一勺熱高湯並不時攪拌，待大部分吸收後再加；重複約 18–20 分鐘，直至米粒柔軟但仍帶少許嚼勁、整體呈濃滑狀。",
        "拌回蘑菇，加入牛油、巴馬臣芝士、餘下約 0.7 克鹽及黑胡椒，攪拌至融和後熄火靜置 1 分鐘，趁熱上碟。"
      ],
      "en": [
        "Finely dice the onion, wipe the mushrooms clean and slice them, then grate the Parmesan. Heat the vegetable stock in a small saucepan until just simmering, and keep it hot.",
        "Add about 10 ml olive oil to a frying pan and cook the mushrooms over medium heat for 4–5 minutes, until golden and their released moisture has evaporated. Season with about 0.3 g salt and set aside.",
        "In the same pan, add the remaining 5 ml olive oil and cook the onion for about 3 minutes until softened. Stir in the Arborio rice and toast for 1–2 minutes, until the edges of the grains look slightly translucent.",
        "Add the hot stock one ladleful at a time, stirring regularly and allowing most of it to absorb before adding more. Continue for about 18–20 minutes, until the rice is tender but still has a little bite and the risotto is creamy.",
        "Fold the mushrooms back in with the butter, Parmesan, remaining about 0.7 g salt and black pepper. Stir until combined, turn off the heat and rest for 1 minute; serve hot."
      ]
    },
    "tip": {
      "zh": "高湯要保持熱，並逐勺加入，米粒才會均勻煮熟並釋出澱粉；最後拌入牛油和芝士後，燴飯應柔滑流動，不宜煮到乾身。",
      "en": "Keep the stock hot and add it gradually so the rice cooks evenly and releases its starch. After the butter and Parmesan go in, the risotto should be creamy and gently flowing rather than dry."
    }
  },
  {
    "id": "new-teriyaki-chicken",
    "name": {
      "zh": "日式照燒雞",
      "en": "Japanese Teriyaki Chicken"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞髀肉煎至表皮金黃香脆，再以醬油、味醂和糖煮成亮澤鹹甜醬汁，簡單呈現日式照燒風味。",
      "en": "Chicken thighs are seared until golden, then coated in a glossy, savoury-sweet soy, mirin and sugar glaze for a classic Japanese teriyaki flavour."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去骨雞髀肉（連皮）",
          "en": "Boneless chicken thighs with skin"
        },
        "qty": 320,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "Soy sauce"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "味醂",
          "en": "Mirin"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "薑和蒜頭切碎；雞髀肉抹乾，在較厚的位置輕劃幾刀，令肉更易熟透。",
        "將生抽、味醂和砂糖拌勻，備用作照燒汁。",
        "平底鑊以中火燒熱食油，雞皮向下煎約 6 分鐘至金黃；翻面再煎約 4 分鐘。",
        "把雞肉推至鑊邊，放入薑蒜炒香約 30 秒；倒入照燒汁，煮滾後轉中小火，期間翻動雞肉並以湯匙淋汁，煮約 3–5 分鐘至醬汁濃亮、雞肉中心熟透（中心溫度至少 74°C）。",
        "熄火，讓雞肉在鑊中靜置 2 分鐘後切件，淋上鑊內醬汁即成。"
      ],
      "en": [
        "Finely chop the ginger and garlic. Pat the chicken thighs dry and make a few shallow cuts through the thicker parts so they cook evenly.",
        "Stir together the soy sauce, mirin and sugar to make the teriyaki sauce; set aside.",
        "Heat the cooking oil in a frying pan over medium heat. Sear the chicken skin-side down for about 6 minutes until golden, then turn and cook for about 4 minutes.",
        "Move the chicken to the edge of the pan and fry the ginger and garlic for about 30 seconds until fragrant. Pour in the sauce; once it boils, lower the heat to medium-low. Turn the chicken and spoon over the sauce as it simmers for 3–5 minutes, until glossy and reduced and the chicken is fully cooked (at least 74°C/165°F at the centre).",
        "Turn off the heat and let the chicken rest in the pan for 2 minutes. Slice and serve with the pan sauce spooned over."
      ]
    },
    "tip": {
      "zh": "雞皮向下煎時先不要急着翻動，待表皮煎脆再翻面；照燒汁含糖，收汁後容易燒焦，最後幾分鐘要保持小火並不停淋汁。",
      "en": "Leave the chicken undisturbed while crisping the skin before turning. The sugar in the teriyaki sauce can burn once reduced, so keep the heat low and baste frequently during the final minutes."
    }
  },
  {
    "id": "new-gyudon",
    "name": {
      "zh": "日式牛肉飯",
      "en": "Japanese Gyudon Beef Bowl"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "protein": "beef",
    "description": {
      "zh": "薄切牛肉與洋蔥以日式醬汁慢煮入味，配上熱飯，鹹甜平衡、簡單飽足。",
      "en": "Thinly sliced beef and onion are gently simmered in a savoury-sweet Japanese sauce and served over hot rice for a simple, satisfying bowl."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 25,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "熟白飯",
          "en": "cooked white rice"
        },
        "qty": 360,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薄切牛肉",
          "en": "thinly sliced beef"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮薑",
          "en": "fresh ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "日式醬油",
          "en": "Japanese soy sauce"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "味醂",
          "en": "mirin"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "清酒",
          "en": "sake"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥切薄片，薑磨成蓉；牛肉若較大片，可切成方便入口的大小。",
        "將醬油、味醂、清酒及砂糖放入平底鍋拌勻，中火加熱至砂糖溶化並微滾。",
        "加入洋蔥和薑蓉，轉中小火煮約6分鐘，至洋蔥變軟、醬汁略為收濃。",
        "分開加入牛肉片，用筷子輕輕撥散，煮約3至4分鐘至完全熟透；避免大火久煮，以保持牛肉嫩滑。",
        "把熟白飯分入兩碗，連同牛肉、洋蔥及醬汁鋪在飯面，趁熱享用。"
      ],
      "en": [
        "Thinly slice the onion and finely grate the ginger. Cut the beef into bite-sized pieces if the slices are large.",
        "Combine the soy sauce, mirin, sake and sugar in a frying pan. Heat over medium heat, stirring, until the sugar dissolves and the sauce just simmers.",
        "Add the onion and ginger, then simmer over medium-low heat for about 6 minutes, until the onion softens and the sauce reduces slightly.",
        "Add the beef in small batches, gently separating the slices with chopsticks. Cook for 3–4 minutes until fully cooked; avoid prolonged cooking over high heat to keep the beef tender.",
        "Divide the cooked rice between two bowls. Spoon the beef, onion and sauce over the rice and serve hot."
      ]
    },
    "tip": {
      "zh": "牛肉片逐少加入可避免黏成一團；醬汁收至微濃便可，冷卻後亦會再稠一些。",
      "en": "Add the beef a little at a time to keep the slices separate. Stop reducing the sauce while it is still slightly loose, as it will thicken further as it cools."
    }
  },
  {
    "id": "new-miso-glazed-salmon",
    "name": {
      "zh": "味噌燒三文魚",
      "en": "Miso-glazed Salmon"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "三文魚煎至外香內嫩，再裹上鹹香帶甜的味噌醬汁，配蒜香西蘭花，是簡單又惹味的日式家常主菜。",
      "en": "Salmon is pan-seared until golden and tender, then coated in a savoury-sweet miso glaze and served with garlicky broccoli for an easy Japanese-inspired main."
    },
    "baseServings": 2,
    "cost": 95,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "三文魚柳",
          "en": "Salmon fillets"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "西蘭花",
          "en": "Broccoli"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "白味噌",
          "en": "White miso paste"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "味醂",
          "en": "Mirin"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "Soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蜜糖",
          "en": "Honey"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "三文魚柳抹乾；西蘭花切成小朵，蒜頭及薑切碎。",
        "將白味噌、味醂、豉油及蜜糖拌勻成味噌醬汁。",
        "用中火燒熱平底鑊，加入約4毫升植物油，炒西蘭花約4至5分鐘至熟，盛起備用。",
        "同一鑊加入餘下植物油，三文魚皮面朝下煎約4分鐘，翻面再煎約2至3分鐘至魚肉熟透、中心不透明且容易剝開。",
        "轉中小火，加入蒜蓉、薑蓉及味噌醬汁，輕輕翻動令魚柳均勻裹上醬汁，再煮約1分鐘至醬汁濃稠；與西蘭花一同上碟。"
      ],
      "en": [
        "Pat the salmon dry. Cut the broccoli into small florets, then finely chop the garlic and ginger.",
        "Stir together the white miso, mirin, soy sauce and honey to make the glaze.",
        "Heat a frying pan over medium heat and add about 4 ml of the vegetable oil. Stir-fry the broccoli for 4–5 minutes, until tender, then set aside.",
        "Add the remaining vegetable oil to the same pan. Cook the salmon skin-side down for about 4 minutes, turn, and cook for another 2–3 minutes, until cooked through, opaque in the centre and easy to flake.",
        "Reduce the heat to medium-low. Add the chopped garlic, ginger and miso glaze; gently turn the fillets to coat evenly and cook for about 1 minute, until the glaze thickens. Serve with the broccoli."
      ]
    },
    "tip": {
      "zh": "味噌和豉油已有鹹味，毋須額外加鹽；醬汁加入後用中小火快煮，避免蜜糖燒焦。",
      "en": "Miso and soy sauce are already salty, so no extra salt is needed. Once the glaze is added, keep the heat medium-low and cook briefly to prevent the honey from burning."
    }
  },
  {
    "id": "new-chicken-katsu-curry",
    "name": {
      "zh": "日式咖喱吉列雞",
      "en": "Japanese Chicken Katsu Curry"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "香脆吉列雞配上洋蔥紅蘿蔔咖喱汁，伴以白飯，是濃郁惹味的日式家常主菜。",
      "en": "Crispy breaded chicken cutlets with a rich onion-and-carrot curry sauce, served over steamed rice for a comforting Japanese-style main."
    },
    "baseServings": 2,
    "cost": 78,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮雞胸肉",
          "en": "skinless chicken breast"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白米",
          "en": "white rice"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蘿蔔",
          "en": "carrot"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽雞湯",
          "en": "unsalted chicken stock"
        },
        "qty": 400,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "all-purpose flour"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "日式麵包糠",
          "en": "Japanese breadcrumbs"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "日式咖喱磚",
          "en": "Japanese curry roux"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蛋黃醬",
          "en": "mayonnaise"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 45,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洗淨白米，按平日煮飯方法煮熟並保溫。雞胸肉橫切成兩塊薄身雞扒，輕拍至厚薄均勻，兩面撒上鹽。",
        "洋蔥切粒、紅蘿蔔切小粒。鍋中加入10毫升植物油，中火炒洋蔥約4分鐘至軟身，加入紅蘿蔔及雞湯，煮滾後轉小火加蓋煮約12分鐘至蔬菜軟熟。",
        "熄火，加入日式咖喱磚拌至完全溶化；如仍有硬粒，以小火再煮並攪拌至順滑，保持微滾約2分鐘後熄火備用。",
        "雞扒先薄薄沾上麵粉，再均勻塗上蛋黃醬，最後壓上麵包糠。平底鍋加入餘下35毫升油，以中火加熱，分批將雞扒每面煎約4至5分鐘，至外層金黃、中心完全熟透；取出瀝油並靜置2分鐘。",
        "白飯分盛兩碟，咖喱汁淋在飯旁；吉列雞切條後放在飯上或旁邊，趁熱享用，保持外皮香脆。"
      ],
      "en": [
        "Rinse the rice and cook it as usual; keep warm. Slice each chicken breast horizontally into two thin cutlets, gently flatten to an even thickness, and season both sides with the salt.",
        "Finely dice the onion and carrot. Heat 10 ml of the vegetable oil in a saucepan over medium heat and cook the onion for about 4 minutes until softened. Add the carrot and chicken stock; bring to a boil, then cover and simmer gently for about 12 minutes until the vegetables are tender.",
        "Turn off the heat and stir in the Japanese curry roux until fully dissolved. If any lumps remain, return the pan to low heat and stir until smooth; simmer gently for about 2 minutes, then set aside.",
        "Lightly coat each cutlet in flour, spread mayonnaise evenly over it, then press into the breadcrumbs. Heat the remaining 35 ml of oil in a frying pan over medium heat. Working in batches, fry the cutlets for 4–5 minutes per side until golden and cooked through; drain and rest for 2 minutes.",
        "Divide the rice between two plates and spoon the curry sauce alongside. Slice the katsu into strips and place over or beside the rice; serve hot while the coating is crisp."
      ]
    },
    "tip": {
      "zh": "咖喱磚本身已有調味，試味後才考慮加鹽；煎雞扒時勿擠滿鍋，油溫保持中火，外皮較易香脆而不易焦。",
      "en": "Curry roux is already seasoned, so taste the sauce before adding any extra salt. Fry the cutlets in batches over steady medium heat to keep the coating crisp without burning it."
    }
  },
  {
    "id": "new-shrimp-yakisoba",
    "name": {
      "zh": "日式蝦仁炒麵",
      "en": "Japanese Shrimp Yakisoba"
    },
    "category": "pasta",
    "role": "main",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "以彈牙小麥麵、爽脆椰菜和鮮甜蝦仁快炒，再拌入鹹香微甜的日式炒麵醬汁，簡單又惹味。",
      "en": "Springy wheat noodles, crisp cabbage and sweet shrimp are quickly stir-fried and tossed in a savoury, lightly sweet Japanese-style yakisoba sauce."
    },
    "baseServings": 2,
    "cost": 65,
    "time": 20,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "日式炒麵麵條",
          "en": "Japanese wheat noodles"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "去殼去腸蝦仁",
          "en": "Peeled and deveined shrimp"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "椰菜",
          "en": "Cabbage"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蘿蔔",
          "en": "Carrot"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "喼汁",
          "en": "Worcestershire sauce"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "椰菜切粗絲，紅蘿蔔切幼條，洋蔥切薄片；蝦仁抹乾。按包裝指示處理麵條，瀝乾備用。",
        "將喼汁、蠔油和生抽拌勻成炒麵醬汁。",
        "以大火燒熱鑊，加入約三分之一植物油，放入蝦仁炒至兩面轉粉紅、中心熟透，盛起備用。",
        "加入餘下植物油，炒香洋蔥，再加入紅蘿蔔和椰菜炒約 2 分鐘至稍軟但仍爽脆。",
        "加入麵條和醬汁炒勻，再放回蝦仁，快炒約 1 分鐘至麵條熱透、醬汁均勻裹上，即可上碟。"
      ],
      "en": [
        "Slice the cabbage into broad strips, cut the carrot into thin matchsticks and thinly slice the onion; pat the shrimp dry. Prepare the noodles according to the package directions, then drain.",
        "Mix the Worcestershire sauce, oyster sauce and soy sauce to make the yakisoba sauce.",
        "Heat a wok over high heat and add about one-third of the vegetable oil. Stir-fry the shrimp until pink on both sides and fully cooked through; transfer to a plate.",
        "Add the remaining vegetable oil and stir-fry the onion until fragrant. Add the carrot and cabbage and cook for about 2 minutes, until just tender but still crisp.",
        "Add the noodles and sauce and toss well. Return the shrimp to the wok and stir-fry for about 1 minute, until the noodles are piping hot and evenly coated; serve."
      ]
    },
    "tip": {
      "zh": "用大火快炒，麵條會更乾身有鑊氣；如用冷藏麵條，可先按包裝指示加熱或鬆開，避免炒時結成一團。",
      "en": "Stir-fry over high heat for a drier, lightly smoky finish. If using refrigerated noodles, warm or loosen them according to the package directions first so they do not clump in the wok."
    }
  },
  {
    "id": "new-korean-bulgogi",
    "name": {
      "zh": "韓式烤牛肉",
      "en": "Korean Beef Bulgogi"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "korea",
    "premium": false,
    "protein": "beef",
    "description": {
      "zh": "牛肉薄片以梨、豉油和麻油醃香，快速大火煎炒至微焦嫩滑，帶出韓式烤牛肉的鹹甜風味。",
      "en": "Thin slices of beef are marinated with pear, soy sauce and sesame oil, then quickly seared until tender with lightly caramelised edges for a savoury-sweet Korean classic."
    },
    "baseServings": 2,
    "cost": 95,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "牛肉（薄切）",
          "en": "Beef, thinly sliced"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "梨",
          "en": "Pear"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "Spring onion"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "豉油",
          "en": "Soy sauce"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜蓉",
          "en": "Garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "Neutral cooking oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "梨去芯後磨成蓉；洋蔥切薄片，葱切段。",
        "將豉油、麻油、砂糖及蒜蓉拌勻，加入牛肉和梨蓉拌至均勻，醃20分鐘；之後拌入洋蔥。",
        "平底鑊以中大火燒熱，加入植物油，待油熱後放入牛肉和洋蔥，盡量鋪成單層。",
        "煎炒約2分鐘至牛肉轉色並略帶焦香，翻炒至全熟；如鑊太細，分兩批煮以免出水。",
        "加入葱段快炒約30秒，立即上碟。"
      ],
      "en": [
        "Core and finely grate the pear; thinly slice the onion and cut the spring onion into short lengths.",
        "Mix the soy sauce, sesame oil, sugar and garlic. Add the beef and grated pear, toss to coat and marinate for 20 minutes, then mix in the onion.",
        "Heat a frying pan over medium-high heat and add the neutral oil. Once hot, add the beef and onion, spreading them into as close to a single layer as possible.",
        "Sear and stir-fry for about 2 minutes, until the beef has changed colour and has lightly browned edges; continue cooking until fully cooked through. Cook in two batches if the pan is crowded to avoid steaming.",
        "Add the spring onion and stir-fry for about 30 seconds, then serve immediately."
      ]
    },
    "tip": {
      "zh": "逆着牛肉紋理薄切，口感會更嫩；醃肉時不用加鹽，豉油已帶鹹味。",
      "en": "Slice the beef thinly across the grain for a tender bite. No extra salt is needed in the marinade because the soy sauce is already salty."
    }
  },
  {
    "id": "new-dakgalbi",
    "name": {
      "zh": "韓式辣炒雞",
      "en": "Korean Spicy Dakgalbi"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "korea",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞腿肉以韓式辣醬醃香，配椰菜、番薯和洋蔥炒至惹味入味；香辣微甜，是韓式 dakgalbi 的家常版本。",
      "en": "Chicken thigh is coated in a savoury Korean chilli-paste marinade and stir-fried with cabbage, sweet potato and onion until tender and deeply flavoured. This homestyle dakgalbi is spicy with a gentle sweetness."
    },
    "baseServings": 2,
    "cost": 60,
    "time": 35,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮去骨雞腿肉",
          "en": "boneless skinless chicken thighs"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "椰菜",
          "en": "cabbage"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番薯",
          "en": "sweet potato"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "甘筍",
          "en": "carrot"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "scallions"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "韓式辣椒醬",
          "en": "Korean chilli paste"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蒜蓉",
          "en": "minced garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中性食油",
          "en": "neutral cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞腿肉切成約 3 厘米大小；椰菜切塊，番薯切薄片，洋蔥切條，甘筍切片，葱切段。",
        "將韓式辣椒醬、豉油、蒜蓉和砂糖拌勻，加入雞肉拌勻，醃 10 分鐘。",
        "平底鑊以中火燒熱食油，加入番薯、洋蔥和甘筍炒 3 分鐘。",
        "加入醃好的雞肉和所有醃汁，炒約 5 分鐘至雞肉表面轉色，再加入椰菜拌炒。",
        "蓋上鑊蓋，轉中小火煮 8–10 分鐘，中途翻炒一次；確認最厚的雞肉中心達 74°C，或完全熟透後，加入葱拌炒 1 分鐘即成。"
      ],
      "en": [
        "Cut the chicken thighs into roughly 3 cm pieces. Cut the cabbage into chunks, slice the sweet potato thinly, and slice the onion, carrot and scallions.",
        "Mix the Korean chilli paste, soy sauce, minced garlic and sugar. Add the chicken and coat well; marinate for 10 minutes.",
        "Heat the cooking oil in a frying pan over medium heat. Add the sweet potato, onion and carrot and stir-fry for 3 minutes.",
        "Add the marinated chicken and all the marinade. Stir-fry for about 5 minutes until the outside of the chicken changes colour, then add the cabbage and toss together.",
        "Cover and cook over medium-low heat for 8–10 minutes, turning everything once midway. Check that the thickest chicken piece reaches 74°C at the centre or is fully cooked through; add the scallions and stir-fry for 1 minute before serving."
      ]
    },
    "tip": {
      "zh": "番薯切薄片可確保與雞肉同時熟透；辣椒醬本身已有鹹味，先按食譜份量烹調，試味後才決定是否需要調整。",
      "en": "Slice the sweet potato thinly so it cooks through alongside the chicken. Korean chilli paste is already seasoned, so cook with the listed amounts first and taste before considering any adjustment."
    }
  },
  {
    "id": "new-kimchi-tofu-stew",
    "name": {
      "zh": "泡菜豬肉豆腐鍋",
      "en": "Kimchi Pork and Tofu Stew"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "korea",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "酸香泡菜與嫩滑豆腐同煮，配上豬肉和菇菜，湯底微辣濃郁，是暖胃的韓式家常鍋物。",
      "en": "Tangy kimchi simmers with tender tofu, pork and vegetables in a gently spicy, savoury broth for a comforting Korean-style stew."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "豬肩肉（切薄片）",
          "en": "Pork shoulder, thinly sliced"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "韓式泡菜（連少量汁）",
          "en": "Kimchi, with a little brine"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "硬豆腐",
          "en": "Firm tofu"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鮮冬菇",
          "en": "Fresh shiitake mushrooms"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青蔥",
          "en": "Spring onion"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "低鈉雞湯",
          "en": "Low-sodium chicken broth"
        },
        "qty": 300,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "韓式辣椒醬",
          "en": "Korean chilli paste"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "Soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "將豆腐切成約 2 厘米方塊；洋蔥切絲、冬菇切片、青蔥切段。泡菜切成一口大小，保留少量泡菜汁。",
        "以中火燒熱鍋，加入麻油和洋蔥炒約 2 分鐘至略軟，放入豬肉炒至表面轉色。",
        "加入泡菜及泡菜汁、韓式辣椒醬和豉油，翻炒約 2 分鐘，讓豬肉和泡菜裹上醬汁。",
        "倒入雞湯，煮滾後轉中小火，加入冬菇煮 5 分鐘；確認豬肉已完全熟透。",
        "加入豆腐輕輕拌勻，再煮 4 至 5 分鐘至熱透，撒入青蔥後即可以熱鍋上桌。"
      ],
      "en": [
        "Cut the tofu into roughly 2 cm cubes. Slice the onion and shiitake mushrooms, and cut the spring onion into short lengths. Chop the kimchi into bite-sized pieces, reserving a little brine.",
        "Heat a pot over medium heat. Add the sesame oil and onion and cook for about 2 minutes until slightly softened, then add the pork and stir-fry until the surface is no longer pink.",
        "Add the kimchi and its brine, Korean chilli paste and soy sauce. Stir-fry for about 2 minutes to coat the pork and kimchi in the seasoning.",
        "Pour in the chicken broth and bring to a boil. Reduce to a medium-low simmer, add the shiitake mushrooms and cook for 5 minutes, until the pork is fully cooked through.",
        "Gently stir in the tofu and simmer for another 4–5 minutes until heated through. Scatter over the spring onion and serve hot in the pot."
      ]
    },
    "tip": {
      "zh": "泡菜本身的鹹度各有不同；先試味再調整辣椒醬或豉油。想保留豆腐形狀，加入後宜輕手拌動。",
      "en": "Kimchi varies in saltiness, so taste the broth before adding any extra seasoning. Stir gently after adding the tofu to help it keep its shape."
    }
  },
  {
    "id": "new-kimchi-fried-rice",
    "name": {
      "zh": "韓式泡菜炒飯",
      "en": "Kimchi Fried Rice with Egg"
    },
    "category": "egg",
    "role": "main",
    "cuisine": "international",
    "country": "korea",
    "premium": false,
    "protein": "other",
    "description": {
      "zh": "酸香泡菜與粒粒分明的飯同炒，配上炒蛋，做成快捷惹味的韓式家常主食。",
      "en": "Tangy kimchi is stir-fried with separate grains of rice and egg for a quick, savoury Korean-style home-cooked main."
    },
    "baseServings": 2,
    "cost": 35,
    "time": 20,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "冷飯",
          "en": "Cooked rice"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "韓式泡菜（瀝乾）",
          "en": "Kimchi, drained"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋（去殼）",
          "en": "Eggs, without shells"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青葱",
          "en": "Spring onion"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "把冷飯弄散；泡菜瀝乾後切成小塊，洋葱切粒，青葱切段，雞蛋打勻。",
        "用中火燒熱平底鑊，加入一半植物油，倒入蛋液炒至凝固並熟透，盛起備用。",
        "加入餘下植物油，炒香洋葱約 2 分鐘；加入泡菜和砂糖，炒 2 分鐘至泡菜出香。",
        "加入冷飯及生抽，轉大火炒散約 3 分鐘，直至飯熱透、沒有冷硬飯粒。",
        "拌回熟蛋及青葱，淋上麻油，翻炒約 30 秒後即時上碟。"
      ],
      "en": [
        "Break up the cold rice. Drain and finely chop the kimchi, dice the onion, cut the spring onion into short lengths, and beat the eggs.",
        "Heat a frying pan over medium heat. Add half the vegetable oil and scramble the eggs until set and fully cooked; transfer to a plate.",
        "Add the remaining vegetable oil and cook the onion for about 2 minutes until fragrant. Add the kimchi and sugar and stir-fry for 2 minutes.",
        "Add the cold rice and light soy sauce. Increase to high heat and stir-fry for about 3 minutes, breaking up the rice until piping hot with no cold, firm grains.",
        "Return the cooked egg to the pan, add the spring onion and sesame oil, and toss for about 30 seconds before serving immediately."
      ]
    },
    "tip": {
      "zh": "用預先雪凍、較乾身的冷飯較易炒至粒粒分明；泡菜本身已有鹹味，生抽不宜再加多。",
      "en": "Chilled, relatively dry rice gives the best separate-grain texture. Kimchi is already salty, so keep the measured soy sauce modest."
    }
  },
  {
    "id": "new-thai-basil-chicken",
    "name": {
      "zh": "泰式羅勒炒雞",
      "en": "Thai Basil Chicken"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "thailand",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞肉與蒜蓉、辣椒快炒，再拌入香氣濃郁的泰式羅勒；鹹香微甜帶辣，配白飯尤其惹味。",
      "en": "Minced chicken is quickly stir-fried with garlic and chilli, then tossed with fragrant Thai basil. Savoury, lightly sweet and gently spicy, it is especially good with steamed rice."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 20,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "免治雞肉",
          "en": "Ground chicken"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "泰式羅勒葉",
          "en": "Thai basil leaves"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅辣椒",
          "en": "Red chilli"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾蔥",
          "en": "Shallot"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "Oyster sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "魚露",
          "en": "Fish sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "蒜頭剁蓉，紅辣椒切碎，乾蔥切薄片；泰式羅勒摘葉並洗淨、抹乾。",
        "將生抽、蠔油、魚露和砂糖拌勻備用。",
        "炒鑊以中大火燒熱，加入植物油；放入蒜蓉和辣椒炒約 20 秒至聞到香味，再加入乾蔥炒 1 分鐘。",
        "加入免治雞肉，炒散並炒約 5–7 分鐘，直至肉碎全熟、沒有粉紅色。",
        "倒入調好的醬汁拌炒約 30 秒，加入泰式羅勒葉快炒至剛軟身便熄火，趁熱享用。"
      ],
      "en": [
        "Finely chop the garlic and red chilli, thinly slice the shallot, and pick, wash and thoroughly dry the Thai basil leaves.",
        "Stir together the light soy sauce, oyster sauce, fish sauce and sugar; set aside.",
        "Heat a wok over medium-high heat and add the vegetable oil. Stir-fry the garlic and chilli for about 20 seconds until fragrant, then add the shallot and cook for 1 minute.",
        "Add the ground chicken. Break it up and stir-fry for 5–7 minutes, until fully cooked with no pink remaining.",
        "Pour in the sauce mixture and stir-fry for about 30 seconds. Add the Thai basil and toss just until wilted, then turn off the heat and serve hot."
      ]
    },
    "tip": {
      "zh": "羅勒葉要在最後才加入並短炒，香氣會更突出；雞肉務必炒至全熟。",
      "en": "Add the basil right at the end and stir-fry it only briefly to preserve its aroma. Make sure the chicken is thoroughly cooked."
    }
  },
  {
    "id": "new-thai-red-curry-shrimp",
    "name": {
      "zh": "泰式紅咖喱蝦",
      "en": "Thai Red Curry Shrimp"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "international",
    "country": "thailand",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "鮮甜蝦仁在香濃椰奶紅咖喱中快煮，配上洋蔥和甜椒，帶微辣、鹹香與青檸清香。",
      "en": "Sweet shrimp are quickly simmered in creamy coconut red curry with onion and bell pepper, balancing gentle heat, savoury depth and a bright touch of lime."
    },
    "baseServings": 2,
    "cost": 78,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "生蝦仁（去殼去腸）",
          "en": "raw peeled and deveined shrimp"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "椰奶",
          "en": "coconut milk"
        },
        "qty": 250,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紅甜椒",
          "en": "red bell pepper"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "泰式紅咖喱醬",
          "en": "Thai red curry paste"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "魚露",
          "en": "fish sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "黃糖",
          "en": "brown sugar"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中性植物油",
          "en": "neutral vegetable oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "青檸汁",
          "en": "lime juice"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "用廚房紙抹乾蝦仁；甜椒去籽切條，洋蔥切薄片。",
        "炒鍋以中火燒熱植物油，加入紅咖喱醬炒約 1 分鐘至香氣散出。",
        "倒入椰奶拌勻，煮至微滾，加入洋蔥和甜椒煮 4 分鐘至稍軟。",
        "加入蝦仁、魚露和黃糖，輕輕翻拌並煮約 3–4 分鐘，至蝦仁變不透明、完全熟透。",
        "熄火後拌入青檸汁，試味；趁熱分成兩份享用。"
      ],
      "en": [
        "Pat the shrimp dry with kitchen paper; remove the pepper seeds and cut it into strips, then thinly slice the onion.",
        "Heat the vegetable oil in a wok over medium heat. Add the red curry paste and fry for about 1 minute until fragrant.",
        "Pour in the coconut milk and stir to combine. Bring to a gentle simmer, add the onion and pepper, and cook for 4 minutes until slightly softened.",
        "Add the shrimp, fish sauce and brown sugar. Stir gently and cook for about 3–4 minutes, until the shrimp are opaque and cooked through.",
        "Turn off the heat and stir in the lime juice. Taste, then divide into two portions and serve hot."
      ]
    },
    "tip": {
      "zh": "紅咖喱醬鹹度和辣度各有不同；先用 35 克調味，魚露可按口味略減。蝦仁一變不透明便要留意，避免煮得過老。",
      "en": "Red curry pastes vary in saltiness and heat. Start with the measured 35 g and reduce the fish sauce to taste; watch the shrimp closely so they do not overcook once opaque."
    }
  },
  {
    "id": "new-pad-thai-chicken",
    "name": {
      "zh": "泰式雞肉炒金邊粉",
      "en": "Chicken Pad Thai"
    },
    "category": "pasta",
    "role": "main",
    "cuisine": "international",
    "country": "thailand",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "爽口金邊粉配嫩雞、蛋和芽菜，以酸甜魚露羅望子汁快炒，帶出泰式街頭炒粉風味。",
      "en": "Tender chicken, egg and crisp bean sprouts are tossed with rice noodles in a tangy-sweet tamarind and fish sauce, capturing the lively flavour of Thai street-style stir-fried noodles."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "乾金邊粉（米粉）",
          "en": "dried rice stick noodles"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞胸肉",
          "en": "chicken breast"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "eggs"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "芽菜",
          "en": "bean sprouts"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "烤花生",
          "en": "roasted peanuts"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "中性食油",
          "en": "neutral cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "魚露",
          "en": "fish sauce"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "羅望子醬",
          "en": "tamarind paste"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青檸汁",
          "en": "lime juice"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "金邊粉按包裝指示用暖水浸至柔軟但仍有韌度，瀝乾；雞胸肉切薄片，蒜頭切碎，雞蛋打勻。",
        "將魚露、羅望子醬、砂糖和青檸汁拌勻成醬汁。",
        "炒鑊以中大火燒熱，加入食油和蒜蓉炒香，放入雞肉炒至熟透、中心不再呈粉紅色。",
        "把雞肉推到鑊邊，倒入蛋液炒至半凝固，再加入瀝乾的金邊粉和醬汁，快速翻炒至粉條均勻吸收醬汁。",
        "加入芽菜和花生再炒約一分鐘，至芽菜仍爽脆、食材熱透後即上碟。"
      ],
      "en": [
        "Soak the rice noodles in warm water according to the packet directions until pliable but still springy, then drain. Thinly slice the chicken, mince the garlic and beat the eggs.",
        "Stir together the fish sauce, tamarind paste, sugar and lime juice to make the sauce.",
        "Heat the oil in a wok over medium-high heat. Fry the garlic until fragrant, add the chicken and stir-fry until fully cooked with no pink remaining in the centre.",
        "Push the chicken to the side of the wok. Pour in the eggs and scramble until partly set, then add the drained noodles and sauce. Toss quickly until the noodles are evenly coated.",
        "Add the bean sprouts and peanuts and stir-fry for about one minute, until the sprouts are still crisp and everything is piping hot. Serve immediately."
      ]
    },
    "tip": {
      "zh": "金邊粉浸到剛柔軟便要瀝乾，炒時才不易糊爛；若魚露味道較鹹，可按口味略減用量，但勿額外加未量度的調味料。",
      "en": "Drain the noodles as soon as they are just pliable so they do not turn mushy in the wok. Fish sauces vary in saltiness, so adjust the measured amount to taste rather than adding unmeasured seasoning."
    }
  },
  {
    "id": "new-lemongrass-pork",
    "name": {
      "zh": "越式香茅豬扒",
      "en": "Vietnamese Lemongrass Pork"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "vietnam",
    "premium": false,
    "protein": "pork",
    "description": {
      "zh": "豬扒以香茅、蒜蓉和魚露醃香，煎至外層微焦、肉質多汁，帶有越式鹹甜清香。",
      "en": "Pork chops are marinated with lemongrass, garlic and fish sauce, then pan-fried until lightly charred outside and juicy inside, with a savoury-sweet Vietnamese aroma."
    },
    "baseServings": 2,
    "cost": 58,
    "time": 35,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "無骨豬扒",
          "en": "Boneless pork chops"
        },
        "qty": 320,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "香茅（只取嫩白部分）",
          "en": "Lemongrass (tender pale part only)"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭（去皮）",
          "en": "Garlic, peeled"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蔥頭（去皮）",
          "en": "Shallot, peeled"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "魚露",
          "en": "Fish sauce"
        },
        "qty": 18,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "Soy sauce"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "Ground black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "將豬扒抹乾；香茅、蒜頭和紅蔥頭切碎，香茅盡量切幼。",
        "把魚露、豉油、砂糖、黑胡椒、切碎香料及食油中的5毫升拌勻，加入豬扒，兩面沾勻後醃20分鐘。",
        "取出豬扒，輕輕抹走表面過多的香料碎，保留醃汁；平底鑊以中火燒熱，加入餘下10毫升食油。",
        "放入豬扒，每面煎約3至4分鐘，按厚薄調整；煎至中心溫度達63°C，取出靜置至少3分鐘。",
        "將預留醃汁倒入鑊中煮滾並煮約1分鐘至略為收濃，淋在豬扒上即成。"
      ],
      "en": [
        "Pat the pork chops dry. Finely chop the lemongrass, garlic and shallot, chopping the lemongrass especially finely.",
        "Mix the fish sauce, soy sauce, sugar, black pepper, chopped aromatics and 5 ml of the oil. Add the pork chops and coat both sides; marinate for 20 minutes.",
        "Lift out the chops and gently wipe off excess chopped aromatics, reserving the marinade. Heat a frying pan over medium heat and add the remaining 10 ml of oil.",
        "Add the pork chops and fry for about 3–4 minutes per side, adjusting for thickness. Cook until the centre reaches 63°C, then remove and rest for at least 3 minutes.",
        "Pour the reserved marinade into the pan, bring it to a boil and simmer for about 1 minute until slightly reduced. Spoon it over the pork chops to serve."
      ]
    },
    "tip": {
      "zh": "香茅要切得幼細，醃料才容易附着；煎時避免大火，以免砂糖和香茅碎過快焦黑。",
      "en": "Chop the lemongrass finely so the marinade clings well. Avoid high heat while frying, as the sugar and lemongrass can burn quickly."
    }
  },
  {
    "id": "new-vietnamese-caramel-fish",
    "name": {
      "zh": "越式焦糖燒魚",
      "en": "Vietnamese Caramelized Fish"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "international",
    "country": "vietnam",
    "premium": false,
    "protein": "seafood",
    "description": {
      "zh": "魚柳以焦糖、魚露和醬油燒煮，醬汁鹹甜濃亮，帶有越南家常菜的樸實風味；配白飯尤其合適。",
      "en": "Fish fillets are gently braised in a glossy caramel, fish sauce and soy sauce glaze. The savory-sweet Vietnamese home-style flavors are especially good with steamed rice."
    },
    "baseServings": 2,
    "cost": 75,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "白肉魚柳",
          "en": "white fish fillets"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "granulated sugar"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "魚露",
          "en": "fish sauce"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "cooking oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "黑胡椒碎",
          "en": "ground black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "魚柳抹乾，切成約 5 厘米大件；洋蔥切絲，蒜頭和薑切碎。",
        "將魚露、豉油和黑胡椒拌勻，均勻淋在魚柳上，醃 10 分鐘。",
        "用平底鍋以中火加熱食油，加入洋蔥、蒜頭和薑炒 2 分鐘至香軟，盛起備用。",
        "原鍋加入砂糖，以中小火煮至融化並呈琥珀色，約 2 分鐘；留意不要燒焦。",
        "小心加入醃魚汁及 60 毫升水，攪拌至焦糖溶開。放入魚柳和炒好的洋蔥等，轉小火加蓋燒 8–10 分鐘，中途輕輕翻面一次，直至魚肉熟透並易於剝開。",
        "揭蓋以中火收汁 1–2 分鐘，輕輕翻動魚柳讓表面裹上濃亮醬汁，即可上碟。"
      ],
      "en": [
        "Pat the fish dry and cut into pieces about 5 cm across. Slice the onion and finely chop the garlic and ginger.",
        "Mix the fish sauce, soy sauce and black pepper, pour evenly over the fish, and marinate for 10 minutes.",
        "Heat the cooking oil in a frying pan over medium heat. Stir-fry the onion, garlic and ginger for 2 minutes until fragrant and softened, then set aside.",
        "Add the sugar to the same pan and cook over medium-low heat until melted and amber, about 2 minutes; do not let it burn.",
        "Carefully add the marinade and 60 ml water, stirring until the caramel dissolves. Add the fish and cooked onion mixture. Cover and braise over low heat for 8–10 minutes, turning the fish gently once, until opaque and easily flaked.",
        "Uncover and simmer over medium heat for 1–2 minutes to reduce the sauce. Gently turn the fish to coat it in the glossy glaze, then serve."
      ]
    },
    "tip": {
      "zh": "焦糖煮至琥珀色便要加入液體，顏色太深會帶苦味；加液體時小心蒸氣和濺油。魚柳易碎，燒煮期間以輕輕翻面代替頻繁攪拌。",
      "en": "Add the liquid as soon as the caramel turns amber; cooking it darker can make it bitter, and take care of the hot steam and splatter. Fish flakes easily, so turn it gently rather than stirring often."
    }
  },
  {
    "id": "new-beef-tacos",
    "name": {
      "zh": "墨西哥牛肉玉米餅",
      "en": "Mexican Beef Tacos"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "mexico",
    "premium": false,
    "protein": "beef",
    "description": {
      "zh": "以孜然和辣椒粉炒香牛肉，配上爽脆蔬菜及暖熱玉米餅，酸香惹味而不難做。",
      "en": "Beef seasoned with cumin and chilli powder is served in warm corn tortillas with crisp vegetables for a bright, savoury taco meal."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "免治牛肉",
          "en": "Ground beef"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "玉米餅",
          "en": "Corn tortillas"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "Tomato"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "生菜",
          "en": "Lettuce"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青檸汁",
          "en": "Lime juice"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "孜然粉",
          "en": "Ground cumin"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "辣椒粉",
          "en": "Chilli powder"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "Ground black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥切粒，番茄切粒，生菜切幼絲，備用。",
        "中火燒熱平底鑊，加入植物油和洋蔥炒約 2 分鐘至軟身。",
        "加入免治牛肉，以鍋鏟炒散；加入孜然粉、辣椒粉、鹽和黑胡椒粉，炒至牛肉完全熟透、沒有粉紅色，約 6–8 分鐘。",
        "將牛肉盛起，抹淨平底鑊；玉米餅逐塊以中火每面加熱約 30 秒至暖軟。",
        "把牛肉分放在玉米餅上，加入番茄和生菜，淋上青檸汁，趁暖享用。"
      ],
      "en": [
        "Dice the onion and tomato, and finely shred the lettuce. Set aside.",
        "Heat the vegetable oil in a frying pan over medium heat. Add the onion and cook for about 2 minutes until softened.",
        "Add the ground beef and break it up with a spatula. Stir in the cumin, chilli powder, salt and black pepper; cook for 6–8 minutes until the beef is fully cooked with no pink remaining.",
        "Transfer the beef to a plate and wipe the pan clean. Warm the corn tortillas one at a time over medium heat for about 30 seconds per side, until soft and heated through.",
        "Divide the beef among the tortillas, top with the tomato and lettuce, drizzle with lime juice and serve warm."
      ]
    },
    "tip": {
      "zh": "牛肉炒至剛熟便可，避免炒得太乾；玉米餅加熱後立即包餡，口感較柔軟。",
      "en": "Cook the beef just until done to keep it juicy. Fill the tortillas soon after warming so they stay soft and pliable."
    }
  },
  {
    "id": "new-chicken-fajitas",
    "name": {
      "zh": "墨西哥雞肉彩椒",
      "en": "Chicken Fajitas"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "mexico",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞肉配上爽甜彩椒和洋蔥，以孜然及紅椒粉炒香，再用青檸提味；配暖暖的薄餅，簡單又有墨西哥風味。",
      "en": "Tender chicken is tossed with sweet peppers and onion, fragrant cumin and paprika, then brightened with lime. Serve with warm tortillas for an easy Mexican-inspired meal."
    },
    "baseServings": 2,
    "cost": 65,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮雞胸肉",
          "en": "skinless chicken breast"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅、黃燈籠椒",
          "en": "red and yellow bell peppers"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "小麥薄餅",
          "en": "flour tortillas"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅椒粉",
          "en": "paprika"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "孜然粉",
          "en": "ground cumin"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "ground black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青檸汁",
          "en": "lime juice"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞胸肉逆紋切成約 1 厘米粗條；彩椒去籽切條，洋蔥切粗絲。",
        "將雞肉與植物油、鹽、紅椒粉、孜然粉及黑胡椒拌勻，醃 10 分鐘；切過生雞肉後清洗雙手及砧板。",
        "燒熱平底鍋，以中大火將雞肉煎炒約 5–7 分鐘至熟透，中心溫度達 74°C；盛起備用。",
        "用同一鍋炒香洋蔥約 2 分鐘，加入彩椒炒 3–4 分鐘至稍軟但仍爽口；放回雞肉拌炒 1 分鐘，確認全碟熱透後熄火，拌入青檸汁。",
        "按薄餅包裝指示加熱小麥薄餅，與雞肉彩椒趁熱同上。"
      ],
      "en": [
        "Slice the chicken breast across the grain into strips about 1 cm thick. Deseed and slice the peppers, then cut the onion into thick strips.",
        "Toss the chicken with the vegetable oil, salt, paprika, cumin and black pepper; leave to season for 10 minutes. Wash your hands and the board after handling raw chicken.",
        "Heat a frying pan over medium-high heat and stir-fry the chicken for about 5–7 minutes, until cooked through and the centre reaches 74°C. Transfer to a plate.",
        "In the same pan, cook the onion for about 2 minutes, then add the peppers and stir-fry for 3–4 minutes until slightly softened but still crisp. Return the chicken and toss for 1 minute until piping hot throughout; turn off the heat and stir in the lime juice.",
        "Warm the flour tortillas according to the package directions and serve hot with the chicken and peppers."
      ]
    },
    "tip": {
      "zh": "彩椒不要炒得太久，保留少許爽脆口感更能突出雞肉的香料味；想包着吃，可把雞肉和彩椒放在薄餅中央捲起。",
      "en": "Avoid overcooking the peppers so they retain a little bite and balance the spiced chicken. For handheld fajitas, spoon the filling down the centre of each tortilla and roll it up."
    }
  },
  {
    "id": "new-bean-enchiladas",
    "name": {
      "zh": "墨西哥豆蓉芝士焗卷",
      "en": "Mexican Bean and Cheese Enchiladas"
    },
    "category": "vegetable",
    "role": "main",
    "cuisine": "international",
    "country": "mexico",
    "premium": false,
    "protein": "other",
    "description": {
      "zh": "以香濃豆蓉和車打芝士作餡，捲入粟米薄餅後淋上自製番茄醬焗香；微辣惹味，適合作兩人主菜。",
      "en": "Hearty mashed beans and cheddar are rolled in corn tortillas, covered with a simple tomato sauce and baked until bubbling. Gently spiced and satisfying as a main for two."
    },
    "baseServings": 2,
    "cost": 58,
    "time": 35,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "罐裝黑豆（瀝乾）",
          "en": "canned black beans, drained"
        },
        "qty": 240,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "粟米薄餅",
          "en": "corn tortillas"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "車打芝士",
          "en": "cheddar cheese"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "罐裝切粒番茄",
          "en": "canned chopped tomatoes"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "孜然粉",
          "en": "ground cumin"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅椒粉",
          "en": "paprika"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "焗爐預熱至 200°C。洋蔥切粒、蒜頭剁蓉；黑豆瀝乾，車打芝士刨碎，分成約 20 克作餡、其餘作面層。",
        "平底鍋以中火加植物油，炒香洋蔥和蒜蓉約 3 分鐘；加入罐裝番茄、紅椒粉和鹽，煮滾後轉細火煮約 8 分鐘成濃番茄醬。",
        "將黑豆放入碗中壓成粗蓉，拌入孜然粉及約 20 克車打芝士。粟米薄餅逐片放入乾鍋，每面加熱約 15 秒至柔軟，方便捲起。",
        "在焗盤底抹上少量番茄醬。把豆蓉平均分成四份，逐份放在薄餅中央，捲起後開口向下排入焗盤；淋上餘下番茄醬，撒上剩餘芝士。",
        "放入焗爐焗約 12–15 分鐘，至芝士融化並呈金黃色、醬汁冒泡即可。稍放 2 分鐘後分碟享用。"
      ],
      "en": [
        "Preheat the oven to 200°C. Dice the onion and finely chop the garlic; drain the black beans and grate the cheddar, setting aside about 20 g for the filling and the rest for the topping.",
        "Heat the vegetable oil in a frying pan over medium heat. Cook the onion and garlic for about 3 minutes until fragrant; add the canned tomatoes, paprika and salt. Bring to a simmer, then cook gently for about 8 minutes until thickened into a sauce.",
        "Coarsely mash the black beans in a bowl and mix in the ground cumin and about 20 g of cheddar. Warm the corn tortillas one at a time in a dry pan for about 15 seconds per side, until pliable enough to roll.",
        "Spread a little tomato sauce over the base of a baking dish. Divide the bean mixture into four portions, place one in the centre of each tortilla and roll it up. Arrange seam-side down in the dish; pour over the remaining tomato sauce and sprinkle with the remaining cheddar.",
        "Bake for about 12–15 minutes, until the cheese is melted and golden and the sauce is bubbling. Rest for 2 minutes before serving."
      ]
    },
    "tip": {
      "zh": "粟米薄餅先逐片加熱至柔軟，可減少捲起時裂開；焗至芝士剛融化便可，避免薄餅變乾。",
      "en": "Warming each corn tortilla until pliable helps prevent cracking as you roll it. Bake just until the cheese melts so the tortillas do not dry out."
    }
  },
  {
    "id": "new-indian-butter-chicken",
    "name": {
      "zh": "印度奶油雞",
      "en": "Indian Butter Chicken"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "india",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "雞肉先以乳酪醃香，再放進番茄忌廉醬慢煮，成品香濃柔滑，帶有溫和印度香料味。",
      "en": "Chicken is marinated in yogurt, then simmered in a silky tomato-and-cream sauce with warm Indian spices."
    },
    "baseServings": 2,
    "cost": 65,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "去皮去骨雞髀肉",
          "en": "Boneless skinless chicken thighs"
        },
        "qty": 320,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋葱",
          "en": "Onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "罐裝切碎番茄",
          "en": "Canned chopped tomatoes"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "原味無糖乳酪",
          "en": "Plain unsweetened yogurt"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "淡忌廉",
          "en": "Light cream"
        },
        "qty": 50,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "牛油",
          "en": "Butter"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅椒粉",
          "en": "Paprika"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "印度綜合香料粉",
          "en": "Garam masala"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞髀肉切成約 3 厘米小塊。拌入乳酪、紅椒粉及 1 克鹽，醃 15 分鐘；洋葱切粒，蒜頭和薑剁碎。",
        "平底鍋以中火燒熱 5 毫升植物油，分批煎雞肉至表面金黃，取出備用；不必煎至全熟。",
        "原鍋加入餘下 5 毫升植物油及牛油，炒香洋葱約 4 分鐘，加入蒜蓉和薑蓉炒 30 秒。倒入切碎番茄及餘下 3 克鹽，煮沸後轉小火煮 5 分鐘。",
        "把雞肉連同肉汁放回鍋中，拌勻後蓋上，以小火煮約 10 分鐘，直至雞肉中心達 74°C 並熟透。",
        "拌入淡忌廉及印度綜合香料粉，以小火煮 1 至 2 分鐘至醬汁順滑；試味後即上桌。"
      ],
      "en": [
        "Cut the chicken thighs into roughly 3 cm pieces. Mix with the yogurt, paprika and 1 g salt; marinate for 15 minutes. Dice the onion and finely chop the garlic and ginger.",
        "Heat 5 ml vegetable oil in a pan over medium heat. Sear the chicken in batches until golden on the outside, then set aside; it does not need to be fully cooked yet.",
        "Add the remaining 5 ml oil and the butter to the pan. Cook the onion for about 4 minutes until softened, then stir in the garlic and ginger for 30 seconds. Add the chopped tomatoes and remaining 3 g salt. Bring to a boil, then simmer gently for 5 minutes.",
        "Return the chicken and any juices to the pan and stir to coat. Cover and simmer gently for about 10 minutes, until the chicken reaches 74°C at the centre and is fully cooked.",
        "Stir in the cream and garam masala and simmer gently for 1–2 minutes, until the sauce is smooth. Taste and serve."
      ]
    },
    "tip": {
      "zh": "煎雞肉時分批下鍋，避免鍋內太擠而出水；最後加入忌廉後只需輕輕加熱，醬汁會更柔滑。",
      "en": "Sear the chicken in batches so the pan stays hot and the meat browns instead of steaming. After adding the cream, heat gently to keep the sauce silky."
    }
  },
  {
    "id": "new-chana-masala",
    "name": {
      "zh": "印度香料鷹嘴豆",
      "en": "Indian Chana Masala"
    },
    "category": "vegetable",
    "role": "main",
    "cuisine": "international",
    "country": "india",
    "premium": false,
    "protein": "other",
    "description": {
      "zh": "以鷹嘴豆燉煮洋蔥、番茄和印度香料，做成濃郁帶微酸香氣的家常咖喱；配飯或烤餅同吃皆宜。",
      "en": "Chickpeas simmered with onion, tomato and Indian spices make a hearty, gently tangy home-style curry, delicious with rice or flatbread."
    },
    "baseServings": 2,
    "cost": 35,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "熟鷹嘴豆（瀝乾）",
          "en": "Cooked chickpeas, drained"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "罐裝番茄碎（連汁）",
          "en": "Canned chopped tomatoes with juice"
        },
        "qty": 240,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮薑",
          "en": "Fresh ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬汁",
          "en": "Lemon juice"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "咖喱粉",
          "en": "Curry powder"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "孜然粉",
          "en": "Ground cumin"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "印度綜合香料（Garam masala）",
          "en": "Garam masala"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥切碎；蒜頭和薑剁成蓉。鷹嘴豆瀝乾備用，保留番茄罐頭內的汁液。",
        "用中火燒熱油，加入洋蔥炒約 6 分鐘至軟身並略帶金黃色。",
        "加入蒜蓉和薑蓉炒 1 分鐘，拌入咖喱粉及孜然粉炒約 30 秒，炒出香氣。",
        "倒入番茄碎及汁液，加入鹽，煮 7 至 8 分鐘並間中攪拌，直至番茄軟爛、醬汁稍為收濃。",
        "加入鷹嘴豆拌勻，蓋上鍋蓋以小火煮 8 分鐘；拌入印度綜合香料及檸檬汁，再煮 1 分鐘即可。"
      ],
      "en": [
        "Finely chop the onion and mince the garlic and ginger. Drain the chickpeas and reserve the juice from the canned tomatoes.",
        "Heat the oil in a pan over medium heat. Add the onion and cook for about 6 minutes, until softened and lightly golden.",
        "Add the garlic and ginger and cook for 1 minute. Stir in the curry powder and ground cumin and toast for about 30 seconds, until fragrant.",
        "Add the chopped tomatoes and their juice, along with the salt. Simmer for 7–8 minutes, stirring occasionally, until the tomatoes break down and the sauce thickens slightly.",
        "Stir in the chickpeas, cover and simmer over low heat for 8 minutes. Mix in the garam masala and lemon juice, cook for 1 more minute, then serve."
      ]
    },
    "tip": {
      "zh": "想要更濃稠的咖喱，可在加入鷹嘴豆前用匙背壓碎少量番茄；檸檬汁最後加入，香氣會更清新。",
      "en": "For a thicker curry, crush some of the softened tomato with the back of a spoon before adding the chickpeas. Stir in the lemon juice at the end to keep its flavour bright."
    }
  },
  {
    "id": "new-lamb-rogan-josh",
    "name": {
      "zh": "印度紅咖喱羊肉",
      "en": "Lamb Rogan Josh"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "india",
    "premium": false,
    "protein": "lamb",
    "description": {
      "zh": "羊肉以洋蔥、香料、番茄和乳酪慢燴，煮至軟腍入味；辣椒粉帶出紅亮色澤，風味香暖濃郁。",
      "en": "Lamb is gently braised with onion, spices, tomato and yogurt until tender. Chili powder gives the sauce its rich red colour and warming flavour."
    },
    "baseServings": 2,
    "cost": 105,
    "time": 90,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "羊肉（切約3厘米粒）",
          "en": "Lamb, cut into 3 cm cubes"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥（切碎）",
          "en": "Onion, finely chopped"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄（切粒）",
          "en": "Tomato, diced"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "原味乳酪",
          "en": "Plain yogurt"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑（磨蓉）",
          "en": "Ginger, grated"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭（磨蓉）",
          "en": "Garlic, grated"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "羊肉湯",
          "en": "Lamb stock"
        },
        "qty": 200,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "孜然粉",
          "en": "Ground cumin"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "辣椒粉",
          "en": "Chili powder"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "印度綜合香料粉（Garam masala）",
          "en": "Garam masala"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "羊肉用廚房紙印乾。厚底鍋以中火燒熱植物油，加入洋蔥炒約8分鐘至金黃軟身。",
        "加入薑蓉、蒜蓉、孜然粉和辣椒粉，炒約30秒至香；放入羊肉和鹽，翻炒至表面轉色。",
        "將鍋離火，分兩次拌入乳酪；加入番茄及羊肉湯，攪勻後煮至微滾。",
        "蓋上鍋蓋，以最小火慢燴約65分鐘，中途每15分鐘攪拌一次；若鍋底開始乾，可再加少量湯，但不要讓醬汁煮乾。",
        "確認羊肉已完全熟透並軟腍，拌入印度綜合香料粉，再以小火煮5分鐘即可。"
      ],
      "en": [
        "Pat the lamb dry with kitchen paper. Heat the vegetable oil in a heavy-based pot over medium heat and cook the onion for about 8 minutes, until golden and soft.",
        "Add the ginger, garlic, ground cumin and chili powder; stir-fry for about 30 seconds until fragrant. Add the lamb and salt, and cook until the outside changes colour.",
        "Remove the pot from the heat and stir in the yogurt in two additions. Add the tomato and lamb stock, mix well, and bring to a gentle simmer.",
        "Cover and braise over very low heat for about 65 minutes, stirring every 15 minutes. If the pot starts to dry out, add a little more stock; do not let the sauce cook dry.",
        "Check that the lamb is fully cooked and tender. Stir in the garam masala and simmer gently for 5 more minutes before serving."
      ]
    },
    "tip": {
      "zh": "乳酪宜先拌勻並分次加入，加入時離火可減少油水分離；慢火燴煮能令羊肉軟腍、香料味融合。",
      "en": "Whisk the yogurt smooth and add it gradually off the heat to help prevent curdling. A gentle, slow braise makes the lamb tender and lets the spices meld into the sauce."
    }
  },
  {
    "id": "new-chicken-paella",
    "name": {
      "zh": "西班牙雞肉海鮮飯",
      "en": "Spanish Chicken Paella"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "spain",
    "premium": false,
    "protein": "chicken",
    "description": {
      "zh": "以雞肉、鮮蝦和青口同煮西班牙短粒米，米粒吸收雞湯與紅椒粉香氣，底層略帶焦香，是豐盛的家常海鮮飯。",
      "en": "Spanish short-grain rice cooks with chicken, prawns and mussels, absorbing savoury stock and paprika for a hearty paella with a lightly crisp, toasted base."
    },
    "baseServings": 2,
    "cost": 85,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "西班牙短粒米",
          "en": "Spanish short-grain rice"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "去骨雞髀肉",
          "en": "boneless chicken thigh"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "去殼生蝦仁",
          "en": "peeled raw prawns"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "熟青口肉",
          "en": "cooked mussel meat"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅甜椒",
          "en": "red bell pepper"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "tomato"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青豆",
          "en": "green peas"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "雞湯",
          "en": "chicken stock"
        },
        "qty": 350,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紅椒粉",
          "en": "paprika"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞髀肉切成約 2 厘米小塊；紅甜椒切粒，番茄切丁。蝦仁解凍並抹乾，熟青口肉瀝乾。",
        "用 24–26 厘米平底鍋以中火燒熱橄欖油，放入雞肉煎約 4 分鐘至表面金黃，盛起備用；雞肉稍後會再煮熟。",
        "原鍋加入甜椒和番茄炒約 3 分鐘至軟身，拌入紅椒粉和米炒 1 分鐘，讓米粒均勻沾上油和香料。",
        "倒入雞湯並加入鹽，拌勻後把雞肉鋪回鍋內。煮至微滾後轉小火，不再攪拌，煮約 12 分鐘。",
        "把蝦仁、青口肉和青豆均勻放在米面，續煮約 6–8 分鐘至蝦仁全熟、雞肉熟透及米粒吸收大部分湯汁。熄火加蓋焗 5 分鐘；底層略脆即可上桌。"
      ],
      "en": [
        "Cut the chicken thigh into roughly 2 cm pieces. Dice the red pepper and tomato. Thaw and pat dry the prawns, and drain the cooked mussel meat.",
        "Heat the olive oil in a 24–26 cm frying pan over medium heat. Brown the chicken for about 4 minutes, then set it aside; it will finish cooking later.",
        "In the same pan, cook the pepper and tomato for about 3 minutes until softened. Stir in the paprika and rice and toast for 1 minute, coating the grains evenly.",
        "Pour in the chicken stock and add the salt; stir to combine, then return the chicken to the pan. Bring to a gentle boil, reduce to low, and cook without stirring for about 12 minutes.",
        "Arrange the prawns, mussel meat and peas over the rice. Cook for another 6–8 minutes, until the prawns are fully cooked, the chicken is cooked through and most of the stock is absorbed. Turn off the heat, cover and rest for 5 minutes; serve when the bottom is lightly crisp."
      ]
    },
    "tip": {
      "zh": "米飯開始煮後不要攪拌，較容易形成西班牙海鮮飯底層香脆的 socarrat；如雞湯本身較鹹，可按口味減少鹽。",
      "en": "Once the rice starts simmering, avoid stirring so a lightly crisp socarrat can form underneath. If your stock is salty, reduce the added salt to taste."
    }
  },
  {
    "id": "new-greek-lamb-kofta",
    "name": {
      "zh": "希臘香草羊肉丸",
      "en": "Greek Lamb Kofta"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "greece",
    "premium": false,
    "protein": "lamb",
    "description": {
      "zh": "以羊肉碎拌入希臘常用的牛至、蒜蓉和香芹，煎成外香內嫩的香草羊肉丸，配飯或沙律都合適。",
      "en": "Lamb mince is mixed with oregano, garlic and parsley, then pan-fried into aromatic kofta with a savoury crust and tender centre. Serve with rice or salad."
    },
    "baseServings": 2,
    "cost": 85,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "羊肉碎",
          "en": "Ground lamb"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮香芹",
          "en": "Fresh parsley"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麵包糠",
          "en": "Breadcrumbs"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "Egg"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "乾牛至",
          "en": "Dried oregano"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "孜然粉",
          "en": "Ground cumin"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "Ground black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥、蒜頭和香芹切碎。",
        "將羊肉碎、洋蔥、蒜頭、香芹、麵包糠和雞蛋放入大碗，加入牛至、孜然粉、鹽和黑胡椒粉，拌勻至材料黏合。",
        "把肉餡分成 8 份，搓成約 5 厘米長的橢圓形肉丸；放入雪櫃冷藏 10 分鐘，令肉丸較易定形。",
        "平底鑊以中火燒熱橄欖油，分批放入肉丸，每面煎約 3 至 4 分鐘，間中翻動，直至表面金黃、中心完全熟透；如有食物溫度計，中心應達 71°C。",
        "熄火後稍放 2 分鐘，趁熱上碟享用。"
      ],
      "en": [
        "Finely chop the onion, garlic and parsley.",
        "In a large bowl, combine the ground lamb, onion, garlic, parsley, breadcrumbs and egg. Add the oregano, cumin, salt and black pepper, and mix until the mixture holds together.",
        "Divide the mixture into 8 portions and shape each into an oval about 5 cm long. Refrigerate for 10 minutes to help the kofta hold their shape.",
        "Heat the olive oil in a frying pan over medium heat. Cook the kofta in batches for about 3–4 minutes per side, turning occasionally, until browned and cooked through; if using a food thermometer, the centre should reach 71°C.",
        "Turn off the heat, rest for 2 minutes, and serve hot."
      ]
    },
    "tip": {
      "zh": "拌肉餡時只需拌至均勻黏合，避免過度搓揉，口感會更嫩；分批煎可避免肉丸出水而難以煎香。",
      "en": "Mix only until the lamb mixture comes together to keep the kofta tender. Fry in batches so the pan stays hot and the kofta brown instead of steaming."
    }
  },
  {
    "id": "new-wagyu-sukiyaki",
    "name": {
      "zh": "日本和牛壽喜燒",
      "en": "Japanese Wagyu Sukiyaki"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "japan",
    "premium": true,
    "protein": "beef",
    "description": {
      "zh": "以薄切日本和牛配娃娃菜、冬菇、豆腐和烏冬，加入甘香醬汁在鍋中慢煮，呈現壽喜燒鹹甜交融的風味。",
      "en": "Thinly sliced Japanese Wagyu simmers with napa cabbage, shiitake mushrooms, tofu and udon in a savoury-sweet sauce for a comforting sukiyaki hot pot."
    },
    "baseServings": 2,
    "cost": 280,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "日本和牛薄片",
          "en": "thinly sliced Japanese Wagyu beef"
        },
        "qty": 220,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "娃娃菜",
          "en": "napa cabbage"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "冬菇",
          "en": "shiitake mushrooms"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "硬豆腐",
          "en": "firm tofu"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "烏冬",
          "en": "udon noodles"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青葱",
          "en": "spring onions"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "豉油",
          "en": "soy sauce"
        },
        "qty": 45,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "味醂",
          "en": "mirin"
        },
        "qty": 45,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "清酒",
          "en": "sake"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中性食油",
          "en": "neutral cooking oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "娃娃菜切成易入口大小，冬菇去蒂切片，豆腐切約 2 厘米厚件，青葱切段；烏冬按包裝指示煮好並瀝乾。",
        "將豉油、味醂、清酒和砂糖拌勻，調成壽喜燒醬汁。",
        "燒熱鍋，下中性食油，放入約一半和牛薄片快速煎至表面轉色，再盛起備用。",
        "把娃娃菜、冬菇、豆腐和青葱放入鍋中，倒入醬汁並以中火煮約 5 分鐘，期間輕輕翻動，讓食材吸收醬汁。",
        "加入烏冬及煎過的和牛，將餘下和牛薄片分批放入鍋中煮至完全熟透、沒有生肉中心；趁熱分到兩個碗中享用。"
      ],
      "en": [
        "Cut the napa cabbage into bite-sized pieces, remove the shiitake stems and slice the caps, cut the tofu into roughly 2 cm-thick pieces, and cut the spring onions into lengths. Cook the udon according to the packet instructions and drain.",
        "Stir together the soy sauce, mirin, sake and sugar to make the sukiyaki sauce.",
        "Heat the neutral oil in a pan. Quickly sear about half the Wagyu slices until the surface changes colour, then transfer them to a plate.",
        "Add the napa cabbage, shiitake mushrooms, tofu and spring onions to the pan. Pour in the sauce and simmer over medium heat for about 5 minutes, gently turning the ingredients so they absorb the sauce.",
        "Add the udon and seared Wagyu. Add the remaining Wagyu slices in batches and cook until fully cooked through with no raw centre. Serve hot in two bowls."
      ]
    },
    "tip": {
      "zh": "和牛油花豐富，先快速煎香一半可令鍋底添上肉香；醬汁可分次加入，避免收得太鹹。",
      "en": "Wagyu is richly marbled, so quickly searing half the beef first adds savoury depth to the pan. Add the sauce gradually to keep the finished dish from becoming too salty."
    }
  },
  {
    "id": "new-french-duck-cherry",
    "name": {
      "zh": "法式香煎鴨胸配櫻桃汁",
      "en": "French Duck Breast with Cherry Sauce"
    },
    "category": "meat",
    "role": "main",
    "cuisine": "international",
    "country": "france",
    "premium": true,
    "protein": "other",
    "description": {
      "zh": "鴨胸以皮面慢煎逼出油脂，煎至金香後配上以紅酒、雞湯和櫻桃煮成的酸甜濃汁，風味豐厚而不膩。",
      "en": "Duck breast is slowly pan-seared skin-side down to render its fat, then served with a rich, tangy-sweet sauce of red wine, chicken stock and cherries."
    },
    "baseServings": 2,
    "cost": 240,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "鴨胸肉（連皮）",
          "en": "Duck breast, skin-on"
        },
        "qty": 360,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "櫻桃（去核）",
          "en": "Pitted cherries"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅葱頭",
          "en": "Shallot"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾紅酒",
          "en": "Dry red wine"
        },
        "qty": 60,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "低鈉雞湯",
          "en": "Low-sodium chicken stock"
        },
        "qty": 100,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽牛油",
          "en": "Unsalted butter"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "意大利黑醋",
          "en": "Balsamic vinegar"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "鴨胸抹乾，在皮面以斜紋輕輕界花，避免切穿肉；兩面均勻灑上鹽和黑胡椒。紅葱頭切碎，櫻桃去核。",
        "把鴨胸皮面向下放入凍的平底鑊，不加油，以中小火煎約8至10分鐘，期間倒走多餘鴨油，煎至皮層金黃酥脆。",
        "翻轉鴨胸，肉面煎約2分鐘；轉入預熱至180°C的焗爐，烤至中心溫度達74°C。取出放在碟上靜置5分鐘。",
        "倒去鑊中多餘油脂，留約5毫升；以中火炒香紅葱頭約1分鐘，加入紅酒和黑醋，煮至液體約減半。",
        "加入雞湯和櫻桃，煮沸後轉中小火煮約5至7分鐘，至櫻桃軟身、醬汁略為濃稠；熄火拌入牛油至融化。",
        "鴨胸逆紋切片，將櫻桃汁淋在旁邊或肉片上，趁熱享用。"
      ],
      "en": [
        "Pat the duck breast dry and lightly score the skin in a crosshatch pattern without cutting into the meat. Season both sides evenly with the salt and black pepper. Finely chop the shallot and pit the cherries.",
        "Place the duck breast skin-side down in a cold frying pan without adding oil. Cook over medium-low heat for 8–10 minutes, pouring off excess rendered fat as needed, until the skin is golden and crisp.",
        "Turn the duck and sear the meat side for about 2 minutes. Transfer to an oven preheated to 180°C and roast until the centre reaches 74°C. Rest on a plate for 5 minutes.",
        "Pour off the excess fat from the pan, leaving about 5 ml. Cook the shallot over medium heat for about 1 minute until fragrant, then add the red wine and balsamic vinegar and reduce by about half.",
        "Add the chicken stock and cherries. Bring to a boil, then simmer over medium-low heat for 5–7 minutes, until the cherries soften and the sauce lightly thickens. Remove from the heat and stir in the butter until melted.",
        "Slice the duck breast against the grain and serve hot with the cherry sauce alongside or spooned over the slices."
      ]
    },
    "tip": {
      "zh": "由凍鑊開始煎皮面，能慢慢逼出鴨油並令鴨皮更酥脆；煎出的鴨油可留作其他用途，勿倒進櫻桃汁中，以免醬汁過膩。",
      "en": "Starting the duck in a cold pan helps render the fat slowly and crisp the skin. Save the rendered fat for another use rather than adding it to the cherry sauce, which could make it greasy."
    }
  },
  {
    "id": "new-portuguese-lobster-rice",
    "name": {
      "zh": "葡式蒜香龍蝦飯",
      "en": "Portuguese Garlic Lobster Rice"
    },
    "category": "seafood",
    "role": "main",
    "cuisine": "international",
    "country": "portugal",
    "premium": true,
    "protein": "seafood",
    "description": {
      "zh": "以蒜香、番茄和白酒煮成帶湯汁的葡式風味米飯，配上鮮甜龍蝦肉；米粒吸收海鮮高湯，香濃而不乾身。",
      "en": "A Portuguese-inspired, brothy rice cooked with garlic, tomato and white wine, then finished with sweet lobster meat. The rice absorbs the seafood stock while staying moist and full of flavour."
    },
    "baseServings": 2,
    "cost": 380,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "龍蝦肉",
          "en": "Lobster meat"
        },
        "qty": 240,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中粒米（生）",
          "en": "Medium-grain rice"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "Tomato"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 70,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅甜椒",
          "en": "Red bell pepper"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "海鮮高湯",
          "en": "Seafood stock"
        },
        "qty": 450,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "白酒",
          "en": "White wine"
        },
        "qty": 60,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅椒粉",
          "en": "Paprika"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "Ground black pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥、番茄和紅甜椒切細粒；蒜頭剁碎。龍蝦肉抹乾，切成約 3 厘米件。把海鮮高湯加熱至微滾後保溫。",
        "以中火燒熱橄欖油，加入洋蔥和紅甜椒炒約 4 分鐘至軟身；加入蒜蓉和紅椒粉炒 30 秒，避免蒜蓉燒焦。",
        "加入番茄炒 3 分鐘至出汁，倒入白酒煮 2 分鐘讓酒氣揮發；加入生米拌炒約 1 分鐘，令米粒沾上醬汁。",
        "分次倒入熱海鮮高湯，加入鹽和黑胡椒，煮滾後轉中小火，不加蓋煮約 12 分鐘；間中輕輕攪拌，保持飯身帶湯汁。",
        "加入龍蝦肉，輕輕拌勻再煮約 4–6 分鐘，至龍蝦肉完全不透明、熟透，米飯軟熟但仍濕潤。試味後即上桌。"
      ],
      "en": [
        "Finely dice the onion, tomato and red bell pepper; mince the garlic. Pat the lobster meat dry and cut it into roughly 3 cm pieces. Bring the seafood stock to a gentle simmer and keep it hot.",
        "Heat the olive oil in a pan over medium heat. Cook the onion and red bell pepper for about 4 minutes until softened. Add the garlic and paprika and stir for 30 seconds, taking care not to burn the garlic.",
        "Add the tomato and cook for 3 minutes until juicy. Pour in the white wine and simmer for 2 minutes to cook off the alcohol. Stir in the uncooked rice and cook for about 1 minute so each grain is coated.",
        "Add the hot seafood stock gradually, along with the salt and black pepper. Bring to a boil, then simmer uncovered over medium-low heat for about 12 minutes, stirring gently from time to time so the rice stays brothy.",
        "Add the lobster meat and fold it in gently. Cook for another 4–6 minutes, until the lobster is fully opaque and cooked through and the rice is tender but still moist. Taste and serve immediately."
      ]
    },
    "tip": {
      "zh": "海鮮高湯宜保持熱，分次加入可令米飯均勻吸味；煮至帶湯汁便即上桌，放久會繼續吸水。若使用已熟龍蝦肉，只需最後加入加熱至滾燙，避免煮過火變韌。",
      "en": "Keep the seafood stock hot and add it gradually so the rice absorbs the flavour evenly. Serve while brothy, as the rice will continue to absorb liquid as it sits. If using cooked lobster meat, add it only at the end and heat until piping hot to avoid making it tough."
    }
  },
  {
    "id": "new-truffle-mushroom-tagliatelle",
    "name": {
      "zh": "意式黑松露野菌寬麵",
      "en": "Italian Black Truffle Mushroom Tagliatelle"
    },
    "category": "pasta",
    "role": "main",
    "cuisine": "international",
    "country": "italy",
    "premium": true,
    "protein": "other",
    "description": {
      "zh": "香煎野菌配濃郁忌廉及帕馬臣芝士，最後拌入黑松露油，令寬麵帶有鮮香菇味與細緻松露香。",
      "en": "Golden sautéed mushrooms meet a silky cream and Parmesan sauce, finished with black truffle oil for an earthy, aromatic tagliatelle."
    },
    "baseServings": 2,
    "cost": 138,
    "time": 25,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "意式寬麵（乾）",
          "en": "dried tagliatelle"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "混合野菌",
          "en": "mixed mushrooms"
        },
        "qty": 220,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾蔥",
          "en": "shallot"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "淡忌廉",
          "en": "light cream"
        },
        "qty": 120,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "帕馬臣芝士",
          "en": "Parmesan cheese"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "黑松露油",
          "en": "black truffle oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "無鹽牛油",
          "en": "unsalted butter"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "按包裝指示將寬麵煮至彈牙，瀝乾並留起約 100 毫升煮麵水。",
        "野菌抹淨切片，乾蔥及蒜頭切碎；帕馬臣芝士磨碎。",
        "平底鑊以中火燒熱橄欖油，加入野菌煎至水分收乾並呈金黃色，約 5 分鐘。",
        "加入牛油、乾蔥及蒜頭炒香，倒入淡忌廉、鹽及黑胡椒，以小火煮 2 分鐘；拌入芝士至醬汁順滑。",
        "加入寬麵及約 60 毫升煮麵水拌勻，按需要逐少加餘下煮麵水調整濃稠度；熄火後拌入黑松露油，趁熱上碟。"
      ],
      "en": [
        "Cook the tagliatelle according to the packet directions until al dente. Drain, reserving about 100 ml of pasta water.",
        "Wipe the mushrooms clean and slice them; finely chop the shallot and garlic, and grate the Parmesan.",
        "Heat the olive oil in a frying pan over medium heat. Sauté the mushrooms until their moisture evaporates and they turn golden, about 5 minutes.",
        "Add the butter, shallot and garlic and cook until fragrant. Pour in the cream, salt and black pepper; simmer gently for 2 minutes, then stir in the Parmesan until smooth.",
        "Add the tagliatelle and about 60 ml of pasta water and toss to coat, adding the rest a little at a time if needed to loosen the sauce. Remove from the heat, mix in the black truffle oil and serve hot."
      ]
    },
    "tip": {
      "zh": "黑松露油香氣易散，記得熄火後才加入；煎菌時不要擠滿鑊面，才能煎出金黃色和濃郁菇香。",
      "en": "Truffle oil loses its aroma with prolonged heat, so stir it in off the heat. Avoid crowding the pan when browning the mushrooms to develop a deeper, savoury flavour."
    }
  },
  {
    "id": "new-salt-pepper-lotus-root",
    "name": {
      "zh": "椒鹽蓮藕片",
      "en": "Salt and Pepper Lotus Root"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "蓮藕薄片煎至外層香脆、內裡爽甜，再以蒜香椒鹽提味，是簡單惹味的家常小菜。",
      "en": "Thin lotus root slices are pan-fried until crisp at the edges and tender-crunchy inside, then tossed with aromatic garlic, salt and pepper for an easy, savoury side."
    },
    "baseServings": 2,
    "cost": 18,
    "time": 25,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "蓮藕",
          "en": "lotus root"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "粟粉",
          "en": "cornstarch"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "spring onion"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "white pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "蓮藕去皮，切成約 3 毫米薄片；蒜頭切碎，蔥切粒。",
        "用廚房紙將蓮藕片表面印乾，均勻拌上粟粉，輕輕抖走多餘粉末。",
        "平底鑊以中火燒熱植物油，分批放入蓮藕片，每面煎約 2–3 分鐘至金黃香脆；取出瀝去多餘油分。",
        "轉小火，用鑊中少量餘油炒香蒜蓉約 20 秒，加入鹽和白胡椒粉拌勻。",
        "蓮藕片回鑊，加入蔥粒快速兜勻約 30 秒，趁熱上碟。"
      ],
      "en": [
        "Peel the lotus root and slice it about 3 mm thick. Finely chop the garlic and slice the spring onion.",
        "Pat the lotus root slices dry with kitchen paper, coat them evenly with cornstarch, and shake off any excess. ",
        "Heat the vegetable oil in a frying pan over medium heat. Pan-fry the slices in batches for 2–3 minutes per side until golden and crisp; drain off excess oil.",
        "Lower the heat and sauté the garlic in a little of the oil remaining in the pan for about 20 seconds. Stir in the salt and white pepper.",
        "Return the lotus root to the pan, add the spring onion, and toss for about 30 seconds. Serve hot."
      ]
    },
    "tip": {
      "zh": "蓮藕片要印乾才容易煎脆；分批煎並留意火力，避免粟粉外層燒焦。",
      "en": "Dry the slices thoroughly for the crispest finish. Fry in batches and keep an eye on the heat so the cornstarch coating does not burn."
    }
  },
  {
    "id": "new-bok-choy-shiitake",
    "name": {
      "zh": "冬菇炒白菜仔",
      "en": "Bok Choy with Shiitake Mushrooms"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "白菜仔爽甜嫩口，配上鮮冬菇和蒜薑快炒，醬香清爽，是簡單易做的家常蔬菜小菜。",
      "en": "Tender, sweet bok choy is quickly stir-fried with fresh shiitake mushrooms, garlic and ginger for a light, savoury home-style side dish."
    },
    "baseServings": 2,
    "cost": 32,
    "time": 18,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "白菜仔",
          "en": "baby bok choy"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鮮冬菇",
          "en": "fresh shiitake mushrooms"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蠔油",
          "en": "oyster sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "白菜仔逐棵洗淨，瀝乾；較大的切半，將菜梗和菜葉分開。",
        "鮮冬菇抹淨後切片；蒜頭切片，薑切幼絲。將生抽、蠔油、砂糖和鹽拌勻備用。",
        "炒鑊以中大火燒熱，加入植物油，放入蒜片和薑絲炒香約 20 秒。",
        "加入冬菇片炒約 2 分鐘至稍軟，再放入白菜梗炒約 1 分鐘。",
        "加入白菜葉和已拌勻的調味汁，快炒約 1 至 2 分鐘至菜葉轉軟、菜梗仍爽脆，立即上碟。"
      ],
      "en": [
        "Wash the bok choy thoroughly and drain. Halve any large pieces, then separate the stems from the leaves.",
        "Wipe the fresh shiitake mushrooms clean and slice them. Slice the garlic and cut the ginger into thin strips. Mix the light soy sauce, oyster sauce, sugar and salt in a small bowl.",
        "Heat a wok over medium-high heat. Add the vegetable oil, then stir-fry the garlic and ginger for about 20 seconds until fragrant.",
        "Add the shiitake and stir-fry for about 2 minutes until slightly softened, then add the bok choy stems and cook for 1 minute.",
        "Add the bok choy leaves and the mixed seasoning. Stir-fry for 1–2 minutes, until the leaves wilt but the stems remain crisp-tender, then serve immediately."
      ]
    },
    "tip": {
      "zh": "白菜仔洗後要充分瀝乾，避免落鑊時出水；菜葉最後才下，快炒即可保持鮮綠和爽口。",
      "en": "Drain the bok choy well after washing to prevent excess moisture in the wok. Add the leaves last and cook briefly to keep them bright and crisp-tender."
    }
  },
  {
    "id": "new-smashed-cucumber",
    "name": {
      "zh": "蒜香醋拌拍青瓜",
      "en": "Smashed Cucumber with Garlic and Vinegar"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "青瓜拍裂後更易吸收蒜香醋汁，口感爽脆清新，是簡單開胃的家常涼拌小菜。",
      "en": "Cracked cucumber pieces soak up a savoury garlic-vinegar dressing while staying crisp and refreshing—an easy, appetising home-style side."
    },
    "baseServings": 2,
    "cost": 15,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "青瓜",
          "en": "cucumber"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "spring onion"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "中國黑醋",
          "en": "Chinese black vinegar"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "青瓜洗淨並抹乾；蒜頭切蓉，蔥切成細粒。",
        "把青瓜放在穩固的砧板上，用刀身平面輕拍至裂開，再切成約 3 厘米長的段。",
        "將黑醋、生抽、麻油、砂糖和鹽拌勻，至砂糖和鹽溶解。",
        "把青瓜、蒜蓉和蔥放入大碗，淋上醋汁，輕輕拌勻。",
        "靜置約 5 分鐘讓青瓜吸味，再拌一次即可上碟。"
      ],
      "en": [
        "Wash and dry the cucumber. Finely chop the garlic and spring onion.",
        "Place the cucumber on a stable cutting board. Gently crack it with the flat side of a knife, keeping your hands clear, then cut it into pieces about 3 cm long.",
        "Mix the black vinegar, light soy sauce, sesame oil, sugar and salt until the sugar and salt dissolve.",
        "Put the cucumber, garlic and spring onion in a large bowl. Pour over the dressing and toss gently.",
        "Leave for about 5 minutes so the cucumber can absorb the flavours, toss once more, and serve."
      ]
    },
    "tip": {
      "zh": "青瓜拍至剛好裂開便可，毋須拍成碎蓉；拌好後盡快食用，口感會更爽脆。",
      "en": "Crack the cucumber just until it splits; avoid crushing it into a pulp. Serve soon after dressing for the best crunch."
    }
  },
  {
    "id": "new-dry-fried-green-beans",
    "name": {
      "zh": "乾煸四季豆",
      "en": "Dry-fried Green Beans"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "四季豆以少量油煸至表面微皺起泡，再配蒜香和少許辣椒快炒，外香內嫩，是惹味的家常配菜。",
      "en": "Green beans are pan-fried until lightly blistered, then quickly tossed with fragrant garlic and a little chilli for a savoury, tender-crisp side dish."
    },
    "baseServings": 2,
    "cost": 20,
    "time": 20,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "四季豆",
          "en": "Green beans"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾紅辣椒",
          "en": "Dried red chilli"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 25,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "糖",
          "en": "Sugar"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "四季豆洗淨，摘去兩端並瀝乾；蒜頭和薑切碎，乾紅辣椒剪成小段。",
        "鑊燒熱後加入植物油，放入四季豆以中大火煸炒約 8–10 分鐘，間中翻動，至表面微皺起泡、熟透但仍帶爽口。",
        "將四季豆推至鑊邊，加入蒜蓉、薑蓉和乾辣椒，快炒約 20 秒至聞到香味。",
        "加入生抽、鹽和糖，與四季豆快速兜勻，再炒約 1 分鐘至調味均勻。",
        "試味後立即上碟，趁熱享用。"
      ],
      "en": [
        "Rinse the green beans, trim off the ends and drain well. Finely chop the garlic and ginger, and snip the dried chilli into small pieces.",
        "Heat the vegetable oil in a wok. Add the green beans and pan-fry over medium-high heat for 8–10 minutes, turning occasionally, until lightly blistered and cooked through but still crisp-tender.",
        "Push the beans to the side of the wok. Add the garlic, ginger and dried chilli, and stir-fry for about 20 seconds until fragrant.",
        "Add the light soy sauce, salt and sugar. Toss quickly to coat the beans evenly, then stir-fry for about 1 minute.",
        "Taste and serve immediately while hot."
      ]
    },
    "tip": {
      "zh": "四季豆下鑊前要瀝乾，否則容易變成焗煮而不易煸出微皺焦香；炒至熟透才上碟。",
      "en": "Drain the beans well before frying so they blister rather than steam, and make sure they are fully cooked before serving."
    }
  },
  {
    "id": "new-tomato-scrambled-egg-side",
    "name": {
      "zh": "番茄炒蛋",
      "en": "Tomato Scrambled Eggs"
    },
    "category": "egg",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "嫩滑雞蛋配上煮至微微出汁的番茄，酸甜開胃，是簡單又家常的中式配菜。",
      "en": "Soft, tender eggs meet juicy tomatoes for a gently sweet-and-tangy Chinese home-style side dish."
    },
    "baseServings": 2,
    "cost": 18,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "番茄",
          "en": "Tomatoes"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "Eggs"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "Scallions"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "番茄洗淨切成小塊；蔥切粒。雞蛋打入碗中，加入1克鹽拌勻。",
        "燒熱鑊，加入10毫升植物油，倒入蛋液，以中火炒至約八成熟、仍然柔軟，盛起備用。",
        "原鑊加入餘下10毫升植物油，放入番茄炒約3分鐘，至開始變軟並釋出汁液。",
        "加入砂糖、餘下1克鹽及生抽拌勻，煮約1分鐘，讓番茄味道融合。",
        "將雞蛋回鑊，輕輕翻炒約30秒至熟而嫩滑；拌入蔥粒後立即上碟。"
      ],
      "en": [
        "Wash and chop the tomatoes; slice the scallions. Crack the eggs into a bowl and beat with 1 g of the salt.",
        "Heat a wok and add 10 ml of the vegetable oil. Pour in the eggs and cook over medium heat until about 80% set but still soft; transfer to a plate.",
        "Add the remaining 10 ml of vegetable oil to the wok. Stir-fry the tomatoes for about 3 minutes, until they begin to soften and release their juices.",
        "Stir in the sugar, remaining 1 g of salt and light soy sauce. Cook for about 1 minute to bring the tomato flavours together.",
        "Return the eggs to the wok and fold gently for about 30 seconds, until cooked but tender. Stir in the scallions and serve at once."
      ]
    },
    "tip": {
      "zh": "雞蛋炒至仍帶少許柔軟便先盛起，最後回鑊可保持嫩滑；番茄煮至出汁，配飯尤其合適。",
      "en": "Take the eggs off the heat while they are still slightly soft; returning them to the wok at the end keeps them tender. Let the tomatoes become juicy for a dish that goes especially well with rice."
    }
  },
  {
    "id": "new-sesame-spinach",
    "name": {
      "zh": "麻醬菠菜",
      "en": "Sesame Spinach Salad"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "菠菜汆燙後瀝乾，拌入香濃麻醬與蒜香醬汁，口感清爽柔嫩，是一道簡單的家常冷盤。",
      "en": "Tender blanched spinach is tossed with a rich sesame dressing and a little garlic for a refreshing, easy Chinese-style side salad."
    },
    "baseServings": 2,
    "cost": 18,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "菠菜",
          "en": "spinach"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白芝麻",
          "en": "white sesame seeds"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "中式芝麻醬",
          "en": "Chinese sesame paste"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "豉油",
          "en": "soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "米醋",
          "en": "rice vinegar"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "菠菜洗淨，切去較粗的根部；蒜頭剁成蒜蓉。",
        "白芝麻放入乾鑊，以中小火炒至微金黃並聞到香氣，盛起備用。",
        "煲滾一鍋水，放入菠菜汆燙約45秒至剛軟身，立即撈起瀝乾；稍涼後輕輕擠走多餘水分，切成方便入口的段。",
        "將芝麻醬、豉油、米醋、砂糖、麻油、鹽及蒜蓉拌勻，調成順滑醬汁。",
        "菠菜與醬汁拌勻，放在碟上，撒上炒香白芝麻即可食用。"
      ],
      "en": [
        "Rinse the spinach and trim off any thick roots; finely mince the garlic.",
        "Toast the white sesame seeds in a dry pan over medium-low heat until lightly golden and fragrant, then set aside.",
        "Bring a pot of water to a boil. Blanch the spinach for about 45 seconds, just until wilted, then drain immediately. Once cool enough to handle, gently squeeze out excess water and cut into bite-sized lengths.",
        "Mix the sesame paste, soy sauce, rice vinegar, sugar, sesame oil, salt and minced garlic into a smooth dressing.",
        "Toss the spinach with the dressing, transfer to a plate and finish with the toasted sesame seeds."
      ]
    },
    "tip": {
      "zh": "菠菜擠走多餘水分但不要擠得太乾，麻醬才容易均勻裹住菜葉；可趁菠菜仍微暖時拌醬，更能吸收香味。",
      "en": "Squeeze out excess water without drying the spinach completely so the dressing can cling to the leaves. Tossing while the spinach is still slightly warm helps it absorb the sesame flavour."
    }
  },
  {
    "id": "new-garlic-sweet-potato-leaves",
    "name": {
      "zh": "蒜蓉炒番薯葉",
      "en": "Garlic Stir-fried Sweet Potato Leaves"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "番薯葉嫩滑帶清甜，用蒜蓉快炒至剛熟，簡單清香，是配飯的家常蔬菜。",
      "en": "Tender, gently sweet sweet potato leaves are quickly stir-fried with plenty of garlic for a fragrant, homely vegetable side that goes well with rice."
    },
    "baseServings": 2,
    "cost": 12,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "番薯葉",
          "en": "sweet potato leaves"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭（去皮）",
          "en": "garlic, peeled"
        },
        "qty": 18,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅辣椒",
          "en": "red chilli"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "摘去番薯葉較粗的梗，保留嫩梗和葉；洗淨後徹底瀝乾。",
        "蒜頭切成蒜蓉，紅辣椒切圈。生抽與鹽先拌勻備用。",
        "炒鑊以中大火燒熱，加入植物油，放入蒜蓉和紅辣椒炒約 15 秒至香，避免炒焦。",
        "加入番薯葉，以大火快速翻炒約 2 至 3 分鐘，至葉片轉軟、嫩梗剛熟。",
        "沿鑊邊加入生抽和鹽，快速兜炒約 20 秒，立即上碟趁熱享用。"
      ],
      "en": [
        "Remove the tougher stems, keeping the tender stems and leaves. Wash the sweet potato leaves and drain them thoroughly.",
        "Finely chop the garlic and slice the red chilli into rings. Mix the light soy sauce and salt together and set aside.",
        "Heat a wok over medium-high heat. Add the vegetable oil and stir-fry the garlic and red chilli for about 15 seconds until fragrant, taking care not to burn them.",
        "Add the sweet potato leaves and stir-fry over high heat for 2 to 3 minutes, until the leaves wilt and the tender stems are just cooked.",
        "Pour the soy-sauce mixture around the side of the wok and toss for about 20 seconds. Serve immediately while hot."
      ]
    },
    "tip": {
      "zh": "番薯葉洗後要瀝乾，否則下鑊容易變成焗煮；分量較多時可分兩次快炒，較易保持嫩綠。",
      "en": "Drain the leaves well after washing so they stir-fry rather than steam. If your wok is small, cook the leaves in two quick batches to keep them tender and bright green."
    }
  },
  {
    "id": "new-steamed-pumpkin-garlic",
    "name": {
      "zh": "蒜香蒸南瓜",
      "en": "Steamed Pumpkin with Garlic"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "南瓜蒸至軟糯，拌上蒜蓉、薑和豉油同蒸，香氣濃郁而清甜，適合作家常配菜。",
      "en": "Tender, naturally sweet pumpkin is steamed with garlic, ginger and soy sauce for a fragrant, simple Chinese-style side dish."
    },
    "baseServings": 2,
    "cost": 18,
    "time": 25,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "南瓜（去皮、去籽）",
          "en": "Pumpkin (peeled and deseeded)"
        },
        "qty": 400,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "Soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "食油",
          "en": "Cooking oil"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "南瓜切成約 2 厘米厚的小件；蒜頭剁成蓉，薑切幼粒。",
        "把蒜蓉、薑粒、生抽、食油和鹽拌勻，淋在南瓜上，輕輕拌勻。",
        "將南瓜連調味汁排放在耐熱碟上，盡量鋪成單層。",
        "蒸鍋水大滾後放入南瓜，蓋好，以中大火蒸約 12–15 分鐘，至筷子可輕易插入南瓜最厚處。",
        "小心取出熱碟，將碟底蒜香醬汁淋回南瓜上，即可趁熱享用。"
      ],
      "en": [
        "Cut the pumpkin into pieces about 2 cm thick. Finely mince the garlic and ginger.",
        "Mix the minced garlic and ginger with the soy sauce, cooking oil and salt, then toss gently with the pumpkin.",
        "Arrange the pumpkin and all the seasoning sauce in a heatproof dish, spreading it in a single layer where possible.",
        "Once the water in the steamer is boiling vigorously, place in the pumpkin, cover and steam over medium-high heat for 12–15 minutes, until a chopstick slides easily into the thickest piece.",
        "Carefully remove the hot dish and spoon the fragrant garlic sauce from the bottom back over the pumpkin. Serve hot."
      ]
    },
    "tip": {
      "zh": "南瓜件切得大小一致會更易蒸熟；蒸好後先檢查最厚一件，若仍偏硬，可再蒸 2–3 分鐘。",
      "en": "Cut the pumpkin into evenly sized pieces for uniform cooking. Check the thickest piece after steaming; if it is still firm, steam for another 2–3 minutes."
    }
  },
  {
    "id": "new-rosemary-roasted-carrots",
    "name": {
      "zh": "迷迭香烤甘筍",
      "en": "Rosemary Roasted Carrots"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "western",
    "premium": false,
    "description": {
      "zh": "甘筍以迷迭香、蒜香和橄欖油焗至邊緣微焦、內裡軟嫩，清甜中帶草本香氣，是簡單易做的西式配菜。",
      "en": "Carrots are roasted with rosemary, garlic and olive oil until tender with lightly caramelised edges, making a simple Western side with a fresh, herbaceous aroma."
    },
    "baseServings": 2,
    "cost": 22,
    "time": 35,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "甘筍",
          "en": "carrots"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮迷迭香",
          "en": "fresh rosemary"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "black pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬汁",
          "en": "lemon juice"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "焗爐預熱至 200°C。甘筍洗淨、去皮，切成約 5 厘米長、大小相近的條狀；蒜頭拍扁後切碎，迷迭香摘葉並略為切碎。",
        "將甘筍放在焗盤上，加入橄欖油、鹽和黑胡椒拌勻，然後鋪成單層。",
        "放入焗爐焗 15 分鐘，取出翻動甘筍，再加入蒜蓉和迷迭香拌勻，避免香草和蒜頭過早烤焦。",
        "放回焗爐再焗約 10–15 分鐘，至甘筍可輕易以叉刺穿、邊緣微焦；較粗的甘筍可多焗數分鐘。",
        "出爐後淋上檸檬汁，輕輕拌勻，趁熱上桌。"
      ],
      "en": [
        "Preheat the oven to 200°C. Wash and peel the carrots, then cut them into evenly sized sticks about 5 cm long. Lightly crush and mince the garlic; strip and roughly chop the rosemary leaves.",
        "Place the carrots on a baking tray, toss with the olive oil, salt and black pepper, and spread them out in a single layer.",
        "Roast for 15 minutes. Remove the tray, turn the carrots, then toss with the garlic and rosemary so the herbs and garlic do not burn too early.",
        "Return to the oven for another 10–15 minutes, until the carrots are easily pierced with a fork and lightly browned at the edges. Roast a few minutes longer if the carrots are thick.",
        "Remove from the oven, drizzle with the lemon juice, toss gently and serve hot."
      ]
    },
    "tip": {
      "zh": "甘筍切得大小一致會更平均熟透；焗盤不要擠得太密，才能焗出微焦香口，而非焗成軟腍。",
      "en": "Cut the carrots evenly so they cook at the same rate. Leave space between them on the tray to help them brown rather than steam."
    }
  },
  {
    "id": "new-greek-village-salad",
    "name": {
      "zh": "希臘田園沙律",
      "en": "Greek Village Salad"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "international",
    "country": "greece",
    "premium": false,
    "description": {
      "zh": "這款經典希臘田園沙律以多汁番茄、爽脆青瓜和青椒，配上菲達芝士、黑橄欖及香草橄欖油醋汁，清新開胃，適合作配菜。",
      "en": "A classic Greek village salad of juicy tomatoes, crisp cucumber and green pepper, topped with feta, black olives and an herby olive oil dressing. Fresh, vibrant and ideal as a side."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "番茄",
          "en": "tomatoes"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青瓜",
          "en": "cucumber"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青椒",
          "en": "green bell pepper"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅洋蔥",
          "en": "red onion"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "菲達芝士",
          "en": "feta cheese"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "去核黑橄欖",
          "en": "pitted black olives"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "olive oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "紅酒醋",
          "en": "red wine vinegar"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "乾牛至",
          "en": "dried oregano"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洗淨番茄、青瓜和青椒並抹乾；番茄切大件，青瓜切厚片，青椒去籽後切條。",
        "紅洋蔥去皮切薄片，菲達芝士切成大粒；瀝乾黑橄欖。",
        "將橄欖油、紅酒醋、乾牛至和鹽放入小碗拌勻成醋汁。",
        "把番茄、青瓜、青椒、紅洋蔥和黑橄欖放入大碟，淋上醋汁並輕輕拌勻。",
        "將菲達芝士放在沙律面，略為撒上碟底醋汁；即時上桌，避免久放令蔬菜出水。"
      ],
      "en": [
        "Rinse and dry the tomatoes, cucumber and green pepper. Cut the tomatoes into large chunks, slice the cucumber thickly, and deseed and slice the pepper.",
        "Peel and thinly slice the red onion, cut the feta into large pieces, and drain the black olives.",
        "Whisk the olive oil, red wine vinegar, dried oregano and salt together in a small bowl to make the dressing.",
        "Arrange the tomatoes, cucumber, green pepper, red onion and black olives on a large plate. Drizzle with the dressing and toss gently.",
        "Place the feta on top and spoon over a little dressing from the plate. Serve straight away to keep the vegetables crisp."
      ]
    },
    "tip": {
      "zh": "希臘田園沙律通常保留蔬菜的大件切法，菲達芝士放在面層而不完全拌碎，能保留鹹香奶味與清爽口感。",
      "en": "Keep the vegetables in generous chunks, and place the feta on top rather than crumbling it through the salad; this preserves its salty creaminess and the salad’s fresh texture."
    }
  },
  {
    "id": "new-caprese-salad",
    "name": {
      "zh": "意式蕃茄水牛芝士沙律",
      "en": "Italian Caprese Salad"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "western",
    "premium": false,
    "description": {
      "zh": "以熟蕃茄、水牛芝士和新鮮羅勒組成的經典意式沙律，淋上橄欖油，味道清新簡單，適合作為兩人共享的前菜或配菜。",
      "en": "A classic Italian salad of ripe tomatoes, creamy buffalo mozzarella and fresh basil, finished with olive oil. Fresh and simple, it makes a lovely starter or side for two."
    },
    "baseServings": 2,
    "cost": 68,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "熟蕃茄",
          "en": "Ripe tomatoes"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "水牛芝士",
          "en": "Buffalo mozzarella"
        },
        "qty": 125,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮羅勒葉",
          "en": "Fresh basil leaves"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "意大利黑醋",
          "en": "Balsamic vinegar"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 0.3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "蕃茄洗淨抹乾，切成約 5 毫米厚片；水牛芝士瀝去包裝液，切成相若厚度的片。",
        "將蕃茄片和芝士片交替排在碟上，令兩者略為重疊。",
        "把羅勒葉洗淨並抹乾，撕成較大的葉片，均勻放在蕃茄和芝士之間及表面。",
        "均勻淋上 15 毫升橄欖油和 5 毫升意大利黑醋，再撒上 1 克鹽及 0.3 克黑胡椒，即可享用。"
      ],
      "en": [
        "Rinse and dry the tomatoes, then cut them into slices about 5 mm thick. Drain the buffalo mozzarella and slice it to a similar thickness.",
        "Arrange the tomato and mozzarella slices alternately on a plate, allowing them to overlap slightly.",
        "Rinse and dry the basil leaves, tear any large leaves, and distribute them between and over the tomato and mozzarella.",
        "Drizzle evenly with 15 ml olive oil and 5 ml balsamic vinegar, then season with 1 g salt and 0.3 g black pepper. Serve straight away."
      ]
    },
    "tip": {
      "zh": "用熟而結實的蕃茄，並在上碟前才加鹽和淋醬，避免蕃茄出水；水牛芝士瀝乾後切片，口感會更濃滑。",
      "en": "Choose ripe but firm tomatoes, and add the salt and dressing just before serving to limit excess liquid. Drain the mozzarella well before slicing for a creamier texture."
    }
  },
  {
    "id": "new-korean-spinach-namul",
    "name": {
      "zh": "韓式麻油菠菜",
      "en": "Korean Spinach Namul"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "international",
    "country": "korea",
    "premium": false,
    "description": {
      "zh": "菠菜快速汆燙後拌入蒜蓉、豉油和麻油，口感爽嫩，帶有清香芝麻味，是韓式家常小菜。",
      "en": "Quick-blanched spinach is tossed with garlic, soy sauce and sesame oil for a tender, refreshing Korean home-style side with a fragrant sesame finish."
    },
    "baseServings": 2,
    "cost": 22,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "菠菜",
          "en": "spinach"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜蓉",
          "en": "garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白芝麻",
          "en": "sesame seeds"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "豉油",
          "en": "soy sauce"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 6,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "菠菜摘去老根，洗淨並瀝乾；蒜頭剁成蒜蓉。",
        "煲滾一鍋水，放入菠菜汆燙約30秒，至葉片剛軟身即撈起。",
        "用冷水沖涼菠菜，瀝乾後輕輕擠走多餘水分，再切成方便入口的段。",
        "將豉油、麻油和鹽拌勻，加入蒜蓉，再放入菠菜輕手拌勻。",
        "拌入白芝麻，試味後即可上碟；趁室溫或冷食均可。"
      ],
      "en": [
        "Trim any tough spinach roots, wash and drain the leaves; finely mince the garlic.",
        "Bring a pot of water to a boil. Blanch the spinach for about 30 seconds, just until the leaves wilt, then lift it out.",
        "Rinse the spinach under cold water, drain and gently squeeze out excess moisture, then cut into bite-sized lengths.",
        "Stir together the soy sauce, sesame oil and salt, add the garlic, then gently toss with the spinach.",
        "Fold in the sesame seeds and taste; serve at room temperature or chilled."
      ]
    },
    "tip": {
      "zh": "汆燙時間要短，菠菜保持翠綠爽嫩；擠水時不要過度用力，留少量水分才容易均勻掛上麻油豉油。",
      "en": "Keep the blanch brief to preserve the spinach's bright colour and tender bite. Squeeze gently, leaving a little moisture so the sesame-soy dressing coats the leaves evenly."
    }
  },
  {
    "id": "new-japanese-sesame-broccoli",
    "name": {
      "zh": "日式芝麻西蘭花",
      "en": "Japanese Sesame Broccoli"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "description": {
      "zh": "西蘭花爽嫩清甜，拌上香濃芝麻醬油，簡單呈現日式家常芝麻和え風味。",
      "en": "Tender-crisp broccoli is coated in a nutty sesame-soy dressing for a simple Japanese home-style goma-ae-inspired side."
    },
    "baseServings": 2,
    "cost": 20,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "西蘭花",
          "en": "Broccoli"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白芝麻",
          "en": "White sesame seeds"
        },
        "qty": 18,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Ginger"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "豉油",
          "en": "Soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "西蘭花切成一口大小的小朵，粗莖削去外皮後切片；洗淨並瀝乾。",
        "白芝麻放入乾鑊，以中小火炒約 2 分鐘至微金黃、聞到香氣，盛起放涼。",
        "煲一鍋水，加入 2 克鹽；水滾後放入西蘭花，煮約 2 至 3 分鐘至鮮綠爽嫩，立即撈起瀝乾。",
        "薑去皮磨蓉。用研磨器或刀背把炒香的芝麻磨碎，拌入薑蓉、豉油、砂糖及麻油，調成帶有顆粒感的芝麻醬。",
        "趁西蘭花仍微暖時與芝麻醬輕輕拌勻，讓醬汁包裹每朵西蘭花，趁暖或放至室溫享用。"
      ],
      "en": [
        "Cut the broccoli into bite-sized florets. Peel the tough outer layer of the thick stem, slice it, then rinse and drain.",
        "Toast the sesame seeds in a dry pan over medium-low heat for about 2 minutes, until lightly golden and fragrant; transfer to a plate to cool.",
        "Bring a pot of water to a boil and add the 2 g salt. Cook the broccoli for 2–3 minutes, until bright green and tender-crisp, then drain immediately.",
        "Peel and finely grate the ginger. Crush the toasted sesame seeds with a mortar and pestle or the back of a knife, then mix with the ginger, soy sauce, sugar and sesame oil to make a lightly textured dressing.",
        "While the broccoli is still slightly warm, gently toss it with the sesame dressing so every piece is coated. Serve warm or at room temperature."
      ]
    },
    "tip": {
      "zh": "西蘭花瀝乾得越徹底，醬汁越容易掛上；想保留爽脆口感，汆煮後不要焗在熱鍋中。",
      "en": "Drain the broccoli thoroughly so the dressing clings well. For the best crisp-tender texture, do not leave it sitting in the hot pot after blanching."
    }
  },
  {
    "id": "new-mexican-street-corn",
    "name": {
      "zh": "墨西哥街頭粟米沙律",
      "en": "Mexican Street Corn Salad"
    },
    "category": "vegetable",
    "role": "side",
    "cuisine": "international",
    "country": "mexico",
    "premium": false,
    "description": {
      "zh": "把粟米粒煎至微焦，拌入酸香微辣的蛋黃醬汁和鹹香菲達芝士，做成清爽惹味的墨西哥街頭風沙律。",
      "en": "Pan-charred corn is tossed with a tangy, gently spicy mayonnaise dressing and salty feta for a bright Mexican street-food-inspired salad."
    },
    "baseServings": 2,
    "cost": 38,
    "time": 20,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "粟米粒",
          "en": "Corn kernels"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "菲達芝士",
          "en": "Feta cheese"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅洋蔥",
          "en": "Red onion"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "芫荽",
          "en": "Coriander"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "蛋黃醬",
          "en": "Mayonnaise"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青檸汁",
          "en": "Lime juice"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "辣椒粉",
          "en": "Chili powder"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "紅洋蔥切幼粒，芫荽切碎；菲達芝士用叉略為壓碎。",
        "將蛋黃醬、青檸汁、辣椒粉和鹽放入碗中拌勻，調成酸香微辣的醬汁。",
        "平底鑊以中大火燒熱，加入橄欖油和粟米粒，鋪平煎約6至8分鐘，間中翻炒，至粟米粒局部金黃微焦。",
        "把煎好的粟米趁暖放入大碗，加入紅洋蔥、芫荽和醬汁拌勻。",
        "拌入菲達芝士即成；試味後趁暖或放至室溫享用。"
      ],
      "en": [
        "Finely dice the red onion and chop the coriander; lightly crumble the feta with a fork.",
        "Stir the mayonnaise, lime juice, chili powder, and salt together in a bowl to make a tangy, gently spicy dressing.",
        "Heat a frying pan over medium-high heat. Add the olive oil and corn kernels, spread them out, and cook for 6–8 minutes, stirring occasionally, until some kernels are golden and lightly charred.",
        "While the corn is still warm, transfer it to a large bowl and toss with the red onion, coriander, and dressing.",
        "Fold in the feta and serve warm or at room temperature; taste and adjust only if needed."
      ]
    },
    "tip": {
      "zh": "用新鮮或已解凍的粟米粒都可以；下鑊前抹乾水分，較容易煎出焦香。",
      "en": "Fresh or thawed corn kernels both work; pat them dry before cooking so they char rather than steam."
    }
  },
  {
    "id": "new-winter-melon-rib-soup",
    "name": {
      "zh": "冬瓜排骨湯",
      "en": "Winter Melon and Pork Rib Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "排骨先汆水去除浮沫，再與薑慢火煲出清甜湯底，最後加入冬瓜煮至軟腍，湯味清潤而不油膩。",
      "en": "Pork ribs are blanched, then gently simmered with ginger for a clean, sweet broth. Winter melon is added near the end until tender, making a light, comforting soup."
    },
    "baseServings": 2,
    "cost": 45,
    "time": 100,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "豬排骨",
          "en": "Pork spareribs"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "冬瓜（去皮去籽）",
          "en": "Winter melon, peeled and deseeded"
        },
        "qty": 500,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "冬瓜去皮、去籽後切約 3 厘米厚件；薑切片。",
        "排骨放入滾水汆 3 分鐘，撈起後以清水沖淨浮沫。",
        "鍋中加入 1,200 毫升清水、排骨及薑片，煮滾後撇去表面浮沫，轉小火蓋上煲 60 分鐘。",
        "加入冬瓜，重新煮滾後轉小火再煲 20 分鐘，至冬瓜半透明、排骨熟軟。",
        "加入鹽及白胡椒粉調味，試味後熄火，趁熱享用。"
      ],
      "en": [
        "Peel and deseed the winter melon, then cut it into pieces about 3 cm thick. Slice the ginger.",
        "Blanch the ribs in boiling water for 3 minutes. Drain and rinse away the foam.",
        "Add 1,200 ml fresh water, the ribs and ginger to a pot. Bring to a boil, skim off any foam, then cover and simmer gently for 60 minutes.",
        "Add the winter melon. Bring back to a boil, then simmer gently for 20 minutes, until the melon is translucent and the ribs are tender.",
        "Season with the salt and white pepper. Taste, turn off the heat and serve hot."
      ]
    },
    "tip": {
      "zh": "汆排骨後沖淨浮沫，可令湯色較清；冬瓜後下可避免煲得過爛。",
      "en": "Rinsing the ribs after blanching helps keep the broth clear. Adding the winter melon later prevents it from becoming overly soft."
    }
  },
  {
    "id": "new-sweetcorn-chicken-soup",
    "name": {
      "zh": "粟米紅蘿蔔雞湯",
      "en": "Sweet Corn and Carrot Chicken Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "以雞肉、甜粟米和紅蘿蔔慢煮，湯味清甜帶薑香，是簡單暖胃的家常湯。",
      "en": "Chicken, sweet corn and carrot simmer together for a gently sweet, warming soup with a hint of ginger—an easy home-style favourite."
    },
    "baseServings": 2,
    "cost": 38,
    "time": 45,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "去皮雞腿肉",
          "en": "skinless chicken thigh"
        },
        "qty": 280,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽雞湯",
          "en": "unsalted chicken stock"
        },
        "qty": 700,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "甜粟米粒",
          "en": "sweet corn kernels"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蘿蔔",
          "en": "carrot"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "fresh ginger"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "ground white pepper"
        },
        "qty": 0.3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 3,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "雞腿肉切成約 3 厘米小塊；紅蘿蔔去皮切厚片，洋蔥切角，薑切片。",
        "將無鹽雞湯、薑片和洋蔥放入鍋中，加入雞肉，以中火煮至微滾。",
        "撇走表面浮沫，轉小火加蓋煮約 15 分鐘，讓雞肉和薑香融入湯中。",
        "加入紅蘿蔔和粟米粒，繼續以小火煮 15–20 分鐘，直至紅蘿蔔軟身，雞肉中心熟透（至少 74°C）。",
        "加入鹽和白胡椒粉調味，熄火後拌入麻油，即可趁熱享用。"
      ],
      "en": [
        "Cut the chicken thigh into roughly 3 cm pieces. Peel and thickly slice the carrot, cut the onion into wedges, and slice the ginger.",
        "Put the unsalted chicken stock, ginger and onion in a pot, add the chicken, and bring to a gentle boil over medium heat.",
        "Skim off any foam, cover and simmer over low heat for about 15 minutes so the chicken and ginger flavour the broth.",
        "Add the carrot and corn kernels; continue simmering for 15–20 minutes, until the carrot is tender and the chicken reaches at least 74°C at its centre.",
        "Season with the salt and white pepper. Turn off the heat, stir in the sesame oil, and serve hot."
      ]
    },
    "tip": {
      "zh": "使用無鹽雞湯可更易掌握鹹度；粟米和紅蘿蔔切得大小相近，煮熟時間會較一致。",
      "en": "Unsalted stock makes the seasoning easier to control. Cut the corn and carrot into similar-sized pieces so they cook evenly."
    }
  },
  {
    "id": "new-lotus-root-peanut-soup",
    "name": {
      "zh": "蓮藕花生豬骨湯",
      "en": "Lotus Root and Peanut Pork Bone Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "蓮藕粉糯、花生香濃，配豬骨慢火煲成清甜暖胃的家常湯。",
      "en": "Lotus root turns tender and peanuts add a mellow, nutty richness to this gently simmered, comforting pork bone soup."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 110,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "蓮藕",
          "en": "lotus root"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "生花生",
          "en": "raw peanuts"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "豬肋骨肉",
          "en": "pork ribs"
        },
        "qty": 350,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅棗（去核）",
          "en": "pitted red dates"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "花生洗淨，浸水 30 分鐘後瀝乾；蓮藕去皮洗淨，切約 1 厘米厚片；薑拍鬆。",
        "豬肋骨放入冷水鍋，煮滾後汆水 5 分鐘，撈起沖淨浮沫。",
        "將豬肋骨、花生、蓮藕、紅棗和薑放入湯煲，加入約 1,200 毫升清水，大火煮滾。",
        "轉小火加蓋煲約 90 分鐘，至蓮藕軟糯、花生熟透，湯色轉濃。",
        "加入鹽拌勻，再煲 2 分鐘；試味後趁熱飲用。"
      ],
      "en": [
        "Rinse the peanuts, soak them in water for 30 minutes, then drain. Peel and rinse the lotus root and cut it into slices about 1 cm thick; bruise the ginger.",
        "Put the pork ribs in a pot of cold water. Bring to a boil and blanch for 5 minutes, then lift them out and rinse away any scum.",
        "Add the ribs, peanuts, lotus root, red dates and ginger to a soup pot with about 1,200 ml fresh water. Bring to a boil over high heat.",
        "Cover and simmer over low heat for about 90 minutes, until the lotus root is tender and the peanuts are cooked through and the broth is flavourful.",
        "Stir in the salt and simmer for 2 more minutes. Taste and serve hot."
      ]
    },
    "tip": {
      "zh": "汆水後沖淨豬骨可令湯味更清；想蓮藕保持爽口，可選較嫩的藕並縮短慢煲時間。",
      "en": "Rinsing the ribs after blanching helps keep the broth clean-tasting. For a firmer bite, choose young lotus root and shorten the simmer."
    }
  },
  {
    "id": "new-tomato-tofu-egg-soup",
    "name": {
      "zh": "番茄豆腐蛋花湯",
      "en": "Tomato, Tofu and Egg Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "番茄煮出酸甜清香，配上滑嫩豆腐和細緻蛋花，是一款清爽又暖胃的家常湯。",
      "en": "Sweet-tart tomatoes, tender tofu and delicate egg ribbons make this a light, comforting home-style soup."
    },
    "baseServings": 2,
    "cost": 25,
    "time": 20,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "番茄",
          "en": "Tomato"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "硬豆腐",
          "en": "Firm tofu"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "Egg"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蔬菜清湯",
          "en": "Vegetable stock"
        },
        "qty": 500,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "Vegetable oil"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 3,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "番茄洗淨切件；豆腐切成約 2 厘米方粒；雞蛋打勻備用。",
        "鍋中加入植物油，以中火燒熱，放入番茄炒約 3 分鐘，至稍軟並出汁。",
        "倒入蔬菜清湯煮滾，轉中小火煮 3 分鐘，再加入豆腐輕輕煮 2 分鐘。",
        "加入鹽和白胡椒粉調味；保持湯微滾，一邊輕輕攪動，一邊慢慢倒入蛋液，煮約 1 分鐘至蛋花完全凝固。",
        "熄火，淋上麻油，輕輕拌勻後趁熱享用。"
      ],
      "en": [
        "Wash and cut the tomatoes into chunks; cut the tofu into roughly 2 cm cubes; beat the egg.",
        "Heat the vegetable oil in a pot over medium heat. Add the tomatoes and stir-fry for about 3 minutes, until softened and juicy.",
        "Pour in the vegetable stock and bring to a boil. Reduce to a gentle simmer for 3 minutes, then add the tofu and simmer gently for 2 minutes.",
        "Season with the salt and white pepper. Keep the soup at a gentle simmer and slowly drizzle in the egg while stirring gently; cook for about 1 minute, until the egg is fully set.",
        "Turn off the heat, drizzle in the sesame oil and stir gently. Serve hot."
      ]
    },
    "tip": {
      "zh": "倒蛋液時保持湯微滾並慢慢繞圈倒入，蛋花會較細嫩；選用較熟的番茄，湯味會更香甜。",
      "en": "For delicate egg ribbons, drizzle the beaten egg in slowly while the soup gently simmers. Riper tomatoes give the broth a sweeter, fuller flavour."
    }
  },
  {
    "id": "new-seaweed-shrimp-tofu-soup",
    "name": {
      "zh": "紫菜蝦仁豆腐湯",
      "en": "Seaweed, Shrimp and Tofu Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "紫菜鮮香、蝦仁爽甜，配上滑嫩豆腐，是一款清爽又暖胃的家常湯。",
      "en": "Fragrant seaweed, sweet shrimp and silky tofu make this a light, comforting homemade soup."
    },
    "baseServings": 2,
    "cost": 35,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "去殼蝦仁",
          "en": "peeled shrimp"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "嫩豆腐",
          "en": "soft tofu"
        },
        "qty": 200,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾紫菜",
          "en": "dried seaweed"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞湯",
          "en": "chicken broth"
        },
        "qty": 500,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "食油",
          "en": "cooking oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "ground white pepper"
        },
        "qty": 0.3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "乾紫菜用清水浸約 2 分鐘至回軟，瀝乾；蝦仁抹乾，豆腐切成約 2 厘米方粒，薑切薄片。",
        "小鍋以中火燒熱食油，加入薑片炒約 30 秒至聞到香味。",
        "倒入雞湯煮至微滾，加入豆腐及紫菜，轉中小火煮 3 分鐘。",
        "加入蝦仁煮約 2–3 分鐘，至蝦仁完全變粉紅、不透明並熟透。",
        "加入生抽、鹽及白胡椒粉調味，輕輕拌勻後熄火，趁熱享用。"
      ],
      "en": [
        "Soak the dried seaweed in water for about 2 minutes until softened, then drain. Pat the shrimp dry, cut the tofu into roughly 2 cm cubes, and thinly slice the ginger.",
        "Heat the cooking oil in a small pot over medium heat. Add the ginger and stir-fry for about 30 seconds until fragrant.",
        "Pour in the chicken broth and bring it to a gentle simmer. Add the tofu and seaweed, then simmer over medium-low heat for 3 minutes.",
        "Add the shrimp and cook for about 2–3 minutes, until completely pink, opaque and cooked through.",
        "Season with the light soy sauce, salt and ground white pepper. Stir gently, turn off the heat and serve hot."
      ]
    },
    "tip": {
      "zh": "紫菜浸軟後先瀝乾，蝦仁則在最後才下鍋，避免煮得過老；雞湯已有鹹味，落鹽前可先試味。",
      "en": "Drain the softened seaweed well and add the shrimp near the end to keep it tender. Chicken broth can already be salty, so taste before adding the salt."
    }
  },
  {
    "id": "new-watercress-pork-bone-soup",
    "name": {
      "zh": "西洋菜豬骨湯",
      "en": "Watercress and Pork Bone Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "以帶肉豬骨慢火熬出清甜湯底，配西洋菜、紅棗和陳皮，湯味甘香而帶菜香，是香港家常的暖胃湯水。",
      "en": "Meaty pork bones are gently simmered into a naturally sweet broth with watercress, red dates and dried tangerine peel. The result is a fragrant, warming Hong Kong home-style soup."
    },
    "baseServings": 2,
    "cost": 58,
    "time": 125,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "帶肉豬骨",
          "en": "Pork soup bones with meat"
        },
        "qty": 450,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "西洋菜",
          "en": "Watercress"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蘿蔔",
          "en": "Carrot"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅棗（去核）",
          "en": "Pitted red dates"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "陳皮",
          "en": "Dried tangerine peel"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "Ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "豬骨放入冷水中，煮至沸騰後再煮約5分鐘；撈起以清水沖淨，瀝乾。",
        "西洋菜逐枝洗淨並瀝乾；紅蘿蔔切大件，薑切片。紅棗洗淨，陳皮浸軟後刮去內囊。",
        "湯鍋加入約1.5升清水，放入豬骨、紅蘿蔔、薑、紅棗和陳皮。煮滾後撇走浮沫，轉小火加蓋煲約90分鐘。",
        "加入西洋菜，待湯再次滾起後轉小火，續煲約20分鐘，至菜梗軟身、湯味融合。",
        "加入鹽和白胡椒粉調味，試味後即成；如表面浮油較多，可在調味前撇走。"
      ],
      "en": [
        "Put the pork bones in a pot of cold water. Bring to a boil and boil for about 5 minutes, then drain, rinse clean and set aside.",
        "Wash the watercress thoroughly and drain. Cut the carrot into large chunks and slice the ginger. Rinse the red dates; soak the dried tangerine peel until soft, then scrape away its white pith.",
        "Add about 1.5 litres of fresh water to a soup pot, followed by the pork bones, carrot, ginger, red dates and tangerine peel. Bring to a boil, skim off the foam, then cover and simmer gently for about 90 minutes.",
        "Add the watercress. Once the soup returns to a boil, lower the heat and simmer for about 20 minutes, until the stems are tender and the flavours have melded.",
        "Season with the salt and ground white pepper. Taste and serve; skim off excess surface fat before seasoning if desired."
      ]
    },
    "tip": {
      "zh": "西洋菜先洗淨再瀝乾，並在最後約20分鐘才加入，可保留菜香又令菜梗煲至軟腍；陳皮刮去白囊可減少苦味。",
      "en": "Wash and drain the watercress well, then add it for the final 20 minutes so it becomes tender while keeping its fresh aroma. Scraping the pith from the tangerine peel helps prevent bitterness."
    }
  },
  {
    "id": "new-fish-tofu-soup",
    "name": {
      "zh": "魚片豆腐湯",
      "en": "Fish Fillet and Tofu Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "魚片嫩滑、豆腐柔軟，配薑絲與白菜煮成清鮮暖胃的家常湯，兩人份量剛好。",
      "en": "Tender fish and soft tofu simmer with ginger and napa cabbage in a light, comforting soup for two."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 20,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "白肉魚柳",
          "en": "white fish fillet"
        },
        "qty": 220,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "硬豆腐",
          "en": "firm tofu"
        },
        "qty": 250,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白菜",
          "en": "napa cabbage"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "fresh ginger"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "低鈉雞湯",
          "en": "low-sodium chicken stock"
        },
        "qty": 550,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蔥",
          "en": "spring onion"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 3,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "白肉魚柳抹乾，切成約 3 厘米闊的片；豆腐切件，白菜切段，薑切絲，蔥切粒。",
        "將低鈉雞湯與薑絲放入鍋中，以中火煮至微滾，加入白菜煮 3 分鐘至稍軟。",
        "加入豆腐及生抽，轉中小火輕輕煮 2 分鐘，避免大力攪動令豆腐碎開。",
        "把魚片逐片放入湯中，輕煮約 3–4 分鐘至魚肉不透明、容易剝開；按魚片厚度調整時間，並確認魚肉熟透。",
        "加入鹽及白胡椒粉調味，熄火後淋上麻油，撒上蔥粒即成。"
      ],
      "en": [
        "Pat the white fish fillet dry and cut into pieces about 3 cm wide. Cut the tofu into chunks and the napa cabbage into sections; julienne the ginger and slice the spring onion.",
        "Put the low-sodium chicken stock and ginger in a pot. Bring to a gentle simmer over medium heat, add the cabbage, and cook for 3 minutes until just softened.",
        "Add the tofu and light soy sauce. Simmer gently over medium-low heat for 2 minutes, taking care not to stir hard and break up the tofu.",
        "Slide in the fish pieces one at a time and simmer gently for about 3–4 minutes, until opaque and flaking easily. Adjust for thickness and make sure the fish is fully cooked.",
        "Season with the salt and white pepper. Turn off the heat, drizzle in the sesame oil, scatter over the spring onion, and serve."
      ]
    },
    "tip": {
      "zh": "魚片下鍋後保持湯面微滾，不要大火翻煮；如魚柳帶刺，切片前先仔細摸查並剔除魚刺。",
      "en": "Keep the broth at a gentle simmer after adding the fish rather than boiling it hard. If the fillet has pin bones, feel for and remove them before slicing."
    }
  },
  {
    "id": "new-shiitake-chicken-soup",
    "name": {
      "zh": "冬菇雞湯",
      "en": "Shiitake Chicken Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "以雞腿肉、冬菇和紅蘿蔔慢煮成湯，湯味清甜帶冬菇香，適合兩人家常享用。",
      "en": "Chicken thigh, shiitake mushrooms and carrot simmer into a gently sweet, fragrant soup for a simple two-person meal."
    },
    "baseServings": 2,
    "cost": 45,
    "time": 55,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "去皮雞腿肉",
          "en": "boneless skinless chicken thigh"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾冬菇",
          "en": "dried shiitake mushrooms"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅蘿蔔",
          "en": "carrot"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "生抽",
          "en": "light soy sauce"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "麻油",
          "en": "sesame oil"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "白胡椒粉",
          "en": "ground white pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "乾冬菇用約300毫升熱水浸泡20分鐘至軟身；保留浸菇水並隔走沉澱。冬菇去蒂切半，雞腿肉切成約3厘米塊，紅蘿蔔切厚片，洋蔥切塊，薑切片。",
        "把雞肉放入沸水中汆燙約2分鐘，撈起沖去浮沫並瀝乾，令湯味更清。",
        "將冬菇水和約550毫升清水倒入湯煲，加入雞肉、冬菇、紅蘿蔔、洋蔥和薑；以中大火煮滾。",
        "轉小火加蓋煲約25分鐘，至雞肉熟透、紅蘿蔔軟身，期間撇走表面浮沫。",
        "加入生抽、鹽和白胡椒粉調味，熄火後拌入麻油，分盛兩碗趁熱享用。"
      ],
      "en": [
        "Soak the dried shiitake mushrooms in about 300 ml hot water for 20 minutes until softened. Reserve the soaking liquid and strain out any sediment. Remove the mushroom stems and halve the caps; cut the chicken into roughly 3 cm pieces, slice the carrot thickly, cut the onion into chunks and slice the ginger.",
        "Blanch the chicken in boiling water for about 2 minutes. Lift it out, rinse off the foam and drain to keep the soup clear.",
        "Pour the mushroom soaking liquid and about 550 ml fresh water into a soup pot. Add the chicken, mushrooms, carrot, onion and ginger, then bring to a boil over medium-high heat.",
        "Cover and simmer over low heat for about 25 minutes, until the chicken is cooked through and the carrot is tender. Skim off any foam during cooking.",
        "Season with the light soy sauce, salt and white pepper. Turn off the heat, stir in the sesame oil and serve hot in two bowls."
      ]
    },
    "tip": {
      "zh": "冬菇水先隔走沉澱再入湯，可保留濃郁菇香而避免沙粒；麻油最後才加入，香氣會更突出。",
      "en": "Strain the shiitake soaking liquid before adding it to keep the soup savoury without grit. Stir in the sesame oil at the end to preserve its aroma."
    }
  },
  {
    "id": "new-french-onion-soup",
    "name": {
      "zh": "法式洋蔥湯",
      "en": "French Onion Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "western",
    "premium": false,
    "description": {
      "zh": "洋蔥以牛油慢火煮至深金啡色，再配牛肉湯煨煮，最後以烤多士和融化芝士封頂；香甜濃郁，帶經典法式風味。",
      "en": "Slow-caramelised onions simmer in beef stock, then are topped with toasted bread and melted cheese for the classic French combination of savoury depth and sweet, rich onion flavour."
    },
    "baseServings": 2,
    "cost": 55,
    "time": 70,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 500,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽牛肉湯",
          "en": "Unsalted beef stock"
        },
        "qty": 500,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "法包",
          "en": "Baguette"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "芝士",
          "en": "Cheese"
        },
        "qty": 70,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "牛油",
          "en": "Butter"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾百里香",
          "en": "Dried thyme"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "洋蔥切薄片。厚底鍋以中細火融化牛油並加入橄欖油，放入洋蔥慢炒約 35–40 分鐘，間中攪拌，至軟身並呈深金啡色；避免大火燒焦。",
        "加入乾百里香和黑胡椒拌勻，倒入牛肉湯並刮起鍋底焦香，煮至微滾後轉小火煨 15 分鐘。試味後加入鹽調味。",
        "煨湯期間將焗爐預熱至 220°C。法包切片，放在焗盤上烘約 5–7 分鐘至兩面乾身微脆。",
        "把湯分入兩個可入焗爐的湯碗，每碗放上法包片並平均鋪上芝士。",
        "將湯碗放入焗爐焗約 4–6 分鐘，至芝士融化並呈金黃色；小心取出，稍放涼後趁熱享用。"
      ],
      "en": [
        "Thinly slice the onions. Melt the butter with the olive oil in a heavy-based pot over medium-low heat. Add the onions and cook slowly for 35–40 minutes, stirring now and then, until soft and deep golden brown; do not let them scorch.",
        "Stir in the dried thyme and black pepper. Pour in the beef stock, scraping up the browned flavourful bits from the pot. Bring to a gentle simmer, then cook over low heat for 15 minutes. Taste and season with salt.",
        "While the soup simmers, preheat the oven to 220°C. Slice the baguette and bake on a tray for about 5–7 minutes, until lightly crisp and dry on both sides.",
        "Divide the soup between two oven-safe bowls. Top each bowl with baguette slices and an even layer of cheese.",
        "Bake the bowls for about 4–6 minutes, until the cheese has melted and turned golden. Carefully remove, let cool briefly, and serve hot."
      ]
    },
    "tip": {
      "zh": "洋蔥要用慢火炒至深金啡色，才會有濃郁甜香；若芝士表面未上色，可轉焗爐燒烤功能短烤並密切看守。湯碗出爐後非常燙手。",
      "en": "Cook the onions slowly until deeply golden to develop their signature sweetness and depth. If the cheese needs more colour, use the oven grill briefly and watch it closely. The bowls will be very hot when removed."
    }
  },
  {
    "id": "new-tomato-basil-soup",
    "name": {
      "zh": "番茄羅勒忌廉湯",
      "en": "Tomato Basil Cream Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "western",
    "premium": false,
    "description": {
      "zh": "以熟番茄煮出酸甜鮮味，加入新鮮羅勒和忌廉打成幼滑濃湯；羅勒清香平衡忌廉的醇厚。",
      "en": "Ripe tomatoes simmer into a gently sweet, tangy soup, blended with fresh basil and cream for a smooth, rich finish. The basil's fragrance balances the creaminess."
    },
    "baseServings": 2,
    "cost": 48,
    "time": 35,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "番茄",
          "en": "Tomatoes"
        },
        "qty": 500,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "Garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮羅勒葉",
          "en": "Fresh basil leaves"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽蔬菜高湯",
          "en": "Unsalted vegetable stock"
        },
        "qty": 250,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "忌廉",
          "en": "Heavy cream"
        },
        "qty": 100,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "橄欖油",
          "en": "Olive oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒",
          "en": "Black pepper"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "番茄切件，洋蔥切粒，蒜頭切碎；羅勒葉洗淨並抹乾。",
        "鍋中以中小火加熱橄欖油，加入洋蔥炒約 4 分鐘至軟身，再加入蒜蓉炒香約 30 秒。",
        "加入番茄、鹽、砂糖和黑胡椒，炒約 3 分鐘；倒入蔬菜高湯，煮滾後轉小火，加蓋煮約 15 分鐘至番茄軟腍。",
        "熄火，加入羅勒葉，用手提攪拌棒打至幼滑；如用座檯攪拌機，先稍為放涼並分批攪拌。",
        "將湯倒回鍋中，拌入忌廉，以小火加熱至熱透但不要煮滾，試味後分碗享用。"
      ],
      "en": [
        "Cut the tomatoes into chunks and dice the onion. Finely chop the garlic; rinse and pat the basil leaves dry.",
        "Heat the olive oil in a pot over medium-low heat. Add the onion and cook for about 4 minutes until softened, then add the garlic and cook for about 30 seconds until fragrant.",
        "Add the tomatoes, salt, sugar and black pepper; cook for about 3 minutes. Pour in the vegetable stock, bring to a boil, then cover and simmer over low heat for about 15 minutes, until the tomatoes are very soft.",
        "Turn off the heat, add the basil leaves and blend until smooth with an immersion blender. If using a countertop blender, let the soup cool slightly and blend in batches.",
        "Return the soup to the pot and stir in the cream. Warm gently over low heat until hot, without boiling. Taste and serve in two bowls."
      ]
    },
    "tip": {
      "zh": "選用熟透番茄，味道會更甜、更有果香；忌廉加入後只需加熱，不要煮滾，以免口感變粗。",
      "en": "Use fully ripe tomatoes for a sweeter, fruitier flavour. Once the cream is added, heat the soup gently and do not let it boil, so the texture stays smooth."
    }
  },
  {
    "id": "new-miso-tofu-wakame-soup",
    "name": {
      "zh": "豆腐裙帶菜味噌湯",
      "en": "Miso Soup with Tofu and Wakame"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "description": {
      "zh": "以味噌和日式高湯調出鹹香湯底，配上嫩豆腐、爽滑裙帶菜和葱花，簡單暖胃，清淡而有鮮味。",
      "en": "A savoury miso and Japanese broth base with tender tofu, silky wakame and spring onion. Simple, warming and full of umami."
    },
    "baseServings": 2,
    "cost": 14,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "硬豆腐",
          "en": "Firm tofu"
        },
        "qty": 160,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾裙帶菜",
          "en": "Dried wakame"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "葱",
          "en": "Spring onion"
        },
        "qty": 12,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "味噌",
          "en": "Miso paste"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "日式高湯粉",
          "en": "Japanese dashi powder"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "乾裙帶菜用清水浸約 5 分鐘至展開，瀝乾；豆腐切成約 1.5 厘米方粒，葱切粒。",
        "小鍋加入 500 毫升清水，以中火加熱至微滾，加入日式高湯粉攪勻。",
        "加入豆腐和裙帶菜，轉小火煮約 2 分鐘，讓豆腐熱透；避免大力攪拌，以免豆腐碎裂。",
        "熄火後舀少量熱湯到碗中，加入味噌攪至溶解，再倒回鍋內拌勻。",
        "以小火加熱至湯身熱透但不要煮滾，分入兩個碗，撒上葱花即成。"
      ],
      "en": [
        "Soak the dried wakame in water for about 5 minutes until rehydrated, then drain. Cut the tofu into 1.5 cm cubes and finely slice the spring onion.",
        "Add 500 ml water to a small saucepan and heat over medium heat until it just simmers. Stir in the Japanese dashi powder.",
        "Add the tofu and wakame and simmer gently for about 2 minutes, until the tofu is heated through. Avoid stirring vigorously so the tofu stays intact.",
        "Turn off the heat. Ladle a little hot broth into a bowl and stir in the miso until smooth, then return it to the pan and mix well.",
        "Warm over low heat until hot, but do not let the soup boil. Divide between two bowls and finish with the spring onion."
      ]
    },
    "tip": {
      "zh": "味噌的鹹度各有不同，建議先按份量加入，再試味；味噌加入後避免煮滾，香氣會更柔和。",
      "en": "Miso varies in saltiness, so start with the measured amount and taste before serving. Avoid boiling after adding it to preserve its mellow aroma."
    }
  },
  {
    "id": "new-korean-seaweed-beef-soup",
    "name": {
      "zh": "韓式牛肉海帶湯",
      "en": "Korean Beef and Seaweed Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "international",
    "country": "korea",
    "premium": false,
    "description": {
      "zh": "這款韓式家常湯以牛肉和海帶慢煮出鮮香湯味，配上麻油與蒜香，暖胃而不膩。",
      "en": "A comforting Korean home-style soup, gently simmered with beef and seaweed for a savoury broth, finished with fragrant sesame oil and garlic."
    },
    "baseServings": 2,
    "cost": 42,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "瘦牛肉",
          "en": "Beef, lean"
        },
        "qty": 180,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "乾海帶（裙帶菜）",
          "en": "Dried seaweed (wakame)"
        },
        "qty": 10,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜蓉",
          "en": "Minced garlic"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "Onion"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "麻油",
          "en": "Sesame oil"
        },
        "qty": 8,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "生抽",
          "en": "Light soy sauce"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "Ground black pepper"
        },
        "qty": 0.2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "乾海帶用清水浸泡約 10 分鐘至軟身，瀝乾後切成約 3 厘米段；牛肉切薄片，洋蔥切絲。",
        "以中火燒熱麻油，加入牛肉炒至表面轉色，再加入蒜蓉和洋蔥炒香。",
        "加入瀝乾的海帶拌炒約 2 分鐘，讓海帶吸收牛肉和麻油的香氣。",
        "加入約 700 毫升清水煮滾，轉小火加蓋煮約 25 分鐘，至牛肉軟嫩、湯味融合。",
        "加入生抽、鹽和黑胡椒粉調味，再煮 2 分鐘；試味後趁熱享用。"
      ],
      "en": [
        "Soak the dried seaweed in water for about 10 minutes until softened. Drain and cut into roughly 3 cm pieces; thinly slice the beef and onion.",
        "Heat the sesame oil in a pot over medium heat. Stir-fry the beef until its surface changes colour, then add the garlic and onion and cook until fragrant.",
        "Add the drained seaweed and stir-fry for about 2 minutes so it absorbs the savoury beef and sesame aroma.",
        "Add about 700 ml water and bring to a boil. Cover, reduce to a low simmer and cook for about 25 minutes, until the beef is tender and the flavours have melded.",
        "Season with the light soy sauce, salt and black pepper, then simmer for 2 more minutes. Taste and serve hot."
      ]
    },
    "tip": {
      "zh": "海帶浸泡後要瀝乾才下鍋，炒香再慢煮可令湯味更濃；海帶本身帶鹹味，落鹽前可先試味。",
      "en": "Drain the soaked seaweed well before adding it; briefly stir-frying it before simmering deepens the broth. Seaweed is naturally savoury, so taste before adding the salt."
    }
  },
  {
    "id": "new-tom-yum-shrimp-soup",
    "name": {
      "zh": "泰式冬蔭功蝦湯",
      "en": "Thai Tom Yum Shrimp Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "international",
    "country": "thailand",
    "premium": false,
    "description": {
      "zh": "酸辣鮮香的泰式湯品，以香茅、青檸和魚露提味，配上爽彈蝦肉與菇菌，清新開胃。",
      "en": "A bright, hot-and-sour Thai soup scented with lemongrass and lime, with savory fish sauce, tender shrimp, and mushrooms."
    },
    "baseServings": 2,
    "cost": 70,
    "time": 30,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "無鹽雞湯",
          "en": "Unsalted chicken stock"
        },
        "qty": 500,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "去殼去腸蝦仁",
          "en": "Peeled and deveined shrimp"
        },
        "qty": 220,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蠔菇",
          "en": "Oyster mushrooms"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "香茅可食嫩莖",
          "en": "Tender edible lemongrass stalk"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "Tomato"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "薑",
          "en": "Fresh ginger"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "紅辣椒",
          "en": "Red chili pepper"
        },
        "qty": 8,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "魚露",
          "en": "Fish sauce"
        },
        "qty": 18,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "青檸汁",
          "en": "Lime juice"
        },
        "qty": 30,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "蝦仁解凍後抹乾；蠔菇撕成小塊，番茄切件。香茅拍裂後切段，薑切片，紅辣椒切圈。",
        "將無鹽雞湯倒入鍋中，加入香茅和薑，以中火煮滾後轉小火煮 8 分鐘，讓香氣釋出。",
        "加入蠔菇、番茄和紅辣椒，保持微滾煮 4 分鐘，至菇菌變軟。",
        "加入蝦仁煮約 2 至 3 分鐘，至蝦肉完全變粉紅、不透明並熟透；避免過度烹煮。",
        "熄火後拌入魚露、青檸汁和砂糖，試味調至酸辣鮮香；趁熱分碗上桌。"
      ],
      "en": [
        "Thaw and pat the shrimp dry. Tear the oyster mushrooms into bite-size pieces and cut the tomato into wedges. Bruise and segment the lemongrass, slice the ginger, and cut the chili into rings.",
        "Pour the unsalted chicken stock into a pot and add the lemongrass and ginger. Bring to a boil over medium heat, then simmer for 8 minutes to release their aroma.",
        "Add the oyster mushrooms, tomato, and chili. Keep at a gentle simmer for 4 minutes, until the mushrooms soften.",
        "Add the shrimp and cook for about 2–3 minutes, until fully pink, opaque, and cooked through; avoid overcooking.",
        "Turn off the heat and stir in the fish sauce, lime juice, and sugar. Taste for a bright, hot-and-sour balance, then serve hot in bowls."
      ]
    },
    "tip": {
      "zh": "青檸汁熄火後才加入，可保留清新酸香；如想更辣，可按口味增加紅辣椒，但先少量試味。",
      "en": "Add the lime juice after turning off the heat to preserve its fresh aroma. For more heat, increase the chili gradually and taste as you go."
    }
  },
  {
    "id": "new-indian-lentil-soup",
    "name": {
      "zh": "印度香料扁豆湯",
      "en": "Indian Spiced Lentil Soup"
    },
    "category": "soup",
    "role": "soup",
    "cuisine": "international",
    "country": "india",
    "premium": false,
    "description": {
      "zh": "以紅扁豆、番茄和暖香料慢煮成濃稠暖胃的印度風味湯品，適合配飯或單獨享用。",
      "en": "Red lentils simmer with tomato and warming spices to make a hearty Indian-style soup, delicious with rice or on its own."
    },
    "baseServings": 2,
    "cost": 18,
    "time": 35,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "紅扁豆（去殼開邊）",
          "en": "red split lentils"
        },
        "qty": 120,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "洋蔥",
          "en": "onion"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "甘筍",
          "en": "carrot"
        },
        "qty": 60,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "番茄",
          "en": "tomato"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蒜頭",
          "en": "garlic"
        },
        "qty": 6,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "孜然粉",
          "en": "ground cumin"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "咖喱粉",
          "en": "curry powder"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑胡椒粉",
          "en": "ground black pepper"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "紅扁豆用清水沖洗至水色較清，瀝乾；洋蔥、甘筍和番茄切粒，蒜頭剁碎。",
        "鍋中以中火加熱植物油，加入洋蔥和甘筍炒約 4 分鐘至洋蔥變軟。",
        "加入蒜蓉、孜然粉和咖喱粉炒約 30 秒至香，再加入番茄炒 2 分鐘。",
        "加入紅扁豆和 650 毫升清水，煮至沸騰後轉小火，蓋上鍋蓋煮 20–25 分鐘，期間偶爾攪拌，直至扁豆軟爛。",
        "加入鹽和黑胡椒粉調味；如想口感更幼滑，可用湯勺略壓扁豆，趁熱享用。"
      ],
      "en": [
        "Rinse the red lentils until the water runs clearer, then drain. Dice the onion, carrot and tomato, and finely chop the garlic.",
        "Heat the vegetable oil in a pot over medium heat. Add the onion and carrot and cook for about 4 minutes, until the onion softens.",
        "Add the garlic, ground cumin and curry powder; stir-fry for about 30 seconds until fragrant, then add the tomato and cook for 2 minutes.",
        "Add the red lentils and 650 ml water. Bring to a boil, then reduce to a low simmer, cover and cook for 20–25 minutes, stirring occasionally, until the lentils are tender.",
        "Season with the salt and ground black pepper. For a smoother texture, lightly mash some of the lentils with the back of a ladle, then serve hot."
      ]
    },
    "tip": {
      "zh": "紅扁豆煮熟後會自然散開令湯變稠；若想稀一點，可在烹調時加入少量熱水並煮滾。",
      "en": "Red lentils naturally break down and thicken the soup; for a thinner consistency, stir in a little hot water and bring it back to a boil."
    }
  },
  {
    "id": "new-red-bean-tangerine-soup",
    "name": {
      "zh": "陳皮紅豆沙",
      "en": "Sweet Red Bean Soup with Tangerine Peel"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "紅豆煮至起沙，配上陳皮清香與軟糯米香，是經典暖胃的港式糖水。",
      "en": "This classic Hong Kong-style dessert simmers red beans until creamy, with fragrant tangerine peel and a gently chewy rice finish."
    },
    "baseServings": 2,
    "cost": 12,
    "time": 190,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "紅豆",
          "en": "Adzuki beans"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "陳皮",
          "en": "Dried tangerine peel"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "糯米",
          "en": "Glutinous rice"
        },
        "qty": 15,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "冰糖",
          "en": "Rock sugar"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "紅豆和糯米分別洗淨，浸泡約 2 小時後瀝乾；陳皮用暖水浸軟，刮去內側白瓤並切細。",
        "把紅豆、糯米、陳皮和 1,000 毫升清水放入鍋中，大火煮滾。",
        "轉細火半蓋鍋蓋煮 75–90 分鐘，間中攪拌，至紅豆爆開、糯米煮融並呈濃稠沙狀。",
        "加入冰糖和鹽，攪拌至完全溶化，再以細火煮 3 分鐘。",
        "熄火後稍等 5 分鐘，拌勻並趁暖享用。"
      ],
      "en": [
        "Rinse the adzuki beans and glutinous rice separately, soak for about 2 hours, then drain. Soak the tangerine peel in warm water until soft, scrape away the white pith, and finely chop it.",
        "Put the beans, rice, tangerine peel, and 1,000 ml water in a pot and bring to a boil over high heat.",
        "Partially cover and simmer over low heat for 75–90 minutes, stirring occasionally, until the beans burst and the rice breaks down into a thick, creamy paste.",
        "Stir in the rock sugar and salt until fully dissolved, then simmer gently for 3 minutes.",
        "Turn off the heat, rest for 5 minutes, stir well, and serve warm."
      ]
    },
    "tip": {
      "zh": "刮走陳皮內側白瓤可減少苦澀；紅豆煮至自然爆開才會有綿滑起沙的口感。",
      "en": "Scraping off the peel’s white pith helps prevent bitterness; let the beans burst naturally for the signature creamy, sandy texture."
    }
  },
  {
    "id": "new-mango-sago",
    "name": {
      "zh": "芒果西米露",
      "en": "Mango Sago Pudding"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "香甜芒果打成幼滑果蓉，配上彈牙西米、椰奶及淡奶，冰凍後清爽香濃，是經典港式甜品。",
      "en": "Silky-sweet mango purée meets chewy sago, coconut milk and evaporated milk in this refreshing, creamy Hong Kong-style dessert, served chilled."
    },
    "baseServings": 2,
    "cost": 35,
    "time": 45,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "芒果（去皮去核）",
          "en": "mango, peeled and pitted"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "小西米（乾）",
          "en": "small sago pearls, dry"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "椰奶",
          "en": "coconut milk"
        },
        "qty": 120,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "淡奶",
          "en": "evaporated milk"
        },
        "qty": 80,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "sugar"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "青檸汁",
          "en": "lime juice"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "芒果去皮去核，切出約 60 克小粒留作配料；其餘約 240 克切件備用。",
        "煲一鍋足量清水至沸騰，加入小西米，以中火煮約 10 分鐘並不時攪拌；關火加蓋焗 5–8 分鐘，至西米中心轉透明。",
        "將西米隔水，放在流動冷水下沖洗至涼，瀝乾備用。",
        "把約 240 克芒果、椰奶、淡奶、砂糖及青檸汁放入攪拌機，打至幼滑；試味後按喜好調整甜度。",
        "將芒果蓉與西米拌勻，分入兩碗，放上預留的芒果粒；冷藏至少 20 分鐘後食用。"
      ],
      "en": [
        "Peel and pit the mango. Cut about 60 g into small cubes for topping and set aside; cut the remaining roughly 240 g into chunks.",
        "Bring a generous pot of plain water to a boil. Add the small sago pearls and simmer for about 10 minutes, stirring occasionally; turn off the heat, cover and let stand for 5–8 minutes, until the centres turn translucent.",
        "Drain the sago and rinse under cool running water until chilled. Drain well and set aside.",
        "Blend the roughly 240 g mango chunks with the coconut milk, evaporated milk, sugar and lime juice until smooth. Taste and adjust the sweetness to your liking.",
        "Fold the mango purée together with the sago, divide between two bowls and top with the reserved mango cubes. Chill for at least 20 minutes before serving."
      ]
    },
    "tip": {
      "zh": "西米要煮至中心完全透明才夠彈；若仍見白點，可加蓋多焗數分鐘。建議煮好後即沖冷水並瀝乾，避免黏成一團。",
      "en": "Cook the sago until the centres are fully translucent for the best chewy texture; if white dots remain, cover and steep for a few more minutes. Rinse and drain it promptly after cooking to keep the pearls separate."
    }
  },
  {
    "id": "new-tofu-pudding-ginger",
    "name": {
      "zh": "薑汁豆腐花",
      "en": "Tofu Pudding with Ginger Syrup"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "以嫩滑豆腐花配上自家煮的薑糖漿，甜香帶微辣，暖胃又簡單，適合做家常甜品。",
      "en": "Silky tofu pudding is served with a quick homemade ginger syrup, balancing gentle sweetness with a warming ginger bite in an easy home-style dessert."
    },
    "baseServings": 2,
    "cost": 20,
    "time": 15,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "盒裝豆腐花",
          "en": "Ready-made tofu pudding"
        },
        "qty": 400,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "新鮮薑",
          "en": "Fresh ginger"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無糖豆漿",
          "en": "Unsweetened soy milk"
        },
        "qty": 60,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "黃糖",
          "en": "Brown sugar"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "蜜糖",
          "en": "Honey"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "薑洗淨刮皮，磨蓉後隔出薑汁，留起薑蓉備用。",
        "將薑汁、薑蓉、黃糖及蜜糖放入小鍋，以細火加熱並不時攪拌，煮至糖溶、糖漿略為濃稠，約 4 分鐘；避免煮焦。",
        "豆腐花連同盒內可食用的汁液分成兩碗，各加入 30 毫升無糖豆漿，隔水或用微波爐以低功率溫熱至暖，不要煮滾，以免變粗糙。",
        "把暖薑糖漿平均淋在兩碗豆腐花上，趁暖享用。"
      ],
      "en": [
        "Rinse and peel the ginger, grate it, then strain out the juice and set the grated ginger aside.",
        "Put the ginger juice, grated ginger, brown sugar and honey in a small pan. Warm over low heat, stirring occasionally, until the sugar dissolves and the syrup thickens slightly, about 4 minutes; do not let it scorch.",
        "Divide the tofu pudding, including any edible liquid in its package, between two bowls and add 30 ml unsweetened soy milk to each. Warm gently in a bain-marie or microwave on low power until just warm; do not boil, or the texture may turn grainy.",
        "Spoon the warm ginger syrup evenly over the two bowls of tofu pudding and serve warm."
      ]
    },
    "tip": {
      "zh": "薑汁糖漿可按口味調整薑的份量；加熱豆腐花時只需溫暖即可，保持入口嫩滑。",
      "en": "Adjust the amount of ginger to taste. Warm the tofu pudding only until just heated through to keep it silky."
    }
  },
  {
    "id": "new-steamed-egg-custard",
    "name": {
      "zh": "蒸水蛋甜品",
      "en": "Chinese Steamed Egg Custard"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "以雞蛋、牛奶和淡奶蒸成細滑柔嫩的中式甜蛋羹，甜度清雅，趁暖或放涼享用皆可。",
      "en": "A silky Chinese-style steamed egg custard made with eggs, milk and evaporated milk, delicately sweet and lovely served warm or chilled."
    },
    "baseServings": 2,
    "cost": 10,
    "time": 25,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "雞蛋",
          "en": "Egg"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "全脂牛奶",
          "en": "Whole milk"
        },
        "qty": 150,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "淡奶",
          "en": "Evaporated milk"
        },
        "qty": 50,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "Granulated sugar"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 0.3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "把雞蛋輕輕打散，不要打出太多泡沫。",
        "將牛奶、淡奶、砂糖和鹽放入小鍋，以小火加熱並攪拌至砂糖溶化；奶液微暖即可，切勿煮沸，然後放涼至不燙手。",
        "一邊輕輕攪拌蛋液，一邊慢慢倒入奶液，拌勻後用細篩過濾一次，讓蛋羹口感更細滑。",
        "把蛋奶液平均倒入兩個耐熱小碗，蓋上碟或耐熱保鮮膜，避免蒸氣水滴落入表面。",
        "放入已冒蒸氣的蒸鍋，以細火蒸約12至15分鐘；蛋羹中央凝固但仍微微晃動便熟，取出稍放暖後享用，或冷藏後食用。"
      ],
      "en": [
        "Gently beat the eggs until blended, taking care not to create too much foam.",
        "Place the milk, evaporated milk, sugar and salt in a small pan. Warm over low heat, stirring until the sugar dissolves; do not let the milk mixture boil. Set aside until no longer hot to the touch.",
        "Stir the egg gently while slowly pouring in the milk mixture. Mix well, then strain once through a fine sieve for a silky custard.",
        "Divide the egg-and-milk mixture evenly between two heatproof bowls. Cover each with a plate or heatproof cling film to keep condensation from dripping onto the surface.",
        "Set the bowls in a steamer once it is producing steam and steam over low heat for about 12–15 minutes. The custard is ready when the centre is set but still has a slight wobble. Let it cool briefly before serving warm, or chill before serving."
      ]
    },
    "tip": {
      "zh": "蒸時保持細火，並避免水滾得太猛；蛋液過篩和奶液放涼後才混合，有助減少氣孔，令口感更嫩滑。",
      "en": "Keep the steam gentle rather than vigorous. Straining the mixture and cooling the milk mixture before combining it with the eggs help prevent bubbles and keep the custard tender."
    }
  },
  {
    "id": "new-black-sesame-tangyuan",
    "name": {
      "zh": "黑芝麻湯圓",
      "en": "Black Sesame Glutinous Rice Dumplings"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "chinese",
    "premium": false,
    "description": {
      "zh": "軟糯的糯米外皮包住香濃黑芝麻餡，煮至浮起後趁熱享用，是暖心的中式甜品。",
      "en": "Soft, chewy glutinous rice dumplings encase a rich black sesame filling. Serve them hot for a comforting Chinese dessert."
    },
    "baseServings": 2,
    "cost": 18,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "糯米粉",
          "en": "Glutinous rice flour"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "黑芝麻",
          "en": "Black sesame seeds"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "全脂牛奶",
          "en": "Whole milk"
        },
        "qty": 75,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "Granulated sugar"
        },
        "qty": 24,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽牛油",
          "en": "Unsalted butter"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "用白鑊以中小火炒香黑芝麻約 3 至 4 分鐘，期間不斷翻炒；聞到香氣後離火放涼。",
        "把黑芝麻、砂糖和鹽磨成細粉，加入已軟化的無鹽牛油拌勻，冷藏約 15 分鐘至餡料結實；分成 8 份搓圓。",
        "將全脂牛奶加熱至微暖，逐少倒入糯米粉，一邊拌一邊搓成柔軟、不黏手的粉糰；若偏乾，可用手揉勻後稍作靜置。",
        "把粉糰分成 8 份，逐份搓圓後壓扁，包入一份黑芝麻餡，收口捏緊並搓圓；保持其餘粉糰覆蓋，避免乾裂。",
        "煮滾一鍋水，放入湯圓後輕輕推動以免黏底；轉中火煮至湯圓浮起，再續煮約 2 分鐘，撈起趁熱食用。"
      ],
      "en": [
        "Toast the black sesame seeds in a dry pan over medium-low heat for 3–4 minutes, stirring constantly. Take them off the heat once fragrant and let them cool.",
        "Grind the sesame seeds with the sugar and salt to a fine powder. Mix in the softened unsalted butter, then chill for about 15 minutes until firm; divide and roll into 8 portions.",
        "Warm the whole milk until just lukewarm. Gradually pour it into the glutinous rice flour, mixing and kneading until a soft, non-sticky dough forms. If it feels dry, knead it thoroughly and let it rest briefly.",
        "Divide the dough into 8 portions. Roll each into a ball, flatten it, enclose one portion of sesame filling, pinch the seam closed and roll smooth. Keep the remaining dough covered to prevent it drying out.",
        "Bring a pot of water to a boil. Add the dumplings and gently nudge them to prevent sticking; reduce to medium heat and cook until they float, then continue for about 2 minutes. Serve hot."
      ]
    },
    "tip": {
      "zh": "包餡時如芝麻餡變軟，可再冷藏數分鐘；封口要捏實，避免煮時漏餡。牛奶只需微暖，太熱會令粉糰變得難以搓揉。",
      "en": "If the sesame filling softens while you work, chill it for a few more minutes. Seal each dumpling firmly to prevent leaks, and keep the milk only lukewarm so the dough stays easy to handle."
    }
  },
  {
    "id": "new-apple-crumble",
    "name": {
      "zh": "英式蘋果金寶",
      "en": "British Apple Crumble"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "western",
    "premium": false,
    "description": {
      "zh": "蘋果拌上檸檬汁與肉桂，再鋪上牛油燕麥酥粒焗至金黃，酸甜果香配鬆脆頂層，是簡單暖心的英式甜品。",
      "en": "Tart apples tossed with lemon and cinnamon are baked beneath a golden, buttery oat crumble for a comforting British dessert with a crisp top and soft, fragrant fruit."
    },
    "baseServings": 2,
    "cost": 25,
    "time": 45,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "蘋果（去芯去皮）",
          "en": "apple, peeled and cored"
        },
        "qty": 300,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "all-purpose flour"
        },
        "qty": 75,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "無鹽牛油（凍）",
          "en": "unsalted butter, chilled"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "燕麥片",
          "en": "rolled oats"
        },
        "qty": 20,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "granulated sugar"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "肉桂粉",
          "en": "ground cinnamon"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬汁",
          "en": "lemon juice"
        },
        "qty": 10,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "預熱焗爐至 190°C。將蘋果切成約 1.5 厘米小粒，放入焗盤，加入檸檬汁、肉桂粉及 15 克砂糖拌勻。",
        "將中筋麵粉、燕麥片、餘下 20 克砂糖及鹽放入大碗，拌勻。",
        "加入切粒凍牛油，用指尖搓入粉料，至混合物呈粗粒狀，仍帶少量較大的酥粒。",
        "把酥粒均勻鋪在蘋果上，不要壓實。將焗盤放入焗爐中層，焗 30 至 35 分鐘，直至表面金黃、蘋果餡冒泡。",
        "出爐後放涼約 5 分鐘再分成兩份享用，讓果餡稍為定形，酥頂亦保持鬆脆。"
      ],
      "en": [
        "Preheat the oven to 190°C. Cut the apples into roughly 1.5 cm pieces and place them in a baking dish. Toss with the lemon juice, cinnamon and 15 g of the sugar.",
        "In a large bowl, mix the all-purpose flour, rolled oats, remaining 20 g sugar and salt.",
        "Add the chilled diced butter. Rub it into the dry mixture with your fingertips until coarse crumbs form, leaving a few larger crumble pieces.",
        "Scatter the crumble evenly over the apples without pressing it down. Bake on the middle rack for 30–35 minutes, until the top is golden and the fruit is bubbling.",
        "Leave to cool for about 5 minutes, then divide between two servings. This lets the fruit filling settle while the topping stays crisp."
      ]
    },
    "tip": {
      "zh": "牛油要保持冰凍，並用指尖快速搓成粗粒，避免酥頂變成實心麵糰；蘋果餡冒泡而酥頂金黃便可出爐。",
      "en": "Keep the butter cold and work it in quickly with your fingertips so the topping stays crumbly rather than doughy. The crumble is ready when the top is golden and the apple filling bubbles at the edges."
    }
  },
  {
    "id": "new-lemon-yogurt-cake",
    "name": {
      "zh": "檸檬乳酪蛋糕",
      "en": "Lemon Yogurt Cake"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "western",
    "premium": false,
    "description": {
      "zh": "以乳酪和鮮檸檬汁製成的小份蛋糕，口感柔軟濕潤，帶清新的微酸檸檬香，適合兩人分享。",
      "en": "A small-batch cake made with yogurt and fresh lemon juice. It is tender and moist, with a bright, gently tart citrus flavour—just right for two to share."
    },
    "baseServings": 2,
    "cost": 20,
    "time": 40,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "原味乳酪",
          "en": "Plain yogurt"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雞蛋（去殼）",
          "en": "Egg, without shell"
        },
        "qty": 50,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "All-purpose flour"
        },
        "qty": 75,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "檸檬汁",
          "en": "Lemon juice"
        },
        "qty": 15,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "Granulated sugar"
        },
        "qty": 40,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "Neutral vegetable oil"
        },
        "qty": 18,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "泡打粉",
          "en": "Baking powder"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "焗爐預熱至攝氏175度。準備一個約12厘米的小蛋糕模，內壁薄薄塗油並鋪好焗爐紙。",
        "將雞蛋和砂糖放入大碗，攪打至均勻；加入乳酪、檸檬汁和植物油，拌勻。",
        "把中筋麵粉、泡打粉和鹽混合，篩入濕材料中，以刮刀輕輕拌至剛好沒有乾粉；不要過度攪拌。",
        "將麵糊倒入蛋糕模，輕敲模具一次排走較大的氣泡，放入焗爐中層焗約25至30分鐘。",
        "以竹籤插入蛋糕中心，抽出時沒有濕麵糊便表示熟透。取出放在模內待10分鐘，再脫模放涼後切件享用。"
      ],
      "en": [
        "Preheat the oven to 175°C. Lightly oil the inside of a roughly 12 cm cake tin and line it with baking paper.",
        "Whisk the egg and sugar together in a bowl until combined. Add the yogurt, lemon juice and vegetable oil, then mix well.",
        "Combine the flour, baking powder and salt, then sift them into the wet mixture. Fold gently just until no dry flour remains; do not overmix.",
        "Pour the batter into the tin and tap it once to release any large air bubbles. Bake on the middle rack for about 25–30 minutes.",
        "Insert a skewer into the centre; the cake is done when it comes out without wet batter. Leave it in the tin for 10 minutes, then turn it out, cool and slice to serve."
      ]
    },
    "tip": {
      "zh": "乳酪和雞蛋先回溫，較容易拌勻；麵粉加入後只需輕手拌合，蛋糕會更鬆軟。各焗爐火力不同，接近25分鐘時可開始檢查。",
      "en": "Bring the yogurt and egg to room temperature so they combine easily. Fold in the flour gently for a softer crumb. Ovens vary, so start checking the cake at around 25 minutes."
    }
  },
  {
    "id": "new-dark-chocolate-mousse",
    "name": {
      "zh": "黑朱古力慕絲",
      "en": "Dark Chocolate Mousse"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "western",
    "premium": false,
    "description": {
      "zh": "濃郁黑朱古力配上輕盈忌廉，入口幼滑、甜度適中，是簡單而經典的西式甜品。",
      "en": "Rich dark chocolate folded with light cream makes this classic Western dessert smooth, airy, and pleasantly balanced in sweetness."
    },
    "baseServings": 2,
    "cost": 28,
    "time": 210,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "黑朱古力（約 70% 可可）",
          "en": "Dark chocolate (about 70% cocoa)"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "淡忌廉",
          "en": "Heavy cream"
        },
        "qty": 160,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "蛋黃",
          "en": "Egg yolks"
        },
        "qty": 36,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "Granulated sugar"
        },
        "qty": 18,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雲呢拿香油",
          "en": "Vanilla extract"
        },
        "qty": 2,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "Salt"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "將黑朱古力切碎，放入耐熱碗；把 40 毫升淡忌廉加熱至微暖，倒入朱古力中，靜置 1 分鐘後拌至順滑，稍放涼。",
        "把蛋黃、砂糖和鹽放入耐熱碗，隔着微滾的熱水持續攪拌至混合物達 71°C；離火後拌入雲呢拿香油。",
        "將蛋黃混合物分兩次拌入已放涼的朱古力，攪至均勻。",
        "把餘下 120 毫升淡忌廉打至軟身企身，分兩次輕手摺入朱古力混合物，保留空氣感。",
        "分裝入兩個小杯，蓋好冷藏至少 3 小時至凝固；食用前取出即可。"
      ],
      "en": [
        "Finely chop the dark chocolate and place it in a heatproof bowl. Warm 40 ml of the cream until just warm, pour it over the chocolate, leave for 1 minute, then stir until smooth; let it cool slightly.",
        "Put the egg yolks, sugar, and salt in a heatproof bowl. Whisk continuously over gently simmering water until the mixture reaches 71°C. Remove from the heat and stir in the vanilla extract.",
        "Fold the egg-yolk mixture into the cooled chocolate in two additions, mixing until even.",
        "Whip the remaining 120 ml of cream to soft peaks. Gently fold it into the chocolate mixture in two additions, keeping it airy.",
        "Divide between two small cups, cover, and refrigerate for at least 3 hours until set. Serve chilled."
      ]
    },
    "tip": {
      "zh": "隔水加熱蛋黃時用食物溫度計確認達 71°C，並持續攪拌；摺入忌廉時動作輕柔，慕絲會更蓬鬆。",
      "en": "Use a food thermometer to confirm the yolk mixture reaches 71°C while whisking continuously. Fold in the cream gently to keep the mousse light and airy."
    }
  },
  {
    "id": "new-matcha-pudding",
    "name": {
      "zh": "日式抹茶布甸",
      "en": "Japanese Matcha Pudding"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "international",
    "country": "japan",
    "premium": false,
    "description": {
      "zh": "以抹茶調和香濃蛋奶糊，冷藏至滑嫩凝固；茶香清雅，奶味柔和，作為飯後甜品剛剛好。",
      "en": "A smooth, softly set custard made with creamy milk and fragrant matcha. Its gentle tea flavour and mellow richness make it a lovely chilled dessert."
    },
    "baseServings": 2,
    "cost": 22,
    "time": 270,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "全脂牛奶",
          "en": "Whole milk"
        },
        "qty": 200,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "淡忌廉",
          "en": "Heavy cream"
        },
        "qty": 100,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "雞蛋",
          "en": "Egg"
        },
        "qty": 100,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "抹茶粉",
          "en": "Matcha powder"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "魚膠粉",
          "en": "Gelatin powder"
        },
        "qty": 4,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "Sugar"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "幼鹽",
          "en": "Fine salt"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "從牛奶總量中取約 30 毫升，倒入小碗，均勻灑上魚膠粉，靜置 5 分鐘至吸收；另用約 20 毫升牛奶把抹茶粉攪成順滑濃糊。",
        "將雞蛋打散但不要打起泡。小鍋加入餘下牛奶、淡忌廉、砂糖和幼鹽，以中小火加熱至冒蒸氣、未沸騰便離火。",
        "一邊攪拌雞蛋，一邊慢慢倒入約一半熱奶液；再將蛋奶液倒回鍋中，以小火持續攪拌加熱至 71°C，立即離火，避免煮沸。",
        "加入已膨脹的魚膠及抹茶糊，攪拌至完全溶化均勻；隔篩倒入兩個小杯，放涼至室溫。",
        "蓋好冷藏至少 4 小時，待布甸凝固並充分冰涼後享用。"
      ],
      "en": [
        "Take about 30 ml of the measured milk, pour it into a small bowl, and sprinkle the gelatin evenly over it. Leave for 5 minutes to bloom. Separately, stir the matcha with about 20 ml of the milk into a smooth paste.",
        "Beat the eggs just until combined, without making them foamy. Put the remaining milk, heavy cream, sugar, and salt in a small saucepan. Warm over medium-low heat until steaming but not boiling, then remove from the heat.",
        "Whisking the eggs constantly, slowly pour in about half of the hot milk mixture. Pour the tempered egg mixture back into the saucepan and cook over low heat, stirring continuously, until it reaches 71°C. Remove from the heat immediately; do not boil.",
        "Stir in the bloomed gelatin and matcha paste until fully dissolved and evenly mixed. Strain into two small serving cups and let cool to room temperature.",
        "Cover and refrigerate for at least 4 hours, until the puddings are set and thoroughly chilled, then serve."
      ]
    },
    "tip": {
      "zh": "抹茶先用少量牛奶調成糊，可減少結粒；加熱蛋奶糊時用低火並持續攪拌，口感會更細滑。",
      "en": "Mixing the matcha with a little milk first helps prevent lumps. Keep the heat low and stir constantly while cooking the custard for a finer, silkier texture."
    }
  },
  {
    "id": "new-korean-hotteok",
    "name": {
      "zh": "韓式蜜糖肉桂煎餅",
      "en": "Korean Honey Cinnamon Hotteok"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "international",
    "country": "korea",
    "premium": false,
    "description": {
      "zh": "韓式街頭甜點煎餅，外層煎得金黃微脆，內餡是融化的蜜糖風味肉桂糖與花生，熱食特別香甜。",
      "en": "A Korean street-style sweet pancake, pan-fried until golden and lightly crisp, with a molten honey-like brown sugar, cinnamon and peanut centre. Best served warm."
    },
    "baseServings": 2,
    "cost": 20,
    "time": 75,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "中筋麵粉",
          "en": "all-purpose flour"
        },
        "qty": 150,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "糯米粉",
          "en": "glutinous rice flour"
        },
        "qty": 30,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "全脂牛奶",
          "en": "whole milk"
        },
        "qty": 140,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "即溶酵母",
          "en": "instant yeast"
        },
        "qty": 3,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "花生碎",
          "en": "chopped peanuts"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "黃糖",
          "en": "brown sugar"
        },
        "qty": 45,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "肉桂粉",
          "en": "ground cinnamon"
        },
        "qty": 2,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 1,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "植物油",
          "en": "vegetable oil"
        },
        "qty": 20,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "將牛奶稍微加暖至微溫（不可燙手），拌入即溶酵母，靜置約 5 分鐘。",
        "把中筋麵粉、糯米粉和鹽放入大碗，倒入酵母牛奶，攪拌至沒有乾粉；蓋好後放在溫暖處發酵約 50 分鐘，至麵糰明顯膨脹。",
        "將黃糖、肉桂粉和花生碎拌勻作餡料。手上抹少量食譜內的油，將麵糰分成 4 份，逐份壓平，包入餡料並收口捏緊。",
        "平底鑊以中小火加熱，加入食譜內剩餘的植物油，放入煎餅收口朝下煎約 2 分鐘至底部金黃。",
        "將煎餅翻面，以鍋鏟輕輕壓扁，再煎約 2 分鐘；間中翻面，煎至兩面金黃、糖餡融化及中心熟透，即可趁熱享用。"
      ],
      "en": [
        "Gently warm the milk until just lukewarm, not hot to the touch. Stir in the instant yeast and leave for about 5 minutes.",
        "Combine the all-purpose flour, glutinous rice flour and salt in a large bowl. Pour in the yeast milk and mix until no dry flour remains. Cover and let rise in a warm place for about 50 minutes, until noticeably puffy.",
        "Mix the brown sugar, cinnamon and chopped peanuts for the filling. Lightly oil your hands using some of the measured oil. Divide the dough into 4 pieces, flatten each, fill with the mixture and pinch the seams firmly closed.",
        "Heat a frying pan over medium-low heat and add the remaining measured vegetable oil. Place the pancakes seam-side down and cook for about 2 minutes, until golden underneath.",
        "Turn each pancake over and press gently with a spatula to flatten. Cook for about 2 minutes more, turning occasionally, until both sides are golden and the sugar filling has melted and the centres are cooked through. Serve warm."
      ]
    },
    "tip": {
      "zh": "麵糰會較黏，手上薄薄抹油即可，避免額外加粉令煎餅變硬。封口要捏緊，並以中小火慢煎，避免外層焦黑而內餡未融。",
      "en": "The dough is meant to be sticky; lightly oil your hands rather than adding extra flour, which can make the pancakes tough. Seal each parcel well and cook over medium-low heat so the outside does not burn before the filling melts."
    }
  },
  {
    "id": "new-mexican-rice-pudding",
    "name": {
      "zh": "墨西哥肉桂奶米布甸",
      "en": "Mexican Cinnamon Rice Pudding"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "international",
    "country": "mexico",
    "premium": false,
    "description": {
      "zh": "以白米慢煮至柔軟濃滑，加入牛奶、煉奶式蒸發奶、肉桂及提子乾，呈現墨西哥 arroz con leche 溫暖香甜的家常風味。",
      "en": "White rice is gently simmered until tender and creamy with milk, evaporated milk, cinnamon and raisins for the warm, comforting sweetness of Mexican arroz con leche."
    },
    "baseServings": 2,
    "cost": 20,
    "time": 45,
    "difficulty": 2,
    "ingredients": [
      {
        "name": {
          "zh": "白米",
          "en": "white rice"
        },
        "qty": 80,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "全脂牛奶",
          "en": "whole milk"
        },
        "qty": 400,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "淡奶",
          "en": "evaporated milk"
        },
        "qty": 120,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "提子乾",
          "en": "raisins"
        },
        "qty": 25,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "granulated sugar"
        },
        "qty": 22,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "肉桂粉",
          "en": "ground cinnamon"
        },
        "qty": 1.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "鹽",
          "en": "salt"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雲呢拿香精",
          "en": "vanilla extract"
        },
        "qty": 3,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "steps": {
      "zh": [
        "白米用清水快速沖洗一次並瀝乾，避免過度沖洗，以保留米粒表面的澱粉，令布甸更濃滑。",
        "將牛奶、淡奶、白米及鹽放入厚底鍋，以中火加熱至鍋邊開始冒小泡，期間攪拌以免黏底。",
        "轉至最小火，半掩鍋蓋煮約25分鐘，每隔數分鐘攪拌鍋底，直至米粒軟熟而混合物呈濃稠狀。",
        "加入砂糖、肉桂粉及提子乾，保持小火再煮約5分鐘並經常攪拌；如質地太稠，可再煮至米粒剛好柔軟、仍帶流動感。",
        "熄火後拌入雲呢拿香精，靜置5分鐘讓布甸稍為收濃，再趁暖食用；放涼後亦可冷藏享用。"
      ],
      "en": [
        "Rinse the rice quickly once and drain well. Avoid excessive rinsing so some surface starch remains to help make the pudding creamy.",
        "Combine the milk, evaporated milk, rice and salt in a heavy-based saucepan. Heat over medium heat until small bubbles appear around the edge, stirring to prevent sticking.",
        "Reduce the heat to very low, partially cover and cook for about 25 minutes, stirring the bottom every few minutes, until the rice is tender and the mixture is thick.",
        "Stir in the sugar, ground cinnamon and raisins. Simmer for about 5 minutes, stirring frequently; cook until the rice is just soft and the pudding is still slightly loose, as it will thicken further.",
        "Remove from the heat and stir in the vanilla extract. Rest for 5 minutes to thicken slightly, then serve warm or chill after cooling."
      ]
    },
    "tip": {
      "zh": "煮奶米時要用最小火並勤攪拌，牛奶容易黏底；布甸熱時應比想要的成品稍稀，冷卻後會自然變濃。",
      "en": "Keep the heat very low and stir often because milk can catch on the pan. The pudding should look slightly looser than your desired final texture while hot, as it thickens as it cools."
    }
  },
  {
    "id": "new-panna-cotta",
    "name": {
      "zh": "意式雲呢拿奶凍",
      "en": "Italian Vanilla Panna Cotta"
    },
    "category": "dessert",
    "role": "dessert",
    "cuisine": "international",
    "country": "italy",
    "premium": false,
    "description": {
      "zh": "以忌廉和牛奶製成柔滑奶凍，帶有香濃雲呢拿香氣；冷藏後口感細膩，適合作為清爽的意式甜品。",
      "en": "A smooth, gently set dessert made with cream and milk, fragrant with vanilla. Chilled until delicate and silky, it makes a simple Italian-style treat."
    },
    "baseServings": 2,
    "cost": 25,
    "time": 255,
    "difficulty": 1,
    "ingredients": [
      {
        "name": {
          "zh": "淡忌廉",
          "en": "heavy cream"
        },
        "qty": 250,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "全脂牛奶",
          "en": "whole milk"
        },
        "qty": 100,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      },
      {
        "name": {
          "zh": "魚膠粉",
          "en": "gelatin powder"
        },
        "qty": 5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "雲呢拿香油",
          "en": "vanilla extract"
        },
        "qty": 5,
        "unit": {
          "zh": "毫升",
          "en": "ml"
        }
      }
    ],
    "seasonings": [
      {
        "name": {
          "zh": "砂糖",
          "en": "granulated sugar"
        },
        "qty": 35,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      },
      {
        "name": {
          "zh": "幼鹽",
          "en": "fine salt"
        },
        "qty": 0.5,
        "unit": {
          "zh": "克",
          "en": "g"
        }
      }
    ],
    "steps": {
      "zh": [
        "從牛奶中量出30毫升，倒入小碗，均勻灑上魚膠粉，靜置5分鐘讓魚膠粉吸收牛奶並膨脹。",
        "將淡忌廉、餘下的70毫升牛奶、砂糖和幼鹽放入小鍋，以中小火加熱並攪拌至砂糖溶化、鍋邊開始冒蒸氣；不要煮沸。",
        "熄火，加入已膨脹的魚膠粉，攪拌至完全溶解，再拌入雲呢拿香油。",
        "將混合液平均倒入兩個小杯，放涼至室溫後蓋好，冷藏至少4小時，直至奶凍凝固。",
        "冷藏後直接以杯盛上享用；輕輕搖動杯子，奶凍應呈柔滑而微微晃動的狀態。"
      ],
      "en": [
        "Measure 30 ml of the milk into a small bowl. Sprinkle the gelatin powder evenly over it and leave for 5 minutes to bloom.",
        "Put the cream, the remaining 70 ml milk, sugar, and salt in a small saucepan. Warm over medium-low heat, stirring until the sugar dissolves and steam begins to rise at the edges; do not boil.",
        "Remove from the heat. Stir in the bloomed gelatin until completely dissolved, then mix in the vanilla extract.",
        "Divide the mixture evenly between two small glasses. Let cool to room temperature, cover, and refrigerate for at least 4 hours, until set.",
        "Serve chilled in the glasses. When gently shaken, the panna cotta should look silky and have a slight wobble."
      ]
    },
    "tip": {
      "zh": "加熱忌廉牛奶時切勿煮沸，以免影響奶凍的細滑口感；魚膠粉要先在冷牛奶中浸潤，並在熱奶液中徹底溶解，凝固才會均勻。",
      "en": "Avoid boiling the cream and milk to keep the texture smooth. Bloom the gelatin in cold milk first, then dissolve it fully in the warm mixture for an even set."
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 58,
    "cuisine": "chinese",
    "description": {
      "en": "A comforting Hong Kong-style home-cooked pot of tender beef in a rich satay sauce, with glass noodles that soak up the savoury broth. Serve with rice or enjoy on its own.",
      "zh": "以香濃沙嗲醬汁煮成的港式家常煲菜，肥牛嫩滑，粉絲吸滿惹味湯汁，適合配白飯或直接享用。"
    },
    "difficulty": 2,
    "id": "hk-satay-beef-glass-noodle-pot",
    "ingredients": [
      {
        "name": {
          "en": "thinly sliced beef",
          "zh": "肥牛片"
        },
        "qty": 250,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "mung bean glass noodles",
          "zh": "綠豆粉絲"
        },
        "qty": 100,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "onion",
          "zh": "洋蔥"
        },
        "qty": 0.5,
        "unit": {
          "en": "piece",
          "zh": "個"
        }
      },
      {
        "name": {
          "en": "Chinese cabbage",
          "zh": "白菜"
        },
        "qty": 150,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "fresh shiitake mushrooms",
          "zh": "鮮冬菇"
        },
        "qty": 4,
        "unit": {
          "en": "pieces",
          "zh": "朵"
        }
      },
      {
        "name": {
          "en": "garlic cloves",
          "zh": "蒜頭"
        },
        "qty": 2,
        "unit": {
          "en": "cloves",
          "zh": "瓣"
        }
      },
      {
        "name": {
          "en": "ginger",
          "zh": "薑"
        },
        "qty": 10,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "cooking oil",
          "zh": "食油"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "name": {
      "en": "Satay Beef and Glass Noodle Pot",
      "zh": "沙嗲肥牛粉絲煲"
    },
    "protein": "beef",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "satay sauce",
          "zh": "沙嗲醬"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "oyster sauce",
          "zh": "蠔油"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "cornstarch",
          "zh": "粟粉"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "sesame oil",
          "zh": "麻油"
        },
        "qty": 0.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "water",
          "zh": "清水"
        },
        "qty": 300,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "steps": {
      "en": [
        "Soak the glass noodles in room-temperature water for about 10 minutes until pliable, then drain. Wash and cut the cabbage into pieces; slice the mushrooms and onion, and finely chop the garlic and ginger.",
        "Mix the satay sauce, light soy sauce, oyster sauce, sugar, cornstarch, sesame oil and water to make the sauce.",
        "Heat the cooking oil in a clay pot or heavy-based pan over medium heat. Stir-fry the garlic, ginger and onion for about 2 minutes until fragrant, then add the mushrooms and cabbage stems and cook for 1 minute.",
        "Pour in the sauce and bring to a boil. Add the cabbage leaves and glass noodles, cover and cook for about 3 minutes, until the noodles absorb some sauce and the cabbage softens.",
        "Add the beef and gently separate the slices. Cook for 1–2 minutes, just until done, then remove from the heat and serve immediately. Avoid overcooking to keep the beef tender."
      ],
      "zh": [
        "粉絲用室溫水浸約10分鐘至軟身，瀝乾；白菜洗淨切段，冬菇切片，洋蔥切絲，蒜頭及薑切碎。",
        "將沙嗲醬、生抽、蠔油、砂糖、粟粉、麻油和清水拌勻成醬汁。",
        "煲仔或厚底鍋中燒熱食油，以中火炒香蒜、薑和洋蔥約2分鐘；加入冬菇和白菜梗炒1分鐘。",
        "倒入醬汁煮滾，加入白菜葉和粉絲，蓋上煮約3分鐘至粉絲吸汁、白菜變軟。",
        "放入肥牛片輕輕撥散，煮約1至2分鐘至剛熟，立即離火上桌；避免久煮以保持牛肉嫩滑。"
      ]
    },
    "time": 25,
    "tip": {
      "en": "Satay sauce varies in saltiness and heat, so start with the stated amount and adjust to taste. Glass noodles continue to absorb liquid; add a splash of hot water if the pot becomes too dry.",
      "zh": "不同品牌沙嗲醬的鹹度和辣度有別，先按食譜份量調味，再試味增減；粉絲會繼續吸汁，如煮得太乾可加少量熱水。"
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 180,
    "cuisine": "chinese",
    "description": {
      "en": "Lamb brisket is blanched to remove excess gaminess, then gently braised with fermented bean curd, chu hou paste and daikon until tender. Bean-curd sticks soak up the rich sauce in this comforting Hong Kong claypot dish, best served with rice.",
      "zh": "羊腩先汆水去羶，再與南乳、柱侯醬及白蘿蔔慢煮至軟腍入味，最後以枝竹吸收濃香醬汁，是適合配白飯的港式家常煲仔菜。"
    },
    "difficulty": 2,
    "id": "hk-lamb-brisket-claypot",
    "ingredients": [
      {
        "name": {
          "en": "Lamb brisket, cut into chunks",
          "zh": "羊腩（切件）"
        },
        "qty": 500,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Daikon, peeled and cut into chunks",
          "zh": "白蘿蔔（去皮切件）"
        },
        "qty": 250,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Dried bean-curd sticks",
          "zh": "枝竹（乾）"
        },
        "qty": 40,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Ginger, sliced",
          "zh": "薑（切片）"
        },
        "qty": 25,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Shallots, lightly crushed",
          "zh": "乾蔥（拍裂）"
        },
        "qty": 2,
        "unit": {
          "en": "pieces",
          "zh": "粒"
        }
      },
      {
        "name": {
          "en": "Garlic cloves, lightly crushed",
          "zh": "蒜頭（拍裂）"
        },
        "qty": 3,
        "unit": {
          "en": "cloves",
          "zh": "瓣"
        }
      },
      {
        "name": {
          "en": "Dried tangerine peel, soaked and scraped",
          "zh": "陳皮（浸軟刮囊）"
        },
        "qty": 1,
        "unit": {
          "en": "small piece",
          "zh": "小片"
        }
      },
      {
        "name": {
          "en": "Water or unsalted stock",
          "zh": "清水或無鹽高湯"
        },
        "qty": 700,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "name": {
      "en": "Hong Kong Lamb Brisket Claypot",
      "zh": "港式羊腩煲"
    },
    "protein": "lamb",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "Red fermented bean curd",
          "zh": "南乳"
        },
        "qty": 1,
        "unit": {
          "en": "cube",
          "zh": "磚"
        }
      },
      {
        "name": {
          "en": "Chu hou paste",
          "zh": "柱侯醬"
        },
        "qty": 1.5,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Oyster sauce",
          "zh": "蠔油"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Light soy sauce",
          "zh": "生抽"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Rock sugar",
          "zh": "冰糖"
        },
        "qty": 10,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Shaoxing wine",
          "zh": "紹興酒"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Ground white pepper",
          "zh": "白胡椒粉"
        },
        "qty": 0.25,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Cooking oil",
          "zh": "食油"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "steps": {
      "en": [
        "Soak the bean-curd sticks in water for about 30 minutes until pliable, then cut into 5 cm lengths. Mash the red fermented bean curd with a little water. Start the lamb in a pot of cold water, bring to a boil and blanch for 5 minutes; drain, rinse and pat dry.",
        "Heat the oil in a pot and fry the ginger, shallots, garlic and tangerine peel until fragrant. Add the lamb and brown lightly, splash in the Shaoxing wine, then stir in the mashed bean curd, chu hou paste, oyster sauce, soy sauce and white pepper.",
        "Add the water or stock and rock sugar. Bring to a boil, cover and simmer gently for about 75 minutes, turning the lamb occasionally; add a little hot water if the pot becomes too dry.",
        "Add the daikon and bean-curd sticks, cover and simmer for a further 30–40 minutes, until the lamb is tender and the daikon has absorbed the sauce. Taste and adjust seasoning as needed, then serve hot."
      ],
      "zh": [
        "枝竹用清水浸約30分鐘至軟身，剪成約5厘米段；南乳加少許水壓成糊狀。羊腩冷水下鍋，煮沸汆水5分鐘，撈起沖洗並瀝乾。",
        "鍋中燒熱油，爆香薑、乾蔥、蒜頭及陳皮；加入羊腩炒至表面微焦，灒紹興酒，再拌入南乳、柱侯醬、蠔油、生抽及白胡椒。",
        "加入清水或高湯及冰糖，煮沸後轉小火，加蓋煮約75分鐘；期間偶爾翻動，水量不足時補少量熱水。",
        "加入白蘿蔔及枝竹，再加蓋煮約30至40分鐘，直至羊腩軟腍、蘿蔔入味；試味後按需要調整鹹度，趁熱上桌。"
      ]
    },
    "time": 150,
    "tip": {
      "en": "Rinse away the scum thoroughly after blanching the lamb. Add the bean-curd sticks near the end so they keep their shape. For a thicker sauce, simmer uncovered briefly at the end; serve with lettuce or steamed rice.",
      "zh": "羊腩汆水後務必沖淨浮沫；枝竹不要太早加入，否則容易煮散。若想醬汁更濃，可在最後開蓋以小火收汁，並配生菜或白飯享用。"
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 85,
    "cuisine": "chinese",
    "description": {
      "en": "Beef brisket is browned, then slowly simmered with Hong Kong-style curry, ginger, garlic, and coconut milk until tender, with potatoes and carrots.",
      "zh": "牛腩先煎香，再以港式咖喱、薑蒜和椰奶慢煮至軟腍，配薯仔和紅蘿蔔享用。"
    },
    "difficulty": 2,
    "id": "hk-curry-beef-brisket",
    "ingredients": [
      {
        "name": {
          "en": "beef brisket",
          "zh": "牛腩"
        },
        "qty": 400,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "potato",
          "zh": "薯仔"
        },
        "qty": 200,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "carrot",
          "zh": "紅蘿蔔"
        },
        "qty": 100,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "onion",
          "zh": "洋蔥"
        },
        "qty": 120,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "ginger",
          "zh": "薑"
        },
        "qty": 20,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "garlic",
          "zh": "蒜頭"
        },
        "qty": 10,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      }
    ],
    "name": {
      "en": "Hong Kong Curry Beef Brisket",
      "zh": "港式咖喱牛腩"
    },
    "protein": "beef",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "curry powder",
          "zh": "咖喱粉"
        },
        "qty": 18,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "curry paste",
          "zh": "咖喱醬"
        },
        "qty": 15,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "coconut milk",
          "zh": "椰奶"
        },
        "qty": 120,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "water or beef stock",
          "zh": "清水或牛肉湯"
        },
        "qty": 600,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 5,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "salt",
          "zh": "鹽"
        },
        "qty": 2,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "cooking oil",
          "zh": "食油"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "steps": {
      "en": [
        "Cut the brisket into roughly 4 cm pieces. Peel and chunk the potato and carrot, slice the onion and ginger, and finely chop the garlic.",
        "Heat the oil in a pot over medium-high heat. Brown the brisket on all sides and set aside. Lower the heat to medium and fry the onion, ginger, and garlic until fragrant. Stir in the curry powder and curry paste for about 1 minute.",
        "Return the brisket to the pot. Add the water or beef stock, light soy sauce, and sugar. Bring to a boil, cover, and simmer gently for about 75 minutes, stirring occasionally. Add a little hot water if the pot becomes dry.",
        "Add the potato and carrot and simmer for about 20 minutes, until the brisket and vegetables are tender. Stir in the coconut milk and cook gently for 3 to 5 minutes. Season with salt and serve with steamed rice."
      ],
      "zh": [
        "牛腩切成約 4 厘米塊，薯仔和紅蘿蔔去皮切塊，洋蔥切片；薑切片，蒜頭剁碎。",
        "鍋中燒熱食油，以中大火把牛腩表面煎至微焦，盛起備用。轉中火炒香洋蔥、薑和蒜頭，加入咖喱粉及咖喱醬炒約 1 分鐘。",
        "牛腩回鍋，加入清水或牛肉湯、生抽和砂糖。煮滾後轉小火，蓋上鍋蓋慢煮約 75 分鐘，期間偶爾攪拌；如水分快乾，可補少量熱水。",
        "加入薯仔和紅蘿蔔，再煮約 20 分鐘至牛腩和蔬菜軟腍。拌入椰奶，小火煮 3 至 5 分鐘，以鹽調味，配白飯享用。"
      ]
    },
    "time": 120,
    "tip": {
      "en": "The brisket is tender when a chopstick slides easily into its thickest piece. For a thicker curry, simmer uncovered to reduce the sauce after the brisket is tender, then stir in the coconut milk.",
      "zh": "牛腩煮至筷子能輕易插入最厚的部分便算軟腍；若想咖喱汁更濃，可先把牛腩煮腍後開蓋收汁，再拌入椰奶。"
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 40,
    "cuisine": "chinese",
    "description": {
      "en": "A tender, savoury Hong Kong home-style pork patty steamed with preserved mustard greens; especially good with steamed rice.",
      "zh": "鹹香梅菜拌入鮮嫩豬肉，蒸出香港家常風味；配白飯享用最合適。"
    },
    "difficulty": 1,
    "id": "hk-mui-choy-pork-patty",
    "ingredients": [
      {
        "name": {
          "en": "Ground pork (with some fat)",
          "zh": "豬肉免治肉（半肥瘦）"
        },
        "qty": 250,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Sweet preserved mustard greens",
          "zh": "甜梅菜"
        },
        "qty": 45,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Ginger",
          "zh": "薑"
        },
        "qty": 8,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      }
    ],
    "name": {
      "en": "Steamed Pork Patty with Preserved Mustard Greens",
      "zh": "梅菜蒸肉餅"
    },
    "protein": "pork",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "Light soy sauce",
          "zh": "生抽"
        },
        "qty": 1.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Sugar",
          "zh": "砂糖"
        },
        "qty": 0.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Cornstarch",
          "zh": "粟粉"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Sesame oil",
          "zh": "麻油"
        },
        "qty": 0.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Ground white pepper",
          "zh": "白胡椒粉"
        },
        "qty": 0.25,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Water",
          "zh": "清水"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "steps": {
      "en": [
        "Soak the preserved mustard greens in water for about 10 minutes and taste; soak longer if very salty. Rinse, squeeze dry and finely chop. Peel and finely dice the ginger.",
        "Add the soy sauce, sugar, cornstarch, sesame oil, white pepper and water to the ground pork. Stir in one direction until the mixture turns sticky, then mix in the greens and ginger.",
        "Spread the mixture on a shallow heatproof plate into a patty about 1.5 cm thick. Once the steamer water is boiling, cover and steam over medium-high heat for 15–18 minutes, until cooked through (71°C at the centre).",
        "Carefully remove the plate and spoon the juices over the patty. Serve hot with steamed rice."
      ],
      "zh": [
        "梅菜浸清水約10分鐘，試味；如偏鹹可再浸一會。洗淨後擠乾水分，切碎。薑去皮切幼粒。",
        "豬肉加入生抽、砂糖、粟粉、麻油、白胡椒粉及清水，朝同一方向攪拌至肉餡黏身；分次拌入梅菜和薑。",
        "把肉餡鋪在淺碟上，整成約1.5厘米厚的肉餅。水滾後放入蒸鍋，蓋好以中大火蒸約15至18分鐘，至中心熟透（中心溫度達71°C）。",
        "小心取出，將碟中肉汁淋回肉餅上，趁熱配白飯享用。"
      ]
    },
    "time": 30,
    "tip": {
      "en": "Saltiness varies by brand. Taste the greens after soaking; if using especially salty greens, soak them longer and reduce the soy sauce.",
      "zh": "梅菜鹹度因品牌而異，浸泡後先試味；若用鹹梅菜，浸久一點並減少生抽。"
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 55,
    "cuisine": "chinese",
    "description": {
      "en": "A homestyle Hong Kong soy-braised chicken gently cooked with light and dark soy, rock sugar, ginger and scallions. The chicken is tender and savoury, and the sauce is delicious over rice.",
      "zh": "以生抽、老抽、冰糖和薑蔥慢火浸煮的港式家常豉油雞，雞肉入味嫩滑，豉油汁可拌飯。"
    },
    "difficulty": 2,
    "id": "hk-soy-sauce-chicken",
    "ingredients": [
      {
        "name": {
          "en": "Chicken leg quarters",
          "zh": "雞髀連髀根"
        },
        "qty": 600,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Ginger",
          "zh": "薑"
        },
        "qty": 25,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Scallions",
          "zh": "蔥"
        },
        "qty": 2,
        "unit": {
          "en": "stalks",
          "zh": "條"
        }
      },
      {
        "name": {
          "en": "Water",
          "zh": "清水"
        },
        "qty": 500,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "name": {
      "en": "Hong Kong Soy Sauce Chicken",
      "zh": "港式豉油雞"
    },
    "protein": "chicken",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "Light soy sauce",
          "zh": "生抽"
        },
        "qty": 80,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "Dark soy sauce",
          "zh": "老抽"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "Rock sugar",
          "zh": "冰糖"
        },
        "qty": 25,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Shaoxing rice wine",
          "zh": "紹興酒"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "steps": {
      "en": [
        "Pat the chicken legs dry. Slice the ginger and cut the scallions into lengths.",
        "Put the water, light and dark soy sauces, rock sugar and Shaoxing wine in a small pot. Add the ginger and scallions, bring to a boil and stir until the sugar dissolves.",
        "Add the chicken. Once the liquid returns to a gentle simmer, cover and cook over the lowest heat for about 20 minutes, turning the chicken once and spooning sauce over it.",
        "Turn off the heat and leave the chicken to steep in the pot for about 10 minutes. Check the thickest part with a food thermometer; it should reach 74°C. If not, simmer gently until fully cooked.",
        "Let the chicken cool slightly, chop into serving pieces and spoon over a little sauce. Bring any remaining sauce to a boil and serve it on the side."
      ],
      "zh": [
        "雞髀抹乾；薑切片，蔥切段。",
        "把清水、生抽、老抽、冰糖和紹興酒放入小鍋，加入薑及蔥段煮滾，攪拌至冰糖溶化。",
        "放入雞髀，待汁液重新微滾後轉最小火，蓋上鍋蓋煮約20分鐘；期間翻面一次，並用豉油汁淋面。",
        "熄火後讓雞肉留在鍋內浸約10分鐘。用食物溫度計量度最厚處，確保達74°C；未達標便再以小火煮至熟透。",
        "取出稍放涼後斬件，淋上少許豉油汁即成；剩餘汁液可煮滾後另碗上桌。"
      ]
    },
    "time": 50,
    "tip": {
      "en": "Choose a pot that fits the chicken snugly so the sauce comes at least halfway up the pieces. Gentle cooking and an occasional turn help the chicken colour and season evenly.",
      "zh": "鍋子以剛好能放入雞件為宜，讓豉油汁覆蓋雞肉一半以上；慢火浸煮並適時翻面，顏色和鹹甜味會更均勻。"
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 75,
    "cuisine": "chinese",
    "description": {
      "en": "A home-style Hong Kong café classic: pan-seared pork chops over rice, covered with tangy tomato and onion sauce, then baked until the cheese is golden and bubbling.",
      "zh": "港式茶餐廳風味的家常焗飯：煎香豬扒鋪在白飯上，淋上酸甜番茄洋蔥汁，再焗至芝士金黃融化。"
    },
    "difficulty": 2,
    "id": "hk-baked-pork-chop-rice",
    "ingredients": [
      {
        "name": {
          "en": "cooked white rice",
          "zh": "熟白飯"
        },
        "qty": 360,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "boneless pork chops",
          "zh": "無骨豬扒"
        },
        "qty": 2,
        "unit": {
          "en": "pieces",
          "zh": "塊"
        }
      },
      {
        "name": {
          "en": "onion",
          "zh": "洋蔥"
        },
        "qty": 100,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "tomatoes",
          "zh": "番茄"
        },
        "qty": 250,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "shredded cheddar cheese",
          "zh": "車打芝士碎"
        },
        "qty": 80,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      }
    ],
    "name": {
      "en": "Hong Kong Baked Pork Chop Rice",
      "zh": "港式焗豬扒飯"
    },
    "protein": "pork",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 10,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "Shaoxing wine",
          "zh": "紹興酒"
        },
        "qty": 10,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "cornstarch",
          "zh": "粟粉"
        },
        "qty": 8,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "ketchup",
          "zh": "茄汁"
        },
        "qty": 40,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "tomato paste",
          "zh": "茄膏"
        },
        "qty": 15,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "chicken stock",
          "zh": "雞湯"
        },
        "qty": 120,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 5,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "salt",
          "zh": "鹽"
        },
        "qty": 3,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "ground white pepper",
          "zh": "白胡椒粉"
        },
        "qty": 1,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "vegetable oil",
          "zh": "植物油"
        },
        "qty": 25,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "steps": {
      "en": [
        "Pat the pork chops dry and gently pound to about 1.5 cm thick. Mix with the light soy sauce, Shaoxing wine, cornstarch, and half the salt and white pepper; marinate for 15 minutes. Slice the onion and dice the tomatoes.",
        "Preheat the oven to 220°C. Heat about 15 ml oil in a frying pan and sear the chops for about 3 minutes per side, until golden and nearly cooked through. Set aside briefly, then cut into thick strips.",
        "Add the remaining oil to the pan and cook the onion until softened, about 2 minutes. Add the tomatoes and cook until juicy. Stir in the ketchup, tomato paste, chicken stock, sugar, and remaining salt and white pepper; simmer for about 5 minutes until slightly thickened.",
        "Divide the cooked rice between two ovenproof dishes. Arrange the pork on top, spoon over the tomato sauce, and sprinkle with cheese. Bake for 10–12 minutes, until the cheese is melted and golden and the sauce is bubbling. Carefully remove and serve."
      ],
      "zh": [
        "將豬扒抹乾，用肉槌或刀背略為拍鬆至厚度約1.5厘米；以生抽、紹興酒、粟粉及一半鹽和白胡椒拌勻，醃15分鐘。洋蔥切絲，番茄切粒。",
        "預熱焗爐至220°C。平底鑊以約15毫升油燒熱，將豬扒每面煎約3分鐘至兩面金黃並基本熟透，盛起稍放涼後切成粗條。",
        "原鑊加入餘下油，炒軟洋蔥約2分鐘，加入番茄炒至出汁；拌入茄汁、茄膏、雞湯、砂糖及餘下鹽和白胡椒，小火煮約5分鐘至醬汁稍濃。",
        "把熟白飯分放入兩個焗盅，鋪上豬扒並淋上番茄醬汁，撒上芝士。焗10至12分鐘，至芝士融化並呈金黃色、醬汁滾起，即可小心取出享用。"
      ]
    },
    "time": 50,
    "tip": {
      "en": "Cooking time depends on chop thickness; check the thickest part is opaque and cooked through. If using freshly cooked rice, let it cool slightly and release excess steam first for a less soggy bake.",
      "zh": "豬扒厚薄會影響熟成時間；切開最厚處確認肉色不透明、沒有生肉感。若飯是新煮的，先稍為攤涼並瀝走多餘水氣，焗出來會更乾身。"
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 55,
    "cuisine": "chinese",
    "description": {
      "en": "A Hong Kong-style home-style chow fun with tender beef, satay sauce and sweet onion, quickly stir-fried over high heat and best served hot.",
      "zh": "港式家常炒河粉，以嫩滑牛肉、沙嗲醬和爽甜洋蔥快炒，鑊氣十足，適合趁熱享用。"
    },
    "difficulty": 2,
    "id": "hk-satay-beef-chow-fun",
    "ingredients": [
      {
        "name": {
          "en": "Fresh ho fun (wide rice noodles)",
          "zh": "鮮河粉"
        },
        "qty": 500,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Beef (tenderloin or flank, thinly sliced against the grain)",
          "zh": "牛肉（牛柳或牛腿肉，逆紋切片）"
        },
        "qty": 200,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Onion",
          "zh": "洋蔥"
        },
        "qty": 100,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Green bell pepper",
          "zh": "青椒"
        },
        "qty": 80,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "spring onion",
          "zh": "蔥"
        },
        "qty": 2,
        "unit": {
          "en": "stalks",
          "zh": "條"
        }
      }
    ],
    "name": {
      "en": "Satay Beef Chow Fun",
      "zh": "沙嗲牛肉炒河粉"
    },
    "protein": "beef",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "Satay sauce",
          "zh": "沙嗲醬"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Light soy sauce",
          "zh": "生抽"
        },
        "qty": 1.5,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Oyster sauce",
          "zh": "蠔油"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Sugar",
          "zh": "糖"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Cornstarch",
          "zh": "粟粉"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Sesame oil",
          "zh": "麻油"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Water",
          "zh": "清水"
        },
        "qty": 3,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Cooking oil",
          "zh": "食油"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "steps": {
      "en": [
        "Mix the beef with 1/2 tablespoon soy sauce, the cornstarch and sesame oil. Marinate for about 10 minutes. Slice the onion, cut the pepper into strips and cut the spring onion into short lengths.",
        "Stir together the satay sauce, remaining soy sauce, oyster sauce, sugar and water. Gently loosen the ho fun; separate any stuck noodles by hand first.",
        "Heat about 1 tablespoon oil in a wok over high heat. Stir-fry the beef until about 70% cooked, then transfer to a plate. Add a little more oil and stir-fry the onion and pepper for about 2 minutes.",
        "Add the noodles and sauce, then toss briskly over high heat for 2–3 minutes until hot and coated. Return the beef to the wok, add the spring onion and toss until the beef is fully cooked; serve at once."
      ],
      "zh": [
        "牛肉加入半湯匙生抽、粟粉及麻油拌勻，醃約10分鐘；洋蔥切絲、青椒切條，蔥切段。",
        "將沙嗲醬、餘下生抽、蠔油、糖和清水拌勻成醬汁；河粉輕輕撥鬆，若黏結可先用手分開。",
        "燒熱鑊，下約一湯匙油，以大火將牛肉炒至約七成熟，盛起；再下少許油，炒香洋蔥和青椒約2分鐘。",
        "加入河粉及醬汁，以大火快速翻炒約2至3分鐘至熱透入味；牛肉回鑊，加入蔥段炒勻，牛肉熟透後立即上碟。"
      ]
    },
    "time": 25,
    "tip": {
      "en": "Ho fun can break easily, so loosen it gently and avoid pressing it repeatedly while frying. Use high heat, and stir-fry in two batches if your wok is small for better wok hei.",
      "zh": "河粉容易碎，撥鬆時要輕手；炒粉用大火並避免不停按壓，若鑊較小可分兩批炒，較易炒出鑊氣。"
    }
  },
  {
    "baseServings": 2,
    "category": "vegetable",
    "cost": 38,
    "cuisine": "chinese",
    "description": {
      "en": "A homestyle vegetarian pot of tender eggplant and tofu in a savoury, gently spicy sauce with the classic fish-fragrant combination of garlic, ginger, chilli bean paste, vinegar and sugar.",
      "zh": "以蒜、薑、辣豆瓣醬、醋和糖調出魚香風味，茄子煮至軟滑，再配嫩豆腐煲成香濃惹味的家常素菜。"
    },
    "difficulty": 2,
    "id": "hk-fish-fragrant-eggplant-tofu-pot",
    "ingredients": [
      {
        "name": {
          "en": "eggplant",
          "zh": "茄子"
        },
        "qty": 300,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "firm tofu",
          "zh": "硬豆腐"
        },
        "qty": 300,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "garlic cloves",
          "zh": "蒜頭"
        },
        "qty": 3,
        "unit": {
          "en": "cloves",
          "zh": "瓣"
        }
      },
      {
        "name": {
          "en": "fresh ginger",
          "zh": "薑"
        },
        "qty": 10,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "spring onions",
          "zh": "蔥"
        },
        "qty": 2,
        "unit": {
          "en": "stalks",
          "zh": "條"
        }
      },
      {
        "name": {
          "en": "red chilli",
          "zh": "紅辣椒"
        },
        "qty": 1,
        "unit": {
          "en": "piece",
          "zh": "隻"
        }
      }
    ],
    "name": {
      "en": "Fish-Fragrant Eggplant and Tofu Pot",
      "zh": "魚香茄子豆腐煲"
    },
    "protein": "vegetable",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "neutral cooking oil",
          "zh": "食油"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "chilli bean paste",
          "zh": "辣豆瓣醬"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Chinese black vinegar",
          "zh": "鎮江香醋"
        },
        "qty": 2,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "cornstarch",
          "zh": "粟粉"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "water",
          "zh": "清水"
        },
        "qty": 120,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "sesame oil",
          "zh": "麻油"
        },
        "qty": 0.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      }
    ],
    "steps": {
      "en": [
        "Wash and cut the eggplant into roughly 4 cm batons. Cut the tofu into 2 cm cubes and pat dry. Finely chop the garlic and ginger; cut the spring onions into lengths and slice the chilli.",
        "Stir together the light soy sauce, black vinegar, sugar, cornstarch and water to make the sauce.",
        "Heat the oil in a wok and stir-fry the eggplant in batches until lightly browned and beginning to soften; set aside. Add the garlic, ginger, chilli and bean paste to the wok and fry over medium-low heat for about 30 seconds until fragrant.",
        "Pour in the sauce and bring to a boil. Add the eggplant and tofu and fold gently to coat. Cover and simmer over low heat for about 8 minutes, gently nudging the ingredients once, until the eggplant is tender and the tofu is heated through.",
        "Uncover, drizzle with sesame oil and scatter over the spring onions. Taste and adjust if needed, then serve hot in the pot with steamed rice."
      ],
      "zh": [
        "茄子洗淨切成約 4 厘米長條；豆腐切成約 2 厘米方塊並用廚房紙吸乾。蒜頭、薑切末，蔥切段，紅辣椒切片。",
        "把生抽、香醋、砂糖、粟粉和清水拌勻成醬汁。",
        "燒熱鑊，下食油，將茄子分批煎炒至表面微焦、開始變軟，盛起。原鑊加入蒜、薑、辣椒和豆瓣醬，以中小火炒約 30 秒至出香。",
        "倒入醬汁煮滾，加入茄子和豆腐，輕輕拌勻；加蓋以小火煮約 8 分鐘，期間輕推食材一次，至茄子軟腍、豆腐熱透。",
        "開蓋淋入麻油，撒上蔥段；試味後即可連煲上桌，配白飯享用。"
      ]
    },
    "time": 30,
    "tip": {
      "en": "Eggplant absorbs oil readily, so cook it in batches and soften it before braising to avoid adding too much oil later. Bean pastes vary in saltiness; start with the stated amount and taste before adjusting.",
      "zh": "茄子吸油較多，分批煎炒並先煎至微軟，可減少燜煮時吸入過多油分；豆瓣醬鹹度不同，先按份量調味，最後再試味。"
    }
  },
  {
    "baseServings": 2,
    "category": "vegetable",
    "cost": 68,
    "cuisine": "chinese",
    "description": {
      "en": "A homestyle Hong Kong vegetarian pot of tofu puffs, shiitake mushrooms, wood ear and fresh vegetables, gently braised in a savoury-sweet sauce and served with rice.",
      "zh": "以豆腐卜、冬菇、木耳和時蔬燴煮的港式家常齋菜，醬香甘甜，適合配白飯。"
    },
    "difficulty": 2,
    "id": "hk-buddhist-delight-tofu-pot",
    "ingredients": [
      {
        "name": {
          "en": "tofu puffs",
          "zh": "豆腐卜"
        },
        "qty": 150,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "dried shiitake mushrooms",
          "zh": "乾冬菇"
        },
        "qty": 20,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "dried wood ear mushrooms",
          "zh": "乾木耳"
        },
        "qty": 5,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "napa cabbage",
          "zh": "紹菜"
        },
        "qty": 200,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "carrot",
          "zh": "紅蘿蔔"
        },
        "qty": 60,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "snow peas",
          "zh": "荷蘭豆"
        },
        "qty": 60,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "glass noodles",
          "zh": "粉絲"
        },
        "qty": 25,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "fresh ginger",
          "zh": "薑"
        },
        "qty": 10,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "cornstarch",
          "zh": "粟粉"
        },
        "qty": 5,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "water",
          "zh": "清水"
        },
        "qty": 250,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "name": {
      "en": "Hong Kong Buddhist Delight Tofu Pot",
      "zh": "港式羅漢齋豆腐煲"
    },
    "protein": "vegetable",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "vegetarian oyster-style mushroom sauce",
          "zh": "素蠔油（菇菌蠔油）"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 4,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "sesame oil",
          "zh": "麻油"
        },
        "qty": 5,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "ground white pepper",
          "zh": "白胡椒粉"
        },
        "qty": 0.5,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "salt",
          "zh": "鹽"
        },
        "qty": 1,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "cooking oil",
          "zh": "食油"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "steps": {
      "en": [
        "Soak the dried shiitake and wood ear mushrooms separately in warm water until softened. Remove the shiitake stems and slice; tear the wood ear into bite-sized pieces. Soak and drain the glass noodles. Mix the cornstarch with 30 ml water to make a slurry.",
        "Cut the napa cabbage into chunks and the carrot into thin slices; trim the snow peas. Slice the ginger. Rinse the tofu puffs briefly with hot water and gently squeeze out excess oil.",
        "Heat a little oil in a pot over medium heat and stir-fry the ginger until fragrant. Add the shiitake, wood ear and carrot and cook for about 2 minutes. Add 250 ml water, light soy sauce, vegetarian mushroom sauce, sugar, white pepper and salt. Bring to a boil, then cover and simmer for 8 minutes.",
        "Add the napa cabbage and tofu puffs, cover and cook for 5 minutes. Add the glass noodles and snow peas and cook for another 2–3 minutes. Stir the cornstarch slurry and pour it in gradually, gently stirring until the sauce lightly thickens. Finish with sesame oil."
      ],
      "zh": [
        "乾冬菇和木耳分別用暖水浸軟；冬菇去蒂切片，木耳摘成小朵。粉絲浸軟後瀝乾，粟粉與30毫升清水拌勻成芡汁。",
        "紹菜切段，紅蘿蔔切薄片，荷蘭豆去筋；薑切片。豆腐卜用熱水略沖並輕輕擠乾，去除多餘油分。",
        "燒熱鍋，加少許油（不用另計調味），以中火爆香薑片，加入冬菇、木耳和紅蘿蔔炒約2分鐘。倒入250毫升水、生抽、素蠔油、砂糖、白胡椒粉和鹽，煮沸後轉小火加蓋煮8分鐘。",
        "加入紹菜和豆腐卜，蓋上煮5分鐘；放入粉絲和荷蘭豆再煮2至3分鐘。拌勻芡汁後慢慢倒入鍋中，輕推至湯汁略為濃稠，最後淋上麻油即可。"
      ]
    },
    "time": 40,
    "tip": {
      "en": "For deeper mushroom flavour, strain the shiitake soaking liquid and use it to replace some of the water; leave any grit settled at the bottom behind.",
      "zh": "浸冬菇的水可先過濾，再取代部分清水入煲，菇香會更濃；若使用浸菇水，記得避免倒入底部沉澱。"
    }
  },
  {
    "baseServings": 2,
    "category": "vegetable",
    "cost": 42,
    "cuisine": "chinese",
    "description": {
      "en": "Shiitake mushrooms, bean curd sticks and soft tofu are gently braised in a homestyle savoury sauce, making a comforting main dish with steamed rice.",
      "zh": "冬菇、枝竹與滑豆腐以家常醬汁炆煮入味，配白飯作簡單暖胃的一餐。"
    },
    "difficulty": 2,
    "id": "hk-mushroom-bean-curd-tofu-pot",
    "ingredients": [
      {
        "name": {
          "en": "dried shiitake mushrooms",
          "zh": "乾冬菇"
        },
        "qty": 6,
        "unit": {
          "en": "pieces",
          "zh": "隻"
        }
      },
      {
        "name": {
          "en": "dried bean curd sticks",
          "zh": "枝竹"
        },
        "qty": 50,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "firm tofu",
          "zh": "硬豆腐"
        },
        "qty": 300,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "ginger",
          "zh": "薑"
        },
        "qty": 10,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "garlic",
          "zh": "蒜頭"
        },
        "qty": 2,
        "unit": {
          "en": "cloves",
          "zh": "瓣"
        }
      },
      {
        "name": {
          "en": "spring onion",
          "zh": "葱"
        },
        "qty": 1,
        "unit": {
          "en": "stalk",
          "zh": "條"
        }
      }
    ],
    "name": {
      "en": "Mushroom, Bean Curd Stick and Tofu Pot",
      "zh": "冬菇枝竹豆腐煲"
    },
    "protein": "vegetable",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 1.5,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "vegetarian oyster sauce",
          "zh": "素蠔油（菇菌蠔油）"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "dark soy sauce",
          "zh": "老抽"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 0.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "ground white pepper",
          "zh": "白胡椒粉"
        },
        "qty": 0.25,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "cornstarch",
          "zh": "粟粉"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "cooking oil",
          "zh": "食油"
        },
        "qty": 1,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "water",
          "zh": "清水"
        },
        "qty": 250,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "steps": {
      "en": [
        "Rinse the dried shiitake mushrooms and soak in about 300 ml warm water for 30 minutes until soft. Reserve the soaking liquid, remove the stems and halve the mushrooms. Break the bean curd sticks into lengths, soak in fresh water for about 20 minutes until pliable, then drain.",
        "Cut the tofu into roughly 2 cm-thick pieces and pat dry. Slice the ginger, lightly crush the garlic and cut the spring onion into lengths. Mix the light and dark soy sauces, vegetarian oyster sauce, sugar, white pepper, cornstarch and 250 ml water; set aside about 150 ml of the mushroom soaking liquid as well.",
        "Heat the oil in a wok or clay pot over medium heat. Pan-fry the tofu until lightly golden on both sides, then set aside. In the same pot, stir-fry the ginger and garlic until fragrant; add the mushrooms and bean curd sticks and stir briefly.",
        "Pour in the sauce mixture and mushroom liquid. Bring to a boil, return the tofu, then cover and simmer gently for about 15 minutes, turning carefully once midway. Uncover and check the seasoning; simmer until the sauce thickens, then add the spring onion and cook for 1 minute before serving."
      ],
      "zh": [
        "乾冬菇洗淨，用約300毫升溫水浸泡30分鐘至軟；留起浸菇水，剪去菇蒂，冬菇切半。枝竹折段，以清水浸約20分鐘至軟身，瀝乾。",
        "豆腐切成約2厘米厚件並用廚房紙印乾。薑切片、蒜頭拍裂，葱切段。將生抽、素蠔油、老抽、砂糖、白胡椒粉及粟粉與清水拌勻；另取約150毫升浸菇水備用。",
        "燒熱鑊或砂鍋，下油，以中火把豆腐煎至兩面微金黃，盛起。原鍋下薑片及蒜頭炒香，加入冬菇和枝竹略炒。",
        "倒入調好的醬汁及浸菇水，煮滾後放回豆腐，轉小火加蓋炆約15分鐘，中途輕輕翻動一次。開蓋試味，煮至醬汁濃稠；加入葱段再煮1分鐘即可。"
      ]
    },
    "time": 50,
    "tip": {
      "en": "Soak the bean curd sticks until pliable but still intact, and handle the tofu gently while braising. Let the mushroom soaking liquid settle and use the clear portion.",
      "zh": "枝竹要浸至柔軟但仍完整，炆煮時避免大力翻動豆腐。浸菇水沉澱後取上層使用，湯汁會更清澈。"
    }
  },
  {
    "baseServings": 2,
    "category": "meat",
    "cost": 55,
    "cuisine": "chinese",
    "description": {
      "en": "Tender, savory beef is stir-fried with crisp Chinese broccoli and a glossy oyster sauce, a homestyle Hong Kong dish made for serving with rice.",
      "zh": "牛肉嫩滑入味，配爽脆芥蘭和蠔油醬汁，是簡單下飯的香港家常小炒。"
    },
    "difficulty": 2,
    "id": "hk-oyster-beef-gai-lan",
    "ingredients": [
      {
        "name": {
          "en": "Beef (tenderloin or sirloin)",
          "zh": "牛肉（牛柳或西冷）"
        },
        "qty": 250,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Chinese broccoli (gai lan)",
          "zh": "芥蘭"
        },
        "qty": 300,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "Garlic",
          "zh": "蒜頭"
        },
        "qty": 2,
        "unit": {
          "en": "cloves",
          "zh": "瓣"
        }
      },
      {
        "name": {
          "en": "Ginger",
          "zh": "薑"
        },
        "qty": 10,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      }
    ],
    "name": {
      "en": "Oyster Sauce Beef with Chinese Broccoli",
      "zh": "蠔油牛肉炒芥蘭"
    },
    "protein": "beef",
    "role": "main",
    "seasonings": [
      {
        "name": {
          "en": "Oyster sauce",
          "zh": "蠔油"
        },
        "qty": 1.5,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Light soy sauce",
          "zh": "生抽"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Shaoxing wine",
          "zh": "紹興酒"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Cornstarch",
          "zh": "粟粉"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Sugar",
          "zh": "糖"
        },
        "qty": 0.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "White pepper",
          "zh": "白胡椒粉"
        },
        "qty": 0.125,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "Water",
          "zh": "清水"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "Neutral cooking oil",
          "zh": "食油"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "steps": {
      "en": [
        "Slice the beef thinly across the grain. Toss with the light soy sauce, Shaoxing wine, cornstarch, white pepper, and ½ teaspoon of oil; marinate for about 10 minutes.",
        "Wash the Chinese broccoli. Slice the thicker stems diagonally and keep them separate from the leafy tops. Slice the garlic and ginger.",
        "Bring a pot of water to a boil. Blanch the stems for about 1 minute, add the leaves for 30 seconds, then drain well.",
        "Mix the oyster sauce, sugar, and water. Heat a wok with a little oil and stir-fry the beef quickly until about 80% cooked; transfer to a plate.",
        "Add the remaining oil to the wok and stir-fry the garlic and ginger until fragrant. Add the Chinese broccoli and sauce and toss well. Return the beef and stir-fry just until cooked through and coated in sauce."
      ],
      "zh": [
        "牛肉逆紋切薄片，加入生抽、紹興酒、粟粉、白胡椒粉及半茶匙食油拌勻，醃約10分鐘。",
        "芥蘭洗淨，粗莖斜切薄片，嫩葉與莖分開；蒜頭切片，薑切絲。",
        "燒一鍋水，先將芥蘭莖汆燙約1分鐘，再加入嫩葉汆燙30秒；瀝乾備用。",
        "用蠔油、糖和清水拌成醬汁。炒鑊燒熱，加少許油，將牛肉快速炒至約八成熟後盛起。",
        "鑊中加餘下食油，爆香蒜片和薑絲；加入芥蘭及醬汁炒勻，再放回牛肉快炒至熟透、醬汁裹勻即成。"
      ]
    },
    "time": 25,
    "tip": {
      "en": "Chill the beef in the freezer for about 20 minutes before slicing to make thin cuts easier. Keep the wok very hot, and cook the beef in batches if needed to prevent it steaming and turning tough.",
      "zh": "牛肉切片前可放入雪櫃冷凍約20分鐘，會較容易切薄；炒牛肉時保持鑊夠熱，分批炒可避免出水變韌。"
    }
  },
  {
    "baseServings": 2,
    "category": "vegetable",
    "cost": 18,
    "cuisine": "chinese",
    "description": {
      "en": "Water spinach is quickly stir-fried with garlic and fermented bean curd for a savory, aromatic side dish.",
      "zh": "通菜以蒜蓉和腐乳快炒，鹹香開胃，適合作家常配菜。"
    },
    "difficulty": 1,
    "id": "hk-fermented-bean-curd-water-spinach",
    "ingredients": [
      {
        "name": {
          "en": "water spinach",
          "zh": "通菜"
        },
        "qty": 300,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "garlic cloves",
          "zh": "蒜頭"
        },
        "qty": 3,
        "unit": {
          "en": "cloves",
          "zh": "瓣"
        }
      },
      {
        "name": {
          "en": "red chili",
          "zh": "紅辣椒"
        },
        "qty": 1,
        "unit": {
          "en": "piece",
          "zh": "隻"
        }
      },
      {
        "name": {
          "en": "neutral cooking oil",
          "zh": "食油"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "name": {
      "en": "Water Spinach with Fermented Bean Curd",
      "zh": "腐乳炒通菜"
    },
    "protein": "other",
    "role": "side",
    "seasonings": [
      {
        "name": {
          "en": "fermented bean curd",
          "zh": "南乳"
        },
        "qty": 2,
        "unit": {
          "en": "cubes",
          "zh": "磚"
        }
      },
      {
        "name": {
          "en": "liquid from the fermented bean curd jar",
          "zh": "腐乳汁"
        },
        "qty": 10,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "water",
          "zh": "清水"
        },
        "qty": 30,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 2,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      }
    ],
    "steps": {
      "en": [
        "Trim off any tough ends of the water spinach, wash and drain well. Separate the stems from the leaves and cut the stems into roughly 8 cm lengths.",
        "Finely chop the garlic and slice the chili. Mix the fermented bean curd, jar liquid, water and sugar, mashing the bean curd with a spoon.",
        "Heat a wok over high heat. Add the oil and garlic and stir-fry until fragrant. Add the chili if you like a little heat and stir briefly.",
        "Add the stems and stir-fry for about 1 minute, then add the leaves. Pour in the bean curd mixture and stir-fry until the leaves are wilted but the stems remain crisp, then serve."
      ],
      "zh": [
        "通菜摘去老根，洗淨瀝乾；菜梗和菜葉分開，菜梗切成約八厘米長。",
        "蒜頭剁蓉，紅辣椒切片。把南乳、腐乳汁、清水和砂糖拌勻，並用匙羹壓碎南乳。",
        "鑊以大火燒熱，加入食油和蒜蓉炒香；喜歡微辣可加入紅辣椒略炒。",
        "先放菜梗炒約一分鐘，再加入菜葉翻炒；倒入腐乳醬汁，炒至菜葉軟身、菜梗仍爽脆，即可上碟。"
      ]
    },
    "time": 15,
    "tip": {
      "en": "Drain the water spinach well after washing so it does not release excess water in the wok. Fermented bean curd is salty, so taste the dish before adding any extra salt.",
      "zh": "通菜洗後要瀝乾，否則炒時容易出水。腐乳鹹味較重，先按份量調味，試味後才另加鹽。"
    }
  },
  {
    "baseServings": 2,
    "category": "vegetable",
    "cost": 24,
    "cuisine": "chinese",
    "description": {
      "en": "Tofu is pan-fried until golden outside and tender inside, then quickly glazed with soy sauce, sugar, and garlic for a savoury Hong Kong home-style side dish.",
      "zh": "豆腐煎至外香內嫩，再以豉油、糖和蒜香快速收汁，是簡單惹味的香港家常小菜。"
    },
    "difficulty": 2,
    "id": "hk-soy-sauce-pan-fried-tofu",
    "ingredients": [
      {
        "name": {
          "en": "firm tofu",
          "zh": "硬豆腐"
        },
        "qty": 350,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "garlic cloves",
          "zh": "蒜頭"
        },
        "qty": 2,
        "unit": {
          "en": "cloves",
          "zh": "瓣"
        }
      },
      {
        "name": {
          "en": "spring onion",
          "zh": "蔥"
        },
        "qty": 1,
        "unit": {
          "en": "stalk",
          "zh": "棵"
        }
      },
      {
        "name": {
          "en": "cornstarch",
          "zh": "生粉"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "cooking oil",
          "zh": "食油"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "name": {
      "en": "Pan-Fried Tofu with Soy Sauce",
      "zh": "豉油王煎豆腐"
    },
    "protein": "other",
    "role": "side",
    "seasonings": [
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 1.5,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      },
      {
        "name": {
          "en": "dark soy sauce",
          "zh": "老抽"
        },
        "qty": 0.5,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "砂糖"
        },
        "qty": 1,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "ground white pepper",
          "zh": "白胡椒粉"
        },
        "qty": 0.25,
        "unit": {
          "en": "tsp",
          "zh": "茶匙"
        }
      },
      {
        "name": {
          "en": "water",
          "zh": "清水"
        },
        "qty": 2,
        "unit": {
          "en": "tbsp",
          "zh": "湯匙"
        }
      }
    ],
    "steps": {
      "en": [
        "Drain the tofu and pat it dry with kitchen paper. Cut into roughly 1.5 cm-thick pieces; mince the garlic and slice the spring onion.",
        "Dust the tofu lightly with cornstarch. Heat the oil in a frying pan over medium heat and fry the tofu in batches for 3–4 minutes per side until golden. Set aside.",
        "Leave about 1 tsp oil in the pan and fry the garlic over medium-low heat for about 20 seconds. Add the light and dark soy sauces, sugar, white pepper, and water; stir and bring to a gentle simmer.",
        "Return the tofu and turn gently to coat in the sauce. Cook for 1–2 minutes until the sauce has reduced slightly, scatter over the spring onion, and serve hot."
      ],
      "zh": [
        "豆腐瀝乾水分，用廚房紙印乾，切成約1.5厘米厚的方塊；蒜頭切蓉，蔥切粒。",
        "在豆腐表面薄薄拍上一層生粉。平底鑊以中火燒熱食油，分批放入豆腐，每面煎約3至4分鐘至金黃，盛起備用。",
        "用同一鑊留約1茶匙油，轉中小火爆香蒜蓉約20秒；加入生抽、老抽、砂糖、白胡椒粉和清水，攪勻煮至微滾。",
        "放回豆腐，輕輕翻面讓醬汁裹勻，煮約1至2分鐘至汁略收；撒上蔥粒，趁熱上碟。"
      ]
    },
    "time": 25,
    "tip": {
      "en": "Pat the tofu thoroughly dry and avoid turning it too soon for an intact golden crust. Soy sauce saltiness varies, so start with a little less light soy sauce and adjust to taste.",
      "zh": "煎豆腐前務必印乾，並避免太早翻動，較容易煎出完整金黃外皮；豉油鹹度各有不同，可先用較少生抽再按口味調整。"
    }
  },
  {
    "baseServings": 2,
    "category": "vegetable",
    "cost": 48,
    "cuisine": "chinese",
    "description": {
      "en": "Pan-fried until crisp outside and tender inside, radish cake is tossed with aromatic, savoury XO sauce for a classic Hong Kong-style side dish.",
      "zh": "蘿蔔糕煎至外脆內軟，再以XO醬快炒，香辣惹味，是港式茶餐廳風味的小菜。"
    },
    "difficulty": 2,
    "id": "hk-xo-radish-cake",
    "ingredients": [
      {
        "name": {
          "en": "radish cake",
          "zh": "蘿蔔糕"
        },
        "qty": 300,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "onion",
          "zh": "洋蔥"
        },
        "qty": 40,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "spring onion",
          "zh": "青蔥"
        },
        "qty": 1,
        "unit": {
          "en": "stalk",
          "zh": "條"
        }
      },
      {
        "name": {
          "en": "garlic",
          "zh": "蒜頭"
        },
        "qty": 1,
        "unit": {
          "en": "clove",
          "zh": "瓣"
        }
      }
    ],
    "name": {
      "en": "Radish Cake with XO Sauce",
      "zh": "XO醬炒蘿蔔糕"
    },
    "protein": "other",
    "role": "side",
    "seasonings": [
      {
        "name": {
          "en": "XO sauce",
          "zh": "XO醬"
        },
        "qty": 25,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "light soy sauce",
          "zh": "生抽"
        },
        "qty": 5,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      },
      {
        "name": {
          "en": "sugar",
          "zh": "糖"
        },
        "qty": 2,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "ground white pepper",
          "zh": "白胡椒粉"
        },
        "qty": 0.3,
        "unit": {
          "en": "g",
          "zh": "克"
        }
      },
      {
        "name": {
          "en": "cooking oil",
          "zh": "食油"
        },
        "qty": 15,
        "unit": {
          "en": "ml",
          "zh": "毫升"
        }
      }
    ],
    "steps": {
      "en": [
        "Cut the radish cake into 1.5 cm cubes. Slice the onion, mince the garlic and cut the spring onion into short lengths.",
        "Heat half the oil in a frying pan over medium heat. Fry the radish cake in batches for 3–4 minutes, turn and cook until golden on both sides. Transfer to a plate.",
        "Add the remaining oil and stir-fry the garlic and onion for about 1 minute until fragrant. Add the XO sauce and stir to combine.",
        "Return the radish cake to the pan. Add the soy sauce, sugar and white pepper, then toss gently for about 1 minute until evenly coated and hot.",
        "Toss in the spring onion, taste and adjust if needed, then serve hot."
      ],
      "zh": [
        "蘿蔔糕切成約1.5厘米厚的方塊；洋蔥切絲，蒜頭切蓉，青蔥切段。",
        "平底鑊以中火燒熱一半食油，分批放入蘿蔔糕煎約3至4分鐘，翻面再煎至兩面金黃，盛起備用。",
        "加入餘下食油，炒香蒜蓉和洋蔥約1分鐘；加入XO醬炒勻。",
        "放回蘿蔔糕，加入生抽、糖和白胡椒粉，輕手翻炒約1分鐘至均勻熱透。",
        "拌入青蔥段，試味後即上碟。"
      ]
    },
    "time": 20,
    "tip": {
      "en": "Blot the radish cake dry before frying for a crisper crust. XO sauces vary in saltiness, so start with the listed soy sauce and adjust to taste.",
      "zh": "蘿蔔糕煎之前用廚房紙印乾表面，較容易煎脆。XO醬鹹度各有不同，先按食材份量落生抽，再試味調整。"
    }
  }
];
