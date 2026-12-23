export interface DishItem {
  id: string;
  name: string;
  japaneseName: string;
  category: string;
  categoryId: string;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  tags: string[];
  ingredients: string[];
  allergens: string;
  sampleRating?: string;
  chefNote: string;
}

export interface MenuCategory {
  id: string;
  number: string;
  title: string;
  japaneseTitle: string;
  shortDesc: string;
  previewImage: string;
  previewAlt: string;
  items: DishItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  dishOrdered: string;
  image: string;
  imageAlt: string;
  rating: number;
}

export const CHEF_SELECTIONS: DishItem[] = [
  {
    id: "philadelphia-roll",
    name: "Philadelphia Roll",
    japaneseName: "フィラデルフィアロール",
    category: "Signature Sushi Rolls",
    categoryId: "signature-rolls",
    description:
      "Silky Atlantic salmon, velvety cream cheese, crisp cucumber, and toasted white & black sesame wrapped in seasoned akazu rice.",
    price: 18,
    image: "/images/dish-philadelphia.jpg",
    imageAlt: "Freshly sliced Philadelphia Roll with salmon, cream cheese, and toasted sesame",
    tags: ["Chef's Pick", "Signature"],
    ingredients: [
      "Wild-caught Atlantic salmon",
      "Whipped artisanal cream cheese",
      "Japanese cucumber",
      "Koshihikari sushi rice",
      "Toasted sesame & nori",
    ],
    allergens: "Fish, Dairy, Sesame",
    sampleRating: "4.9 (Sample)",
    chefNote: "Finished with a whisper of yuzu-infused soy glaze before service.",
  },
  {
    id: "dragon-roll",
    name: "Dragon Roll",
    japaneseName: "ドラゴンロール",
    category: "Signature Sushi Rolls",
    categoryId: "signature-rolls",
    description:
      "Crispy shrimp tempura and cucumber crowned with velvet-sliced avocado, char-glazed unagi, tobiko pearls, and sweet tare drizzle.",
    price: 22,
    image: "/images/dish-dragon.jpg",
    imageAlt: "Dragon Roll sushi layered with sliced avocado, unagi glaze, and fish roe",
    tags: ["Guest Favorite", "Warm & Crisp"],
    ingredients: [
      "Black tiger prawn tempura",
      "Hass avocado ribbons",
      "Char-grilled freshwater eel",
      "Golden tobiko roe",
      "Aged mirin tare reduction",
    ],
    allergens: "Shellfish, Fish, Gluten, Soy",
    sampleRating: "5.0 (Sample)",
    chefNote: "Layered by hand to mirror traditional dragon-scale artistry.",
  },
  {
    id: "crispy-tempura",
    name: "Crispy Tempura",
    japaneseName: "特選天ぷら盛り合わせ",
    category: "Baked & Tempura",
    categoryId: "baked-tempura",
    description:
      "Delicate lacy-battered tiger prawns and seasonal market vegetables fried to an airy golden crisp, served with warm dashi tentsuyu.",
    price: 16,
    image: "/images/dish-tempura.jpg",
    imageAlt: "Golden crispy shrimp and vegetable tempura served with dipping sauce",
    tags: ["Crispy", "Traditional"],
    ingredients: [
      "Wild tiger prawns",
      "Kabocha squash & lotus root",
      "Fresh shiso leaf",
      "Ice-chilled sparkling batter",
      "Warm bonito tentsuyu & grated daikon",
    ],
    allergens: "Shellfish, Gluten, Fish",
    sampleRating: "4.8 (Sample)",
    chefNote: "Light, gossamer crunch engineered with ice-cold Kyoto-style batter.",
  },
  {
    id: "signature-salmon-roll",
    name: "Signature Salmon Roll",
    japaneseName: "炙りサーモン極みロール",
    category: "Chef's Specials",
    categoryId: "chefs-specials",
    description:
      "Binchotan-torched King salmon draped over snow crab and avocado, crowned with jewel-like ikura, micro shiso, and fresh yuzu zest.",
    price: 21,
    image: "/images/dish-salmon-roll.jpg",
    imageAlt: "Torched Signature Salmon Roll topped with salmon roe and fresh herbs",
    tags: ["Binchotan Torched", "House Icon"],
    ingredients: [
      "Ora King salmon belly",
      "Hokkaido ikura pearls",
      "Sweet snow crab",
      "Fresh yuzu zest",
      "Micro purple shiso",
    ],
    allergens: "Fish, Shellfish, Soy",
    sampleRating: "4.9 (Sample)",
    chefNote: "Seared tableside with white oak charcoal aroma for silkiness.",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "signature-rolls",
    number: "01",
    title: "Signature Sushi Rolls",
    japaneseTitle: "特選巻き寿司",
    shortDesc: "Modern Kyoto-inspired maki balancing texture, richness, and crisp nori.",
    previewImage: "/images/dish-dragon.jpg",
    previewAlt: "Assorted KŌRA signature sushi rolls plated on dark stoneware",
    items: [
      CHEF_SELECTIONS[0],
      CHEF_SELECTIONS[1],
      {
        id: "sakura-blossom-roll",
        name: "Sakura Blossom Uramaki",
        japaneseName: "桜花裏巻き",
        category: "Signature Sushi Rolls",
        categoryId: "signature-rolls",
        description:
          "Soy-paper wrapped bluefin akami, pickled sakura petals, avocado, and crisp tempura crunch with rose-yuzu ponzu.",
        price: 23,
        image: "/images/dish-philadelphia.jpg",
        imageAlt: "Delicate pink-tinted Sakura Blossom uramaki roll",
        tags: ["Seasonal", "Signature"],
        ingredients: ["Bluefin tuna", "Pickled sakura", "Soy wrap", "Yuzu ponzu"],
        allergens: "Fish, Soy, Gluten",
        chefNote: "Subtle floral aromatics honouring spring hanami tradition.",
      },
      {
        id: "spicy-scallop-crunch",
        name: "Hokkaido Scallop Crunch",
        japaneseName: "帆立スパイシーロール",
        category: "Signature Sushi Rolls",
        categoryId: "signature-rolls",
        description:
          "Sweet seared Hokkaido scallop tossed in yuzu-kosho aioli, wrapped with cucumber, sesame, and crispy shallots.",
        price: 20,
        image: "/images/dish-salmon-roll.jpg",
        imageAlt: "Hokkaido Scallop Crunch maki topped with crispy shallots",
        tags: ["Spicy", "Shellfish"],
        ingredients: ["Hokkaido scallop", "Yuzu-kosho", "Cucumber", "Crispy shallot"],
        allergens: "Shellfish, Egg, Sesame",
        chefNote: "Bright citrus heat balanced by sweet cold-water scallop.",
      },
    ],
  },
  {
    id: "sashimi-nigiri",
    number: "02",
    title: "Sashimi & Nigiri",
    japaneseTitle: "お造り・握り",
    shortDesc: "Line-caught seasonal cuts hand-pressed over warm red-vinegar shari.",
    previewImage: "/images/menu-sashimi.jpg",
    previewAlt: "Fresh sashimi and nigiri cuts presented on ceramic platter",
    items: [
      {
        id: "otoro-nigiri-duo",
        name: "Bluefin Otoro Nigiri",
        japaneseName: "本鮪大トロ握り",
        category: "Sashimi & Nigiri",
        categoryId: "sashimi-nigiri",
        description:
          "Two pieces of marbled bluefin tuna belly brushed with house nikiri soy and topped with freshly grated Shizuoka wasabi.",
        price: 24,
        image: "/images/menu-sashimi.jpg",
        imageAlt: "Bluefin Otoro nigiri brushed with nikiri glaze",
        tags: ["Omakase Cut", "Raw"],
        ingredients: ["Bluefin otoro", "Aged nikiri soy", "Fresh wasabi root", "Akazu rice"],
        allergens: "Fish, Soy, Wheat",
        chefNote: "Aged 72 hours for buttery melt-in-the-mouth texture.",
      },
      {
        id: "kora-sashimi-moriawase",
        name: "KŌRA Grand Sashimi",
        japaneseName: "甲羅特選お造り五種",
        category: "Sashimi & Nigiri",
        categoryId: "sashimi-nigiri",
        description:
          "Chef's daily curation of fifteen thick-cut slices: king salmon, yellowtail, bluefin chutoro, madai snapper, and sweet shrimp.",
        price: 38,
        image: "/images/stats-sashimi.jpg",
        imageAlt: "Grand assortment of five seasonal sashimi varieties",
        tags: ["Shareable", "Gluten-Free Option"],
        ingredients: ["King salmon", "Hamachi", "Chutoro", "Madai", "Amaebi"],
        allergens: "Fish, Shellfish",
        chefNote: "Presented over hand-carved ice and fresh cedar foliage.",
      },
      {
        id: "hamachi-yuzu-crudo",
        name: "Hamachi Yuzu Carpaccio",
        japaneseName: "鰤の柚子カルパッチョ",
        category: "Sashimi & Nigiri",
        categoryId: "sashimi-nigiri",
        description:
          "Delicately sliced Japanese yellowtail bathed in white truffle ponzu, serrano chili, cilantro blossoms, and sea salt.",
        price: 22,
        image: "/images/stats-craft.jpg",
        imageAlt: "Thinly sliced hamachi sashimi with citrus ponzu and herbs",
        tags: ["Zesty", "Light"],
        ingredients: ["Hamachi yellowtail", "Yuzu ponzu", "Serrano", "Maldon salt"],
        allergens: "Fish, Soy",
        chefNote: "Crisp acidity lifts the natural richness of winter yellowtail.",
      },
    ],
  },
  {
    id: "ramen-noodles",
    number: "03",
    title: "Ramen & Noodles",
    japaneseTitle: "麺類・ラーメン",
    shortDesc: "18-hour slow-simmered broths paired with springy artisan alkaline noodles.",
    previewImage: "/images/menu-ramen.jpg",
    previewAlt: "Steaming bowl of Japanese ramen with chashu and soft-boiled egg",
    items: [
      {
        id: "kora-tonkotsu-ramen",
        name: "KŌRA Heritage Tonkotsu",
        japaneseName: "特製豚骨ラーメン",
        category: "Ramen & Noodles",
        categoryId: "ramen-noodles",
        description:
          "Silky 18-hour bone broth with charred pork belly chashu, marinated ajitama egg, bamboo menma, kikurage, and roasted black garlic oil.",
        price: 21,
        image: "/images/menu-ramen.jpg",
        imageAlt: "Tonkotsu ramen bowl with chashu pork and soft egg",
        tags: ["Slow-Simmered", "Comfort"],
        ingredients: ["18-hour broth", "Torched chashu", "Ajitama egg", "Black garlic oil"],
        allergens: "Gluten, Egg, Soy, Sesame",
        chefNote: "Broth is emulsified overnight for velvety body without heaviness.",
      },
      {
        id: "yuzu-shio-ramen",
        name: "Golden Yuzu Shio Ramen",
        japaneseName: "黄金柚子塩ラーメン",
        category: "Ramen & Noodles",
        categoryId: "ramen-noodles",
        description:
          "Crystal-clear chicken and kombu dashi brightened with Kochi yuzu peel, sous-vide chicken breast, bamboo shoots, and scallions.",
        price: 19,
        image: "/images/banner-experience.jpg",
        imageAlt: "Clear golden yuzu shio ramen with fresh scallions",
        tags: ["Light Broth", "Citrus"],
        ingredients: ["Kombu & chicken dashi", "Kochi yuzu", "Spring noodles", "Scallion"],
        allergens: "Gluten, Soy, Egg",
        chefNote: "Clean, aromatic, and delicately floral from start to last sip.",
      },
      {
        id: "truffle-udon-carbonara",
        name: "Miso Butter Sanuki Udon",
        japaneseName: "味噌バター讃岐うどん",
        category: "Ramen & Noodles",
        categoryId: "ramen-noodles",
        description:
          "Thick hand-cut udon tossed in Hokkaido white miso, cultured butter, roasted maitake mushrooms, and cured egg yolk.",
        price: 20,
        image: "/images/menu-ramen.jpg",
        imageAlt: "Rich udon noodle bowl with mushrooms and miso butter",
        tags: ["Vegetarian Option", "Rich"],
        ingredients: ["Sanuki udon", "White miso", "Maitake mushroom", "Cured yolk"],
        allergens: "Gluten, Dairy, Soy, Egg",
        chefNote: "East-meets-contemporary warmth with deep umami resonance.",
      },
    ],
  },
  {
    id: "small-plates",
    number: "04",
    title: "Japanese Small Plates",
    japaneseTitle: "小皿・おつまみ",
    shortDesc: "Izakaya-inspired plates crafted for sharing over sake and conversation.",
    previewImage: "/images/menu-small-plates.jpg",
    previewAlt: "Crispy Japanese gyoza dumplings and small plates",
    items: [
      {
        id: "wagyu-truffle-gyoza",
        name: "Crispy Skirt Pork & Yuzu Gyoza",
        japaneseName: "羽根つき餃子",
        category: "Japanese Small Plates",
        categoryId: "small-plates",
        description:
          "Six handmade dumplings pan-seared with a golden lace skirt, stuffed with heritage pork, ginger, and chive, served with chili rayu.",
        price: 14,
        image: "/images/menu-small-plates.jpg",
        imageAlt: "Pan-seared Japanese gyoza with golden crispy skirt",
        tags: ["Shareable", "Crispy"],
        ingredients: ["Heritage pork", "Napa cabbage", "Fresh ginger", "House rayu"],
        allergens: "Gluten, Soy, Sesame",
        chefNote: "Pleated fresh each afternoon and steamed-crisped to order.",
      },
      {
        id: "charred-chili-edamame",
        name: "Blistered Togarashi Edamame",
        japaneseName: "焼き枝豆七味風味",
        category: "Japanese Small Plates",
        categoryId: "small-plates",
        description:
          "Wok-charred young soybeans glazed in toasted sesame oil, garlic chips, sea salt flakes, and Kyoto seven-spice togarashi.",
        price: 9,
        image: "/images/menu-small-plates.jpg",
        imageAlt: "Charred Japanese edamame with sea salt and togarashi",
        tags: ["Vegan", "Gluten-Free"],
        ingredients: ["Young edamame", "Shichimi togarashi", "Garlic chips", "Sea salt"],
        allergens: "Soy, Sesame",
        chefNote: "Smoky wok hei elevates a classic opening ritual.",
      },
      {
        id: "agedashi-silken-tofu",
        name: "Agedashi Silken Tofu",
        japaneseName: "揚げ出し豆腐",
        category: "Japanese Small Plates",
        categoryId: "small-plates",
        description:
          "Crisp potato-starch dusted organic tofu resting in warm sweet dashi broth with dancing bonito flakes and grated ginger.",
        price: 12,
        image: "/images/menu-small-plates.jpg",
        imageAlt: "Golden fried silken tofu in warm dashi broth",
        tags: ["Warm", "Delicate"],
        ingredients: ["Organic silken tofu", "Katakuriko starch", "Dashi", "Katsuobushi"],
        allergens: "Soy, Fish",
        chefNote: "Crisp outer shell giving way to custard-soft warmth inside.",
      },
    ],
  },
  {
    id: "baked-tempura",
    number: "05",
    title: "Baked & Tempura",
    japaneseTitle: "揚げ物・焼き物",
    shortDesc: "Golden tempura crunch and hearth-baked specialties rich with umami.",
    previewImage: "/images/menu-baked-tempura.jpg",
    previewAlt: "Crispy tempura rolls and golden fried Japanese delicacies",
    items: [
      CHEF_SELECTIONS[2],
      {
        id: "miso-glazed-black-cod",
        name: "Saikyo Miso Black Cod",
        japaneseName: "銀鱈西京焼き",
        category: "Baked & Tempura",
        categoryId: "baked-tempura",
        description:
          "72-hour sweet white-miso marinated Alaskan black cod broiled until caramelized, accompanied by pickled ginger stem and lotus crisp.",
        price: 32,
        image: "/images/menu-baked-tempura.jpg",
        imageAlt: "Caramelized Saikyo miso black cod fillet",
        tags: ["House Classic", "Gluten-Free Option"],
        ingredients: ["Wild black cod", "Kyoto Saikyo miso", "Mirin", "Hajikami ginger"],
        allergens: "Fish, Soy",
        chefNote: "Caramelized exterior with flaky, silk-textured fillet beneath.",
      },
      {
        id: "baked-lobster-dynamo",
        name: "Baked Lobster & Avocado",
        japaneseName: "特製ロブスター焼き",
        category: "Baked & Tempura",
        categoryId: "baked-tempura",
        description:
          "Oven-baked Maine lobster tail folded in yuzu dynamite cream, served warm over sushi rice and crisp nori.",
        price: 26,
        image: "/images/dish-tempura.jpg",
        imageAlt: "Oven-baked lobster and avocado dish",
        tags: ["Rich", "Baked"],
        ingredients: ["Maine lobster", "Yuzu aioli", "Avocado", "Masago"],
        allergens: "Shellfish, Egg, Soy",
        chefNote: "Bubbling, golden, and deeply comforting for evening service.",
      },
    ],
  },
  {
    id: "chefs-specials",
    number: "06",
    title: "Chef's Specials",
    japaneseTitle: "料理長のおすすめ",
    shortDesc: "Limited nightly compositions celebrating rare seasonal ingredients.",
    previewImage: "/images/intro-sushi.jpg",
    previewAlt: "Chef's special plated sushi tasting with delicate garnishes",
    items: [
      CHEF_SELECTIONS[3],
      {
        id: "miyazaki-a5-nigiri",
        name: "A5 Wagyu & Uni Nigiri",
        japaneseName: "宮崎牛と雲丹の一貫",
        category: "Chef's Specials",
        categoryId: "chefs-specials",
        description:
          "Seared Miyazaki A5 strip loin crowned with sweet Hokkaido sea urchin, black truffle soy, and flaky gold-kissed sea salt.",
        price: 28,
        image: "/images/story-closeup.jpg",
        imageAlt: "Seared A5 wagyu nigiri topped with sea urchin",
        tags: ["Limited Nightly", "Luxury"],
        ingredients: ["Miyazaki A5 Wagyu", "Hokkaido Bafun Uni", "Truffle soy", "Sea salt"],
        allergens: "Shellfish, Soy",
        chefNote: "Two worlds of richness uniting in a single unforgettable bite.",
      },
      {
        id: "omakase-tasting-flight",
        name: "KŌRA 8-Course Tasting Box",
        japaneseName: "季節のおまかせ八貫",
        category: "Chef's Specials",
        categoryId: "chefs-specials",
        description:
          "Eight chef-curated nigiri & handroll progressions highlighting peak seasonal catches, finished with warm tamago.",
        price: 54,
        image: "/images/hero-sushi.jpg",
        imageAlt: "KŌRA eight-piece omakase tasting selection",
        tags: ["Chef Curated", "Signature Flight"],
        ingredients: ["Seasonal fish", "Akazu shari", "Fresh wasabi", "Castella tamago"],
        allergens: "Fish, Shellfish, Egg, Soy",
        chefNote: "Our purest expression of Tokyo-style craftsmanship.",
      },
    ],
  },
  {
    id: "desserts-drinks",
    number: "07",
    title: "Desserts & Drinks",
    japaneseTitle: "甘味・お飲み物",
    shortDesc: "Ceremonial Uji matcha confections, sakura sweets, and bright yuzu elixirs.",
    previewImage: "/images/menu-desserts.jpg",
    previewAlt: "Artisanal Japanese dessert and ceremonial matcha pairing",
    items: [
      {
        id: "uji-matcha-tiramisu",
        name: "Ceremonial Matcha Tiramisu",
        japaneseName: "宇治抹茶ティラミス",
        category: "Desserts & Drinks",
        categoryId: "desserts-drinks",
        description:
          "Featherlight mascarpone cream layered over sponge soaked in Uji matcha & Kuromitsu black sugar syrup, dusted generously with emerald matcha.",
        price: 13,
        image: "/images/cta-right.jpg",
        imageAlt: "Ceremonial Uji matcha tiramisu dusted with vibrant green tea powder",
        tags: ["Signature Sweet", "Vegetarian"],
        ingredients: ["First-harvest Uji matcha", "Mascarpone", "Kuromitsu", "Ladyfinger"],
        allergens: "Dairy, Egg, Gluten",
        chefNote: "Bittersweet ceremonial tea aroma meets cloud-like cream.",
      },
      {
        id: "sakura-yuzu-spritz",
        name: "Sakura & Yuzu Blossom Spritz",
        japaneseName: "桜柚子スパークリング",
        category: "Desserts & Drinks",
        categoryId: "desserts-drinks",
        description:
          "Zero-proof sparkling Kyoto yuzu elixir infused with delicate pickled cherry blossom syrup and crisp mountain mineral water.",
        price: 11,
        image: "/images/menu-desserts.jpg",
        imageAlt: "Sparkling sakura and yuzu blossom botanical drink",
        tags: ["Zero-Proof", "Floral"],
        ingredients: ["Kochi yuzu juice", "Sakura syrup", "Sparkling spring water", "Blossom"],
        allergens: "None",
        chefNote: "Refreshing citrus lift designed to cleanse the palate.",
      },
      {
        id: "roasted-hojicha-panna",
        name: "Hojicha & Black Sesame Mochi",
        japaneseName: "焙じ茶黒胡麻大福",
        category: "Desserts & Drinks",
        categoryId: "desserts-drinks",
        description:
          "Soft hand-pounded mochi filled with roasted hojicha green tea cream and toasted black sesame praline.",
        price: 12,
        image: "/images/client-dining-3.jpg",
        imageAlt: "Japanese tea and mochi wagashi sweet plate",
        tags: ["Artisanal", "Nutty"],
        ingredients: ["Shiratamako rice flour", "Kyoto hojicha", "Black sesame", "Cream"],
        allergens: "Dairy, Sesame",
        chefNote: "Toasty, softly sweet, and deeply nostalgic.",
      },
    ],
  },
];

