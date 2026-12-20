# Design & Development Specification: Couples Therapy Landing Page (MODEL2 — Hero Section)

**Target Stack:** MERN (MongoDB, Express, React, Node.js) — *Frontend focus: React + Tailwind CSS*

**Design Priority:** Mobile-First (`375px` – `430px` base, scaling cleanly to Tablet/Desktop)

**Practice Profile:** Solo Couples Therapist in Austin, TX | `$180` per 50-minute session

**Visual Style:** Full-Bleed Background Image Hero with Dark Scrim Overlay + Handwritten Script Headline

**Copy Direction:** Option 2 (Warm & Honest)

---

## 1. Design Tokens & Tailwind Configuration

Add the following custom colors and font families to your `tailwind.config.js` so they can be used consistently across the entire React application.

### `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mist: "#EEF2EE",         // Global page background / sticky header tint (pale sage)
        pine: {
          DEFAULT: "#1F3D32",    // Primary CTA button, strong accents
          dark: "#162C24",       // Hover / active / pressed state
        },
        sand: "#C9B79C",         // Subtle eyebrow tags, delicate accents on dark overlay
        linen: "#F8FAF8",        // Primary text color ON TOP of the hero background image
        spruce: "#1C2622",       // Dark text color for Navbar & sections below the hero
        olivegray: "#4B5752",    // Secondary text on light surfaces
        eucalyptus: "#D3DDD4",   // Thin border under sticky topbar
      },
      fontFamily: {
        script: ['"Alex Brush"', '"Dancing Script"', 'cursive'], // Matches reference flowing cursive style
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        cta: "0 6px 20px rgba(22, 44, 36, 0.35)",
      },
    },
  },
  plugins: [],
};
```

### Google Fonts Import (`index.html`)

Include inside `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Inter:wght@400;500;600&display=swap"
  rel="stylesheet"
