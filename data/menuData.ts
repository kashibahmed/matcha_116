export interface MenuShowcaseItem {
  id: string;
  name: string;
  japaneseName: string;
  category: string;
  descriptor: string;
  price: string;
  rating: string;
  image?: string;
  badge?: string;
}

export const menuShowcaseData = {
  eyebrow: "THE MENU · 献立",
  headingLine1: "EXPLORE OUR",
  headingLine2: "SIGNATURE POURS",
  description:
    "First-harvest Uji matcha whisked to order, botanical citrus infusions, and seasonal creations.",
  items: [
    {
      id: "uji-matcha-tea",
      name: "UJI MATCHA TEA (NO MILK)",
      japaneseName: "宇治抹茶",
      category: "Matcha",
      descriptor: "Pure first-harvest Uji ceremonial tencha, bamboo-whisked over crystal ice.",
      price: "6.25+",
      rating: "4.9",
      image: "/Matcha Cups/Lidless Iced Matcha Still Life.webp",
      badge: "MATCHA",
    },
    {
      id: "uji-matcha-latte",
      name: "UJI MATCHA LATTE",
      japaneseName: "宇治抹茶ラテ",
      category: "Matcha",
      descriptor: "Stone-milled Uji matcha poured slow over creamy cold milk and ice.",
      price: "7.64+",
      rating: "4.9",
      image: "/Matcha Cups/Open Matcha Latte with Ice.webp",
      badge: "MATCHA",
    },
    {
      id: "banana-matcha-latte",
      name: "BANANA MATCHA LATTE",
      japaneseName: "バナナ抹茶ラテ",
      category: "Matcha",
      descriptor: "Silky caramelized banana puree, velvet milk, and vibrant ceremonial pour.",
      price: "8.63+",
      rating: "4.8",
      image: "/Matcha Cups/Banana Matcha Latte Still Life.webp",
      badge: "MATCHA",
    },
    {
      id: "vanilla-matcha-latte",
      name: "VANILLA MATCHA LATTE",
      japaneseName: "バニラ抹茶ラテ",
      category: "Matcha",
      descriptor: "Madagascar vanilla bean infusion swirled with cold milk and Uji matcha.",
      price: "8.63+",
      rating: "4.9",
      image: "/Matcha Cups/Open Iced Matcha Latte Still Life.webp",
      badge: "MATCHA",
    },
    {
      id: "rose-matcha-latte",
      name: "ROSE MATCHA LATTE",
      japaneseName: "薔薇抹茶ラテ",
      category: "Matcha",
      descriptor: "Damask rose botanical milk, crushed petals, and stone-milled ceremonial tea.",
      price: "8.63+",
      rating: "4.9",
      image: "/Matcha Cups/Lidless Rose Matcha Latte with Petals.webp",
      badge: "MATCHA",
    },
    {
      id: "orange-miso-matcha",
      name: "ORANGE MISO MATCHA",
      japaneseName: "柑橘味噌抹茶",
      category: "Specialty / 116 Special",
      descriptor: "Sweet white Kyoto miso caramel, bright citrus zest, and earthy Uji tea.",
      price: "8.75 – $9.62",
      rating: "4.9",
      image: "/Matcha Cups/Iced Citrus Matcha Miso Latte.webp",
      badge: "116 SPECIAL",
    },
    {
      id: "shinrin-spritz",
      name: "SHINRIN SPRITZ",
      japaneseName: "森林スプリッツ",
      category: "Specialty / 116 Special",
      descriptor: "Sparkling yuzu citrus, garden mint, and a layered ceremonial matcha crown.",
      price: "8.75 – $9.62",
      rating: "4.8",
      image: "/Matcha Cups/Layered Matcha Yuzu Spritz.webp",
      badge: "116 SPECIAL",
    },
    {
      id: "roasted-hojicha-latte",
      name: "ROASTED HOJICHA LATTE",
      japaneseName: "焙じ茶ラテ",
      category: "Hojicha",
      descriptor: "Slow-roasted Kyoto green tea with warm caramel, toasted nut, and smoky notes.",
      price: "7.64+",
      rating: "4.9",
      image: "/Matcha Cups/Roasted Hojicha Latte.webp",
      badge: "HOJICHA",
    },
  ] as MenuShowcaseItem[],
};

export interface MenuItem {
  name: string;
  descriptor?: string;
  price: string;
  badge?: string;
  dietary?: string;
}

export interface MenuPageData {
  categoryEyebrow: "DRINKS" | "FOOD";
  title: string;
  japaneseTitle: string;
  items: MenuItem[];
  hasOrderButton?: boolean;
}

export interface MenuSpreadData {
  spreadNumber: number;
  caption: string;
  leftPage: MenuPageData;
  rightPage: MenuPageData;
}

