# MATCHA 116 (抹茶 壱壱六)

A cinematic, Japanese-inspired single-page web experience for **MATCHA 116**—a specialty ceremonial matcha and slow espresso house located in the SoMa district of San Francisco.

Designed with a calm, warm, moody aesthetic featuring generous whitespace, organic Japanese craftsmanship, fluid micro-interactions, and 60fps scroll choreography.

---

## 🍵 Key Features & Architecture

### 1. Scroll-Driven Hero Canvas (`components/sections/Hero.tsx`)
- **High-Performance Image Sequence**: Replaces heavy video scrubbing with a frame sequence drawn onto a hardware-accelerated HTML5 `<canvas>`.
  - Desktop: 90 frames (`/public/hero/desktop/f_001.webp` to `f_090.webp`)
  - Mobile: 50 portrait frames (`/public/hero/mobile/f_001.webp` to `f_050.webp`)
- **Intelligent Preloading & LCP Priority**:
  - Frame 1 renders immediately as a high-priority `<Image>` poster for instant Largest Contentful Paint (LCP).
  - Frames 2–10 preload eagerly on mount.
  - Remaining frames load in idle chunks via `requestIdleCallback` (with `setTimeout` fallback).
  - During scroll scrubbing, the canvas draws the nearest already-loaded frame to guarantee zero blank flashes.
- **Synchronized Handwritten Captions**:
  - `01: "add the ice"` (25% scroll progress)
  - `02: "pour the milk"` (45% scroll progress)
  - `03: "whisk the matcha"` (65% scroll progress)
  - `04: "layer the matcha"` (85% scroll progress)
- **Reduced Motion Support**: When `prefers-reduced-motion` is enabled, pinning and scrubbing are automatically disabled in favor of an elegant static hero layout.

### 2. Smooth Scrolling & GSAP Synchronization (`lib/lenis.tsx`)
- Integrated with modern **Lenis** (`lenis` package) and **GSAP ScrollTrigger**:
  - Unified scroll loop driven by `gsap.ticker.add((time) => lenis.raf(time * 1000))`.
  - Lag smoothing turned off (`gsap.ticker.lagSmoothing(0)`) for 1:1 frame fidelity.
  - Global `useLenis()` hook powering soft anchor jumps (`lenis.scrollTo`).

### 3. Featured Pours (`components/sections/FeaturedPours.tsx`)
- Asymmetric 3-image collage with cream background:
  - Medium landscape image on the left
  - Tall portrait hero image in the center (largest)
  - Offset small image on the lower right
- Scroll-triggered clip-path wipe reveals with smooth scale-down (1.15 to 1.0).
- Differential parallax speeds on scroll via GSAP scrub.
- Interactive spotlight row for **Ceremonial Matcha Latte** with primary solid and outlined ghost buttons.

### 4. 3D Open-Book Menu (`components/sections/MenuBook.tsx`)
- Full-bleed dark section with drifting outlined `MENU` watermark and subtle film-grain texture.
- Realistic 3D perspective open-book with paper texture, spine gutter shadow, and edge curl shading.
- **3 Realistic Spreads**:
  - **Spread 1 (DRINKS)**: *Espresso* & *Cloud Bar*
  - **Spread 2 (DRINKS)**: *Signatures* & *Refreshments*
  - **Spread 3 (FOOD)**: *Pastry* & *Extras and Provisions*
- **Flip Interactions**:
  - GSAP 3D page flip around the spine gutter (`rotateY`, `power2.inOut`) with animated shading.
  - Controls: Left/Right arrow buttons, 3-dash progress indicator, keyboard arrow keys (←/→), and mobile touch swipe.
  - Mobile: Single-page layout with swipe transitions.
- **Accessible Menu Disclosure**: Accessible `<details>` element expanding into a clean, searchable plain-text menu with tax and dietary notices.

### 5. Our Story (`components/sections/OurStory.tsx`)
- Large high-contrast serif headline (*"Slow mornings. Soft landings."*) with oversized `STILLNESS` watermark.
- Masked line reveals via `SplitText`.
- Atmospheric cafe photography with clip-path wipe and parallax, overlapped by a dark quote card (*"Keep your mind in the matcha."*).
- Editorial typography with italic serif drop-cap and cultural precision metrics (shade duration, milling speed, water temperature).

### 6. Visit & Sanctuary (`components/sections/Visit.tsx`)
- Address details, transit tips, and an accessible weekly opening hours table.
- Custom dark/greyscale styled Google Maps embed.
- One-touch links for Phone, WhatsApp concierge, and Instagram.

### 7. Global Elements & Header
- **Adaptive Sticky Header**: Transparent over hero; morphs into a frosted cream bar (`bg-cream/90 backdrop-blur-md`) past hero; auto-hides on scroll down and reveals on scroll up.
- **Mobile Navigation**: Full-screen modal overlay with staggered link reveals and focus trapping.
- **Cinematic Page Loader**: Cream screen with vermilion crest that gently lifts away on load.
- **Scroll Progress**: Micro-gradient progress bar pinned at the viewport top.
- **Film Grain**: Subtle ambient SVG noise overlay on dark sections.

