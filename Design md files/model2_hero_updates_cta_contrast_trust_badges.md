# Update Specification: MODEL2 Hero Section (CTA Contrast & Trust Badges)

**Scope:** Apply these updates strictly to **MODEL2** (`HeroSection.jsx` and `tailwind.config.js`). Do **not** modify `Navbar.jsx`, the script heading, the Option 2 subheadline, or the background image/scrim.

---

## 1. Change Hero Primary CTA Button Color (High Contrast)

**Problem:** The current Deep Pine (`#1F3D32`) button blends into the dark botanical scrim/background image.  
**Solution:** Switch the **hero's primary button** (`Schedule Your First Session`) to **Warm Sand (`#C9B79C`)** with **Deep Spruce Charcoal (`#1C2622`)** text. This pops clearly against the dark green overlay while staying 100% cohesive with the existing palette.

### `tailwind.config.js` (Optional token addition)
Add a lighter hover shade and updated glow shadow for the Warm Sand button:
```javascript
colors: {
  // ...existing tokens
  sand: {
    DEFAULT: "#C9B79C",
    hover: "#D6C6AE",
  },
},
boxShadow: {
  // ...existing tokens
  "cta-sand": "0 8px 24px rgba(0, 0, 0, 0.28)",
},
```

### Updated Hero CTA Button Classes (`HeroSection.jsx`)
Replace the existing `bg-pine text-linen` styling on the **hero primary button only** with:
```jsx
className="w-full max-w-[320px] sm:w-auto sm:px-10 h-[54px] rounded-full bg-sand hover:bg-sand-hover text-spruce text-[16px] font-semibold shadow-cta-sand active:scale-[0.98] transition-all duration-200"
```

---

## 2. Replace Micro-Text with Checkmark Badges

**Remove:** The plain micro-reassurance line currently below the hero button:
> `50-minute sessions • In-person in Austin & online across TX`

**Replace with:** A clean, wrapped row/grid of **4 compact trust badges**, each featuring a crisp checkmark icon (`Check` from `lucide-react`, or a simple inline SVG tick).

### Badge Copy
1. `50-minute sessions`
2. `In-person in Austin`
3. `Online across TX`
4. `$180 transparent rate`

### Badge Styling & Layout (Mobile-First)
* **Container:** Centered flex-wrap group placed `mt-6` (`24px`) below the primary button.
  ```jsx
  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 max-w-[360px] sm:max-w-xl">
  ```
* **Individual Badge Pill:** Frosted glass look so it sits naturally over the dark background image without competing with the main CTA button.
  ```jsx
  <div className="inline-flex items-center gap-1.5 rounded-full bg-linen/12 border border-linen/20 backdrop-blur-sm px-3 py-1.5 text-[12.5px] font-medium text-linen/95">
    <Check className="w-3.5 h-3.5 text-sand shrink-0" strokeWidth={2.5} />
    <span>{label}</span>
  </div>
  ```

> **Note:** Keep the secondary low-friction link (*`Not sure where to start? Book a free 15-min intro call →`*) positioned cleanly **below** the badge group (`mt-5`).

---

## 3. Verification Checklist
- [ ] Primary hero CTA button (`Schedule Your First Session`) stands out immediately against the dark hero overlay on mobile (`375px`–`430px`) and desktop.
- [ ] Hover/tap state shifts smoothly from `#C9B79C` to `#D6C6AE`.
- [ ] Old plain micro-text line is completely removed.
- [ ] All 4 checkmark badges wrap evenly and remain legible over the hero background image.
- [ ] If `lucide-react` is not installed, use a lightweight inline SVG checkmark instead of installing extra packages.