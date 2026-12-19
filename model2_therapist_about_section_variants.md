# Component Specification: "Meet the Therapist" — 3 Layout Variants (MODEL2)

**Target Stack:** React + Tailwind CSS (MERN Frontend)  
**Placement on Page:** Directly between `<HeroSection />` and `<FaqSection />`  
**Design Priority:** Mobile-First  
**Palette Alignment:** Seamless transition with MODEL2's dark botanical theme (`Deep Pine #1A2B24`, `Warm Sand #C9B79C`, `Soft Off-White #F4F1EC`)

---

## Shared Content & Placeholders (Used Across All 3 Variants)

* **Eyebrow:** `MEET YOUR THERAPIST`
* **Name & Credentials:** `Dr. Sarah Jenkins, LMFT` *(placeholder)*
* **One-Line Hook:** `Helping Austin couples slow down the arguments and feel like partners again.`
* **Pull Quote (Format B):** `“My goal isn’t to pick a side—it’s to make sure both of you feel genuinely heard.”`
* **Short Bio:** `With over 8 years of experience in private practice, I offer a calm, grounded space where you don’t have to perform or pretend everything is fine. Whether you’re navigating a rough patch or just feeling distant, we’ll work together at a pace that feels safe for both of you.`
* **Credential Pills:**
  * `Licensed in Texas`
  * `Gottman Trained`
  * `8+ Years Experience`
* **Mini-Boxes (Format C only):**
  1. **Education:** `M.A. in Marriage & Family Therapy, UT Austin`
  2. **Modalities:** `EFT, Gottman Method, Trauma-Informed`
  3. **Approach:** `Warm, Direct & Judgment-Free`
* **Action Link:** `Book a free 15-min intro with Sarah →` *(triggers `onOpenBooking('consult')`)*
* **Placeholder Photo:** Use a warm, natural-light portrait URL (`aspect-[4/5]` for Formats A & C; square `1:1` circular crop for Format B).

---

## Variant 1: Split Card (`src/components/AboutSplitCard.jsx`)
*Best balance of warmth and trust—recommended default.*

* **Section Styling:** `bg-[#1A2B24] px-5 py-16 md:px-8 md:py-24` (with `id="about"`)
* **Container:** `max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center`
* **Left Column (Photo — `md:col-span-5`):**
  * Centered on mobile (`max-w-[300px] mx-auto md:max-w-none`), `w-full aspect-[4/5] rounded-2xl object-cover border border-[#334C41] shadow-xl`.
* **Right Column (Bio — `md:col-span-7`):**
  * Eyebrow (`text-xs uppercase tracking-[0.14em] text-[#C9B79C] font-medium mb-3`).
  * Name (`text-3xl md:text-4xl font-semibold text-[#F4F1EC] mb-2`).
  * One-line hook (`text-lg text-[#C9B79C]/90 font-medium mb-4`).
  * Bio paragraph (`text-[15.5px] leading-[1.7] text-[#C8D1CC] mb-6`).
  * 3 compact credential pills (`flex flex-wrap gap-2 mb-6`), styled with `rounded-full bg-[#243930] border border-[#334C41] px-3 py-1.5 text-[12.5px] text-[#F4F1EC]/90`.
  * Subtle underlined link (`text-[14.5px] text-[#C9B79C] underline underline-offset-4 hover:text-[#D6C6AE] transition-colors`).

---

## Variant 2: Centered Editorial Portrait (`src/components/AboutEditorial.jsx`)
*Minimal, calm, magazine-like layout with light copy.*

* **Section Styling:** `bg-[#1A2B24] px-5 py-16 md:px-8 md:py-24` (with `id="about"`)
* **Container:** `max-w-2xl mx-auto text-center flex flex-col items-center`
* **Visual:** Circular portrait (`w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-2 border-[#C9B79C] p-1 shadow-lg mb-6`).
* **Content Stack:**
  * Eyebrow (`text-xs uppercase tracking-[0.14em] text-[#C9B79C] mb-2`).
  * Name (`text-2xl md:text-3xl font-semibold text-[#F4F1EC] mb-4`).
  * Italic pull quote (`font-serif italic text-xl md:text-2xl leading-[1.45] text-[#F4F1EC]/95 mb-5 max-w-xl`).
  * Concise bio (`text-[15.5px] leading-[1.7] text-[#C8D1CC] mb-6`).
  * Centered credential pills (`flex flex-wrap justify-center gap-2 mb-6`).
  * Underlined action link (`text-[14.5px] text-[#C9B79C] underline underline-offset-4`).

---

## Variant 3: Profile + Credentials Row (`src/components/AboutWithCredentials.jsx`)
*Ideal for established therapists who want degrees, modalities, and approach highlighted.*

* **Section Styling:** `bg-[#1A2B24] px-5 py-16 md:px-8 md:py-24` (with `id="about"`)
* **Top Part:** Reuses the exact 2-column layout of **Variant 1 (Split Card)** (`max-w-5xl mx-auto`).
* **Bottom Part (Credentials Row):**
  * Positioned below the split card (`mt-12 pt-10 border-t border-[#334C41]`).
  * Responsive grid: `grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6`.
  * Each mini-box: `rounded-2xl bg-[#243930] border border-[#334C41] p-5 text-left`.
    * Label: `text-[11px] uppercase tracking-[0.14em] text-[#C9B79C] font-medium mb-1.5`
    * Value: `text-[15px] text-[#F4F1EC] font-medium leading-[1.5]`