export const HIGHLIGHTS_CARDS = [
  {
    id: "freshly-prepared",
    title: "Freshly Prepared — Every Dish.",
    subtitle: "Hand-rolled to order, sliced at service, never rushed.",
    accent: "red",
  },
  {
    id: "premium-ingredients",
    title: "Premium Ingredients — Carefully Selected.",
    subtitle: "Sashimi-grade fish, Uji matcha, and aged red vinegar rice.",
    image: "/images/stats-sashimi.jpg",
    imageAlt: "Carefully selected sashimi-grade cuts prepared on ice",
  },
  {
    id: "signature-creations",
    title: "Signature Creations — Inspired by Japan.",
    subtitle: "Timeless Edo technique shaped for contemporary dining.",
    image: "/images/stats-craft.jpg",
    imageAlt: "Artisanal nigiri sushi crafted on pale wood",
  },
  {
    id: "crafted-with-care",
    title: "Crafted With Care — Every Single Day.",
    subtitle: "From simmering 18-hour broths to delicate blossom garnishes.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "review-1",
    name: "Elena Vance",
    role: "Sample Guest Review · Arts District",
    quote:
      "Every course felt unhurried and deeply intentional. The Signature Salmon Roll melted on the palate, and the warm lantern glow made our anniversary dinner feel effortless.",
    dishOrdered: "Signature Salmon Roll & Uji Matcha Tiramisu",
    image: "/images/client-dining-1.jpg",
    imageAlt: "Intimate Japanese sushi platter dining experience",
    rating: 5,
  },
  {
    id: "review-2",
    name: "Marcus Takahashi",
    role: "Sample Guest Review · Culinary Enthusiast",
    quote:
      "You can taste the respect for the rice and knife work immediately. The Tonkotsu Ramen and Dragon Roll strike that rare balance between comforting warmth and refined presentation.",
    dishOrdered: "Dragon Roll & Heritage Tonkotsu Ramen",
    image: "/images/client-dining-2.jpg",
    imageAlt: "Artisanal sushi rolls and contemporary Japanese table spread",
    rating: 5,
  },
  {
    id: "review-3",
    name: "Claire & Julian Chen",
    role: "Sample Guest Review · Weekend Tasting",
    quote:
      "From the crisp airy shrimp tempura to the ceremonial matcha pairing at the end, KŌRA captures everything we love about modern Tokyo hospitality.",
    dishOrdered: "Crispy Tempura & Sakura Yuzu Spritz",
    image: "/images/client-dining-3.jpg",
    imageAlt: "Traditional Japanese tea ceremony and dessert dining setting",
    rating: 5,
  },
];