export const menuData = {
  eyebrow: "THE MENU",
  title: "Turn the page.",
  subtitle: "Drinks first, then food. Use the arrows, swipe, or tap your arrow keys.",
  plainListSummary: "View the whole menu as a plain list",
  taxNote: "Prices in USD ($). Applicable tax and milk substitutions may apply.",
  spreads: [
    {
      spreadNumber: 1,
      caption: "Espresso & Cloud Bar · swipe or tap › for more",
      leftPage: {
        categoryEyebrow: "DRINKS",
        title: "Espresso",
        japaneseTitle: "珈琲・濃縮",
        items: [
          { name: "Single Origin Espresso", descriptor: "double shot / floral & sweet", price: "4.25" },
          { name: "Cortado 116", descriptor: "equal parts espresso & steamed milk", price: "5.00" },
          { name: "Cappuccino", descriptor: "wet or dry microfoam", price: "5.50" },
          { name: "Flat White", descriptor: "velvet textured whole or oat", price: "5.75" },
          { name: "Kyoto Drip Cold Brew", descriptor: "14-hour slow tower extraction", price: "6.25", badge: "SLOW" },
          { name: "Tokyo Honey Latte", descriptor: "chestnut honey, sea salt, double espresso", price: "6.75" },
        ],
      },
      rightPage: {
        categoryEyebrow: "DRINKS",
        title: "Cloud Bar",
        japaneseTitle: "雲泡・抹茶",
        items: [
          { name: "Ceremonial Cloud Latte", descriptor: "whisked Uji matcha, cold cloud foam", price: "7.75", badge: "POPULAR" },
          { name: "Vanilla Bean Matcha Float", descriptor: "house vanilla syrup, matcha over milk", price: "8.00" },
          { name: "Black Sesame Matcha Cloud", descriptor: "toasted black sesame cream, matcha layer", price: "8.25" },
          { name: "Sea Salt Pistachio Foam", descriptor: "pistachio cream cap over iced ceremonial", price: "8.50" },
          { name: "Kinako Sweet Cream Cloud", descriptor: "roasted soy bean cloud, brown sugar", price: "7.95" },
          { name: "Yuzu Cold Foam Tea", descriptor: "sparkling sencha topped with yuzu whip", price: "7.50" },
        ],
      },
    },
    {
      spreadNumber: 2,
      caption: "Signatures & Refreshments · swipe or tap › for food",
      leftPage: {
        categoryEyebrow: "DRINKS",
        title: "Signatures",
        japaneseTitle: "特選・銘茶",
        items: [
          { name: "Ceremonial Matcha Latte", descriptor: "hot or iced / Wazuka first harvest", price: "7.50", badge: "HOUSE" },
          { name: "Roasted Hojicha Latte", descriptor: "smoky, nutty caramel notes, low caffeine", price: "7.00" },
          { name: "Genmaicha Milk Tea", descriptor: "toasted brown rice green tea, sweet oat", price: "6.75" },
          { name: "Strawberry Puree Matcha", descriptor: "real muddled organic strawberries, cold milk", price: "8.25" },
          { name: "Kuromitsu Dirty Matcha", descriptor: "ceremonial matcha with single espresso shot", price: "8.50" },
          { name: "Lavender Blossom Matcha", descriptor: "infused French culinary lavender essence", price: "7.85" },
        ],
      },
      rightPage: {
        categoryEyebrow: "DRINKS",
        title: "Refreshments",
        japaneseTitle: "清涼・炭酸",
        items: [
          { name: "Sparkling Yuzu Matcha Tonic", descriptor: "fever tree tonic, Japanese yuzu, matcha shot", price: "7.50" },
          { name: "Iced Gyokuro Shade Green", descriptor: "sweet umami, poured over mountain ice", price: "8.00" },
          { name: "Lychee Mint Sencha Cooler", descriptor: "white peach, fresh mint, organic sencha", price: "7.25" },
          { name: "Ume Plum Sparkler", descriptor: "green plum shrub, soda, shiso leaf", price: "6.75" },
          { name: "Kagoshima Shincha", descriptor: "spring first pick single varietal", price: "7.00" },
          { name: "Ginger Lemongrass Tisane", descriptor: "caffeine-free herbal slow brew", price: "6.25" },
        ],
      },
    },
    {
      spreadNumber: 3,
      caption: "Pastry & Extras · baked fresh daily in-house",
      leftPage: {
        categoryEyebrow: "FOOD",
        title: "Pastry",
        japaneseTitle: "甘味・焼菓子",
        items: [
          { name: "Basque Matcha Cheesecake", descriptor: "creamy burnt top, molten center", price: "8.50", badge: "FAVORITE" },
          { name: "Mochi Pon-de-Ring Doughnut", descriptor: "matcha glaze or black sesame glaze", price: "4.75" },
          { name: "Yuzu Butter Croissant", descriptor: "isigny butter, tangy citrus curd", price: "5.50" },
          { name: "Matcha Choux Craquelin", descriptor: "crispy puff filled with cold matcha cream", price: "6.25" },
          { name: "Hojicha Financier", descriptor: "brown butter almond cake, sea salt flakes", price: "4.50" },
          { name: "Adzuki Bean Danish", descriptor: "sweet red bean paste, flaky puff dough", price: "5.25" },
        ],
      },
      rightPage: {
        categoryEyebrow: "FOOD",
        title: "Extras & Provisions",
        japaneseTitle: "追加・お持ち帰り",
        items: [
          { name: "House Oat / Almond Milk", descriptor: "minor figures organic barista blend", price: "+0.85" },
          { name: "Extra Shot of Wazuka Matcha", descriptor: "3g double whisked ceremonial concentrate", price: "+2.50" },
          { name: "Cold Cloud Foam Topping", descriptor: "choice of vanilla, sea salt, or matcha", price: "+1.50" },
          { name: "Okinawa Kokuto Syrup", descriptor: "unrefined mineral rich black sugar", price: "+0.75" },
          { name: "Matcha 116 Tin (30g)", descriptor: "ceremonial grade stone ground tencha to go", price: "34.00" },
          { name: "Handmade Takayama Chasen", descriptor: "80-tine golden bamboo whisk", price: "42.00" },
        ],
        hasOrderButton: true,
      },
    },
  ] as MenuSpreadData[],
};