---

## 🎨 Design System & Color Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Ink** | `#0E1512` | Near-black green primary dark background |
| **Deep Matcha**| `#1F3A2B` | Secondary dark green, gradients, accents |
| **Matcha** | `#8DB33A` | Vibrant ceremonial green, highlights, badges |
| **Gold** | `#C8963E` | Warm metallic accents, progress gradient |
| **Vermilion** | `#C8452C` | Traditional Japanese hanko seal / logo badge |
| **Cream** | `#F6F1E7` | Light section backgrounds, paper texture |
| **Linen** | `#E9E0CE` | Subtle borders, muted text, page shadows |

### Typography
- **Headings**: *Cormorant Garamond* (light weight, tight tracking)
- **Body & Interface**: *DM Sans* (clean, legible modern sans)
- **Kanji Accents**: *Noto Serif JP* (traditional Japanese characters)
- **Handwritten Captions**: *Caveat* (calligraphic fluid strokes)

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # CSS variables, 3D perspective, grain utility
│   ├── layout.tsx           # next/font definitions, meta tags, LenisProvider
│   └── page.tsx             # Master single-page assembly
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Dynamic hiding/blurring sticky header & mobile menu
│   │   ├── Footer.tsx       # Dark footer with kanji watermark & newsletter
│   │   ├── PageLoader.tsx   # Initial page reveal animation
│   │   └── ScrollProgress.tsx # Top viewport progress indicator
│   ├── sections/
│   │   ├── Hero.tsx         # Pinned canvas image sequence with captions
│   │   ├── FeaturedPours.tsx# Asymmetric collage & spotlight drink
│   │   ├── MenuBook.tsx     # 3D interactive flip-book menu & plain list
│   │   ├── OurStory.tsx     # Philosophy, drop-cap editorial & cafe photo
│   │   └── Visit.tsx        # Hours table, map embed, and contact cards
│   └── ui/
│       ├── Button.tsx       # Solid/ghost buttons with soft hover-fill
│       ├── Magnetic.tsx     # Cursor magnetic pull effect
│       ├── SplitText.tsx    # Scroll-triggered line-masked reveals
│       └── FilmGrain.tsx    # Subtle noise overlay
├── data/
│   ├── brandConfig.ts       # Contact info, social URLs, hours, currency symbol
│   ├── heroConfig.ts        # Frame counts, caption timestamps, paths
│   ├── menuData.ts          # All 3 spreads, 6 categories, and menu items
│   ├── poursData.ts         # Featured drinks, collage photos & spotlight copy
│   ├── storyData.ts         # Philosophy text, quotes, and precision stats
│   └── visitData.ts         # Address, hours table, transit tips, map embed
├── lib/
│   ├── gsap.ts              # GSAP & ScrollTrigger setup, reduced motion checks
│   ├── lenis.tsx            # Lenis smooth scroll provider & useLenis hook
│   └── utils.ts             # Tailwind class merging utility
└── public/
    ├── hero/
    │   ├── desktop/         # f_001.webp - f_090.webp (16:9 1600x900)
    │   └── mobile/          # f_001.webp - f_050.webp (9:16 720x1280 portrait)
    ├── images/              # Curated high-res WebP photography
    ├── grain.svg            # SVG turbulence noise texture
    └── logo.svg             # Vermilion circular badge with 抹茶 kanji
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build & Start
```bash
npm run build
npm start
```

---

## 🛠️ Customization Guide

### How to Replace the Hero Video & Frames
1. Place your replacement video in the project root or `/public`.
2. Extract the WebP frames to `/public/hero/desktop/` (`f_001.webp` through `f_090.webp`) and `/public/hero/mobile/` (`f_001.webp` through `f_050.webp`).
3. If you change the number of frames, adjust `frameCount` in `data/heroConfig.ts`:
   ```ts
   export const heroConfig = {
     desktop: { frameCount: 90, ... },
     mobile: { frameCount: 50, ... }
   }
   ```
4. Adjust caption percentages and copy in `data/heroConfig.ts`.

### How to Replace the Logo
- Replace the SVG file at `public/logo.svg`.
- The logo automatically updates across the header, page loader, mobile menu, and footer.

### How to Replace Images
- Replace the photography files in `public/images/`:
  - `pour-landscape.webp`: Landscape drink photo for Section 2.
  - `pour-portrait-hero.webp`: Central tall portrait photo for Section 2.
  - `pour-small.webp`: Lower-right accent photo for Section 2.
  - `story-cafe.webp`: Atmospheric cafe interior photo for Section 4.

### How to Edit Prices, Menu Items & Copy
- All prices, item names, and descriptors are located in `data/menuData.ts`.
- The global currency symbol is defined as `CURRENCY` in `data/brandConfig.ts`.
- Address, phone numbers, hours of operation, and links are in `data/brandConfig.ts` and `data/visitData.ts`.
