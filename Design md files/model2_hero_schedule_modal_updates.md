# Update Specification: MODEL2 (Hero CTA, Trust Badges & Schedule Modal)

**Scope:** Apply these updates strictly to **MODEL2** (`HeroSection.jsx`, `BookingModal.jsx`, and `tailwind.config.js`). Do **not** modify `Navbar.jsx`, the script heading, the Option 2 subheadline, or the hero background image/scrim.

---

## 1. Change Hero Primary CTA Button Color (High Contrast)

**Problem:** The current Deep Pine (`#1F3D32`) button blends into the dark botanical scrim/background image.

**Solution:** Switch the **hero's primary button** (`Schedule Your First Session`) to **Warm Sand (`#C9B79C`)** with **Deep Spruce Charcoal (`#1C2622`)** text.

### `tailwind.config.js` (Token Additions)

```javascript
colors: {
  // ...existing tokens
  sand: {
    DEFAULT: "#C9B79C",
    hover: "#D6C6AE",
  },
  taupe: {
    card: "#6B584A",      // Warm muted brown/taupe card surface (pairs with dark sage)
    border: "#8C7665",    // Subtle warm border for definition
  },
},
boxShadow: {
  // ...existing tokens
  "cta-sand": "0 8px 24px rgba(0, 0, 0, 0.28)",
},
```

### Updated Hero CTA Button Classes (`HeroSection.jsx`)

```jsx
className="w-full max-w-[320px] sm:w-auto sm:px-10 h-[54px] rounded-full bg-sand hover:bg-sand-hover text-spruce text-[16px] font-semibold shadow-cta-sand active:scale-[0.98] transition-all duration-200"
```

---

## 2. Replace Micro-Text with Checkmark Badges

**Remove:** `50-minute sessions • In-person in Austin & online across TX`

**Replace with:** 4 frosted-glass checkmark badges below the primary CTA (`mt-6`):

1. `50-minute sessions`
2. `In-person in Austin`
3. `Online across TX`
4. `$180 transparent rate`

```jsx
<div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 max-w-[360px] sm:max-w-xl">
  {badges.map((label) => (
    <div
      key={label}
      className="inline-flex items-center gap-1.5 rounded-full bg-linen/12 border border-linen/20 backdrop-blur-sm px-3 py-1.5 text-[12.5px] font-medium text-linen/95"
    >
      <Check className="w-3.5 h-3.5 text-sand shrink-0" strokeWidth={2.5} />
      <span>{label}</span>
    </div>
  ))}
</div>
```

> Keep the secondary link (*`Not sure where to start? Book a free 15-min intro call →`*) cleanly **below** the badge group (`mt-5`).

---

## 3. Redesign Schedule Panel / Booking Modal (`BookingModal.jsx`)

**Problem:** The current panel shown after clicking `Schedule` / `Book` feels awkward and unstructured.

**Solution:** Replace it with a clean, centered modal keeping the **existing dark botanical background shade/overlay** (`bg-[#162C24]/80 backdrop-blur-md`). Inside, display **2 warm, cohesive cards** side-by-side on desktop (stacked on mobile) and a clear **Close button**.

### Card Design (Warm Brown / Taupe Palette)
* **Card Background:** `bg-[#6B584A]` (Warm Muted Brown/Taupe) — blends harmoniously with the dark green/sage backdrop while adding warmth. *(Alternative darker shade if needed: `#4A3F35`).*
* **Card Border:** `border border-[#8C7665]/60`
* **Corner Radius & Padding:** `rounded-2xl p-6 flex flex-col items-center text-center`
* **Price Typography:** `text-3xl font-semibold text-linen tracking-tight`
* **Session Duration (Smaller text below price):** `text-sm text-linen/80 mt-1`
* **Card Button:** Full-width pill button taking the user to the booking form (`onSelectOption('consult' | 'session')`), styled in **Warm Sand** (`bg-sand hover:bg-sand-hover text-spruce font-semibold rounded-full h-[46px] w-full mt-6`).

### Exact Card Content (2 Cards Only)

| Element | Card 1: Intro Call | Card 2: Full Session |
| :--- | :--- | :--- |
| **Title / Eyebrow** | `INTRO CALL` (`text-[11px] uppercase tracking-[0.14em] text-sand mb-2`) | `COUPLES THERAPY` (`text-[11px] uppercase tracking-[0.14em] text-sand mb-2`) |
| **Price** | `Free` | `$180` |
| **Duration (below price)** | `15-minute phone consult` | `50-minute session` |
| **Action Button** | `Request Free Call` | `Book Session` |

### Close Button
* Place a clearly visible **Close button** at the bottom of the modal (and/or an `X` icon in the top-right corner of the modal container):
  * **Bottom Close Button:** Text/ghost pill button (`mt-6 px-6 py-2.5 rounded-full border border-linen/25 text-linen/90 text-sm hover:bg-linen/10 transition-colors`).
  * Clicking the backdrop overlay or pressing `Escape` should also close the modal cleanly.

### Layout Structure (Mobile-First)
```jsx
<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#162C24]/80 backdrop-blur-md p-5">
  <div className="relative w-full max-w-xl rounded-3xl border border-linen/15 bg-[#1C2622]/90 p-6 sm:p-8 shadow-2xl">
    <h2 className="text-center font-sans text-xl font-medium text-linen mb-6">
      Choose Your Session
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Card 1: Free 15-min */}
      {/* Card 2: $180 50-min */}
    </div>

    <div className="mt-6 flex justify-center">
      <button
        onClick={onClose}
        className="px-6 py-2.5 rounded-full border border-linen/25 text-linen/90 text-sm font-medium hover:bg-linen/10 transition-colors"
      >
        Close
      </button>
    </div>
  </div>
</div>
```

---

## 4. Verification Checklist

* [ ] Clicking either the topbar `Schedule` button or hero CTA opens the redesigned modal over the existing dark shade backdrop.
* [ ] Both cards display a warm brown/taupe surface (`#6B584A`) with clear pricing (`Free` / `$180`), smaller duration text below (`15-minute phone consult` / `50-minute session`), and a full-width Warm Sand pill button.
* [ ] Cards stack cleanly on mobile (`375px`–`430px`) and sit side-by-side on tablet/desktop (`sm:grid-cols-2`).
* [ ] Clicking each card's button routes/transitions to the booking form (or passes the selected type `'consult'` / `'session'` to state).
* [ ] The `Close` button cleanly dismisses the modal.