/>
```

> **Font Note:** `Alex Brush` is a free Google Font that closely matches the clean, flowing, monoline-to-slight-contrast handwritten script shown in your reference image (`Counseling in Ann Arbor`). If you want slightly thicker strokes for even better readability on small mobile screens, swap it with `Allura` or `Sacramento`.

---

## 2. Hero Background & Overlay Strategy (Critical for Readability)

Because the copy sits **directly on top of the background image**, contrast is everything. Use a **dark, muted forest/charcoal gradient scrim** layered between the image and the text so the light text stays effortless to read on every phone screen.

* **Layer 1 (Bottom):** Full-bleed background image (`position: absolute`, `inset: 0`, `w-full h-full object-cover object-center`). Use a calming nature/water/forest or warm-toned couple photograph similar to the moody water backdrop in your reference.
* **Layer 2 (Middle Scrim):** Dark botanical gradient overlay (`bg-gradient-to-b from-[#162C24]/70 via-[#162C24]/55 to-[#162C24]/75`). This keeps the image clearly visible while guaranteeing WCAG AA+ contrast for the white text.
* **Layer 3 (Top Content):** Centered flex column (`relative z-10`) containing the Eyebrow, Script `<h1>`, Subheadline, Primary Pill CTA, Micro-text, and Secondary link.

---

## 3. Layout & Exact Measurements (Mobile-First)

| Element | Mobile (`< 640px`) | Desktop (`>= 1024px` enhancement) |
| :--- | :--- | :--- |
| **Topbar (Sticky)** | `h-16` (`64px`), `bg-mist/90 backdrop-blur-md border-b border-eucalyptus` | `h-20` (`80px`) |
| **Topbar Content** | Therapist Name left (`text-spruce`), hamburger menu + compact `Schedule` pill (`bg-pine text-linen`) right | Inline links (`Home`, `FAQs`) + `Schedule` pill button |
| **Hero Section Height** | `min-h-[calc(100svh-64px)]` (fills mobile screen cleanly above the fold) | `min-h-[82vh] max-h-[860px]` |
| **Hero Content Padding** | `px-5 py-12` (`20px` side, `48px` vertical) | `px-8 py-20 max-w-3xl mx-auto` |
| **Text Alignment** | Centered (`text-center flex flex-col items-center justify-center`) | Centered |
| **Eyebrow Tag** | `text-[11px] uppercase tracking-[0.14em] text-sand font-medium mb-3` | `text-xs mb-4` |
| **Main Headline (`<h1>`)** | `font-script text-[48px] leading-[1.1] text-linen font-normal mb-5 drop-shadow-sm` | `text-[76px] leading-[1.05] mb-6` |
| **Subheadline (`<p>`)** | `font-sans text-[15.5px] leading-[1.65] text-linen/90 max-w-[340px] mb-8` | `text-[18px] max-w-xl mb-10` |
| **Primary CTA Button** | `w-full max-w-[320px] h-[54px] rounded-full bg-pine text-linen text-[16px] font-medium shadow-cta` | `w-auto px-10` |
| **Micro-Reassurance Text** | `text-[12.5px] text-linen/80 mt-3.5 text-center` | `text-[13.5px]` |
| **Secondary Link** | `text-[13.5px] text-sand underline underline-offset-4 mt-4` | Same |

---

## 4. Approved Copy (MODEL2 — Option 2: Warm & Honest)

* **Brand / Therapist Name (Topbar Left):** `[Therapist Name], LMFT` *(placeholder)*
* **Navigation Links:**
  * `Home` (`#home`)
  * `FAQs` (`#faqs`)
  * `Schedule` (Sticky pill button -> opens booking modal or routes to `/book`)
* **Eyebrow Tag:** `AUSTIN COUPLES THERAPY • $180 / SESSION`
* **Headline (`<h1>` in Script Font):** `Break the Cycle. Rebuild the Connection.` *(Or location-focused alternative: `Counseling in Austin` — both work cleanly in `Alex Brush`)*
* **Subheadline (`<p>`):** `It’s exhausting to keep having the same conversation without feeling any closer. Together, we’ll take the pressure off and find a calmer way for you two to talk through what matters.`
* **Primary CTA Button:** `Schedule Your First Session`
* **Micro-Reassurance Text:** `50-minute sessions • In-person in Austin & online across TX`
* **Secondary Low-Friction Link:** `Not sure where to start? Book a free 15-min intro call →`

---

## 5. Component Architecture (React + MERN Ready)

```text
src/
├── components/
│   ├── Navbar.jsx          # Sticky pale-sage topbar + mobile hamburger drawer + Schedule pill
│   ├── HeroSection.jsx     # Full-bleed background image, dark scrim overlay, script H1, Option 2 copy, pill CTAs
│   └── BookingModal.jsx    # (Phase 2) Triggered by Schedule/Book buttons -> POST /api/appointments
├── App.jsx
└── index.css
```

### MERN Integration Hooks

1. **Booking State:** Pass an `onOpenBooking(type)` prop to both `Navbar` and `HeroSection` (`'session'` for the `$180` 50-min session, or `'consult'` for the free 15-min intro call).
2. **Backend Endpoint (Future Phase):** `POST /api/appointments` saving `{ coupleNames, email, phone, appointmentType, preferredDate, notes, price: 180 }` into MongoDB via Mongoose.

---

## 6. UX & Accessibility Checklist

* **Legibility on Photo:** Ensure the dark gradient overlay (`#162C24` at `55%–75%` opacity) is always present so `text-linen` (`#F8FAF8`) never gets lost in bright areas of the background image.
* **Script Font Sizing:** Handwritten/script fonts look visually smaller than sans-serif fonts at the same pixel value—hence using `48px` on mobile and `76px` on desktop for `<h1>`. Keep it single-purpose (`<h1>` only); never use script font for paragraphs or buttons.
* **Touch Targets:** Primary pill button is `54px` tall; topbar `Schedule` pill has comfortable tap padding (`py-2 px-4`); hamburger icon button is `40px x 40px`.
* **Interactive States:** Add `hover:bg-pine-dark active:scale-[0.98] transition-all` on buttons for responsive tactile feedback on mobile.