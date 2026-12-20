# Component Specification: Couples Therapy FAQ Section (MODEL2)

**Target Stack:** React + Tailwind CSS (MERN Frontend)  
**Component File:** `src/components/FaqSection.jsx` *(standalone component to be imported below `HeroSection.jsx`)*  
**Design Priority:** Mobile-First (`1` column mobile → `2` columns tablet → `3` columns desktop)  
**Color Theme:** Option A — Warm Parchment (complements MODEL2's dark hero, Warm Sand buttons, and Deep Pine accents)

---

## 1. Color Tokens & Tailwind Styling

Use these exact colors so the FAQ section feels warm, calm, and visually distinct from the dark full-bleed Hero section above it.

| Role | Color Name | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Section Background** | Warm Parchment | `#F7F5F0` | Main `<section>` background |
| **Card Background** | Crisp White | `#FFFFFF` | Individual FAQ accordion card surface |
| **Card Border (Closed)** | Soft Warm Gray | `#E3DFD7` | Subtle `1px` border at rest |
| **Card Border (Open)** | Warm Sand | `#C9B79C` | `1.5px` highlight border when card is expanded |
| **Heading & Question Text** | Deep Spruce Charcoal | `#1C2622` | Section `<h2>` and card question labels |
| **Answer & Subtitle Text** | Muted Olive Gray | `#4B5752` | Section intro text and expanded card answers |
| **Eyebrow Tag** | Warm Bronze / Taupe | `#8C7258` | Small uppercase label above heading |
| **Chevron Icon (Closed)** | Warm Bronze / Taupe | `#8C7258` | Dropdown toggle icon |
| **Chevron Icon (Open)** | Deep Pine | `#1F3D32` | Rotated `180deg` chevron when expanded |
| **Divider (Inside Open Card)** | Soft Warm Gray | `#E3DFD7` | Thin `border-t` separating question from answer |

---

## 2. Layout, Grid & Spacing Measurements

| Element | Mobile (`< 768px`) | Tablet (`768px–1023px`) | Desktop (`>= 1024px`) |
| :--- | :--- | :--- | :--- |
| **Section Padding** | `px-5 py-16` (`20px` sides, `64px` vertical) | `px-8 py-20` | `px-8 py-24 max-w-6xl mx-auto` |
| **Header Block** | Centered, `mb-10` | Centered, `mb-12` | Centered, `max-w-2xl mx-auto mb-14` |
| **Grid Layout** | `grid-cols-1 gap-4 items-start` | `grid-cols-2 gap-5 items-start` | `grid-cols-3 gap-6 items-start` |
| **Card Padding & Radius** | `p-5 rounded-2xl` | `p-6 rounded-2xl` | `p-6 rounded-2xl` |
| **Question Typography** | `text-[16px] font-semibold leading-[1.4]` | Same | `text-[16.5px]` |
| **Answer Typography** | `text-[15px] leading-[1.65] pt-3.5 mt-4 border-t border-[#E3DFD7]` | Same | Same |

> **Important Grid Behavior:** Always include `items-start` on the grid container. This prevents neighboring collapsed cards in the same row from stretching vertically with empty space when one card is expanded.

---

## 3. Section Header & FAQ Copy (6 Cards = 2 Clean Rows on Desktop)

* **Eyebrow:** `COMMON QUESTIONS`
* **Heading (`<h2>`):** `Things You Might Be Wondering`
* **Subheading:** `Starting couples therapy can feel like a big step. Here are honest, straightforward answers to help you feel comfortable before we talk.`

### Cards Data (`faqs` array)

1. **Q:** `How much does a session cost?`  
   **A:** `Sessions are $180 for a full 50-minute appointment. I keep pricing transparent and straightforward—no surprise billing or hidden fees.`

2. **Q:** `Do you offer a free consultation first?`  
   **A:** `Yes. You can book a free 15-minute phone consult so both of you can ask questions, get a feel for my style, and see if we’re a good fit.`

3. **Q:** `Should both of us attend every session?`  
   **A:** `Usually, yes—our goal is helping you communicate together. Occasionally, we may schedule a brief individual check-in if it supports your progress.`

4. **Q:** `Do you offer in-person or online sessions?`  
   **A:** `Both. You can meet with me in person at my Austin office or join securely online from anywhere in Texas—whatever feels easiest for your week.`

5. **Q:** `What happens during our first session?`  
   **A:** `There’s no pressure to "fix" everything on day one. We’ll simply talk through what brought you in, what you both hope for, and how we can move forward calmly.`

6. **Q:** `How long do couples usually stay in therapy?`  
   **A:** `Every couple moves at their own pace. Some come for a few months to work through a specific rough patch; others prefer ongoing support to stay connected.`

---

## 4. Interaction & Component Behavior

* **Independent or Single-Open State:** Use a `useState(null)` hook (`openIndex`) so clicking a card smoothly expands its answer (and optionally collapses the previously open card, or use a `Set`/`Array` if you want multiple cards open at once).
* **Accessible Button Trigger:** Each card header should be a semantic `<button type="button" aria-expanded={isOpen}>` spanning the full width of the card with `text-left flex items-start justify-between gap-4`.
* **Chevron Animation:** Use `lucide-react` `ChevronDown` with `transition-transform duration-200` and rotate `rotate-180` when expanded.
* **Section Anchor:** Add `id="faqs"` to the `<section>` element so the Topbar's `FAQs` link (`#faqs`) scrolls smoothly straight to it.
* **Hover & Focus States:** Closed cards gently lift on hover (`hover:border-[#C9B79C]/80 hover:shadow-md transition-all duration-200`).