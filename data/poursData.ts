export interface PourItem {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL: string;
  badge?: string;
  parallaxSpeed: number; // multiplier for parallax
}

// Low-size base64 blur placeholders with matcha / warm linen palette
const BLUR_MATCHA =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4IDgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMxRjNBMkIiLz48L3N2Zz4=";
const BLUR_CREAM =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4IDgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNFNkUwQ0UiLz48L3N2Zz4=";

export const poursData = {
  eyebrow: "FEATURED POURS",
  title: "Made slow. Tastes soft.",
  description:
    "Ceremonial matcha, fresh espresso and the seasonal pours people come back for.",
  collage: {
    // TODO: Replace with your custom photo at /public/images/pours/pour-1.webp
    landscape: {
      id: "kyoto-cold-whisk",
      name: "Kyoto Cold Whisk",
      subtitle: "Single-origin Uji ceremonial matcha whisked over crystal clear ice.",
      image: "/images/pours/pour-1.webp",
      width: 1000,
      height: 750,
      blurDataURL: BLUR_CREAM,
      alt: "Freshly whisked iced ceremonial matcha in a handcrafted glass bowl",
      parallaxSpeed: -35,
    } as PourItem,
    // TODO: Replace with your custom photo at /public/images/pours/pour-2.webp
    hero: {
      id: "ceremonial-latte",
      name: "Ceremonial Matcha Latte",
      subtitle: "First-harvest ceremonial matcha layered over creamy oat milk with a hint of Okinawa brown sugar.",
      image: "/images/pours/pour-2.webp",
      width: 900,
      height: 1200,
      blurDataURL: BLUR_MATCHA,
      alt: "Layered ceremonial matcha latte with emerald green matcha floating gently above oat milk",
      badge: "HOUSE SIGNATURE",
      parallaxSpeed: -65,
    } as PourItem,
    // TODO: Replace with your custom photo at /public/images/pours/pour-3.webp
    small: {
      id: "strawberry-matcha-cloud",
      name: "Strawberry Matcha Cloud",
      subtitle: "House strawberry compote, organic milk, and a dense cold foam of stone-ground tencha.",
      image: "/images/pours/pour-3.webp",
      width: 800,
      height: 800,
      blurDataURL: BLUR_MATCHA,
      alt: "Strawberry matcha cloud drink with three distinct blush pink and emerald layers",
      badge: "SEASONAL",
      parallaxSpeed: -20,
    } as PourItem,
  },
  spotlight: {
    title: "Ceremonial Matcha Latte",
    japanese: "極上・お薄茶ラテ",
    price: "7.50",
    description:
      "Hand-whisked to order using our private reserve cultivar from Wazuka, Kyoto. Delicate vegetal umami, zero bitterness, paired with velvety microfoam.",
    notes: ["First Harvest Uji Cultivar", "Hand-whisked 80-prong bamboo chasen", "House steamed oat or pasture whole milk"],
    solidButton: {
      label: "Order Online",
      href: "https://order.matcha116.com",
    },
    ghostButton: {
      label: "See the full menu",
      href: "#menu",
    },
  },
};
