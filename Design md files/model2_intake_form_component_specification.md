# Component Specification: Minimal Intake Form Modal (MODEL2)

**Target Stack:** React + Tailwind CSS (MERN Frontend)
**Component File:** `src/components/IntakeFormModal.jsx`
**Trigger / Flow:** Opens when a user selects either card inside the **Schedule Modal** (`'consult'` for Free 15-min phone consult, or `'session'` for $180 50-min session)
**Design Priority:** Mobile-First, calm, minimal, friction-free (under 60 seconds to complete)

---

## 1. Visual Design & Color Tokens

| Role | Color / Style | Usage |
| :--- | :--- | :--- |
| **Backdrop Overlay** | `bg-[#14201B]/75 backdrop-blur-md` | Soft, darkened botanical veil behind the modal |
| **Modal Card** | `bg-[#F7F3EE] border border-[#C9B79C]/40 rounded-3xl shadow-2xl` | Warm Alabaster / Cream form surface |
| **Headings & Labels** | `#1C2622` (Deep Spruce Charcoal) | Primary text and field labels |
| **Secondary / Helper Text** | `#4B463F` (Warm Olive Gray) | Micro-copy, placeholders (`#8A8277`), reassurance line |
| **Input Surface** | `bg-white/80 border border-[#D6CCB9] rounded-xl` | Clean, soft fields |
| **Input Focus State** | `focus:border-[#1F3D32] focus:ring-2 focus:ring-[#1F3D32]/15` | Calm Deep Pine highlight (no harsh black outlines) |
| **Selected Session Badge** | `bg-[#1F3D32]/10 text-[#1F3D32] border border-[#1F3D32]/15` | Pill showing the chosen card (`consult` or `session`) |
| **Toggle Pill (Active)** | `bg-[#1F3D32] text-[#F7F3EE]` | Selected Format / Best Time pill |
| **Toggle Pill (Inactive)** | `bg-white/70 text-[#4B463F] border border-[#D6CCB9]` | Unselected Format / Best Time pill |
| **Primary Submit Button** | `bg-[#1F3D32] hover:bg-[#162C24] text-[#F7F3EE] rounded-full` | Full-width pill CTA |

---

## 2. Props & State Contract

```jsx
// Expected props
<IntakeFormModal
  isOpen={boolean}
  sessionType="consult" | "session"   // 'consult' = Free 15-min, 'session' = $180 50-min
  onBack={() => void}                 // Returns to the 2-card Schedule Modal
  onClose={() => void}                // Closes the modal completely
/>
```

### Internal State
* `formData`: `{ names: "", email: "", phone: "", format: "Online", preferredTime: "Evenings", note: "" }`
* `isSubmitted`: `boolean` (switches card content to the calm confirmation view)
* `isSubmitting`: `boolean` (optional brief loading state for future API integration)

---

## 3. Layout & Minimal Fields (Only 5 Inputs)

### Container Sizing
* Outer overlay: `fixed inset-0 z-50 flex items-center justify-center p-4`
* Card: `w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8`

### Modal Header
* Top row:
  * Left: Subtle `← Back` button (`text-sm text-[#4B463F] hover:text-[#1C2622]`) calling `onBack`.
  * Right: `X` close icon button (`w-8 h-8 rounded-full`) calling `onClose`.
* Heading (`<h2>`): `A quick step before we talk` (`text-2xl font-semibold text-[#1C2622] mt-3`).
* Selected Session Pill (below heading):
  * If `sessionType === 'consult'`: `Free 15-min phone consult`
  * If `sessionType === 'session'`: `50-min session • $180`

### Form Fields
All inputs use:
`w-full bg-white/80 border border-[#D6CCB9] rounded-xl px-4 py-3 text-[15px] text-[#1C2622] placeholder:text-[#8A8277] focus:outline-none focus:border-[#1F3D32] focus:ring-2 focus:ring-[#1F3D32]/15 transition`

1. **Your Names** (`required`)
   * Type: `text`
   * Placeholder: `e.g., Maya & Sam`
2. **Email Address** (`required`)
   * Type: `email`
   * Placeholder: `you@example.com`
3. **Phone Number** (`required` only if `sessionType === 'consult'`, optional otherwise)
   * Type: `tel`
   * Placeholder: `(512) 555-0192`
4. **Preference Toggles** (Compact pills instead of a complex calendar picker)
   * **Format:** `In-person` | `Online`
   * **Best time:** `Mornings` | `Afternoons` | `Evenings`
5. **Brief Note (Optional)**
   * Label: `Anything you'd like me to know first? (optional)`
   * Type: `<textarea rows={2}>`
   * Placeholder: `A sentence or two is plenty—we'll cover the rest together.`

### Submit Button & Micro-Reassurance
* Full-width button: `w-full h-[50px] rounded-full bg-[#1F3D32] hover:bg-[#162C24] text-[#F7F3EE] text-[15.5px] font-medium transition active:scale-[0.99] mt-2`
  * Label for `'consult'`: `Request Consult`
  * Label for `'session'`: `Request First Session`
* Reassurance text centered below button (`text-[12.5px] text-[#4B463F] mt-3`):
  * `No payment today • Replies within 1 business day`

---

## 4. Calm Confirmation State (`isSubmitted === true`)

Replace the form body inside the same warm card with:
* Soft sage check icon inside a light circular badge (`w-14 h-14 rounded-full bg-[#1F3D32]/10 text-[#1F3D32] flex items-center justify-center mx-auto mb-4`).
* Heading: `Thank you, {formData.names}.` (`text-2xl font-semibold text-[#1C2622]`)
* Body text: `I’ve received your note and will reach out within one business day to confirm a time.` (`text-[15px] text-[#4B463F] leading-relaxed mt-2 max-w-sm mx-auto`)
* Action button: `Back to Site` (`mt-6 px-8 py-2.5 rounded-full bg-[#1F3D32] text-[#F7F3EE] text-sm font-medium`) calling `onClose`.

---

## 5. MERN Integration Hook (Future Phase)

Include a clean placeholder comment inside `handleSubmit`:

```jsx
// TODO: Connect to Express/MongoDB endpoint
// POST /api/appointments
// Payload: { ...formData, sessionType, price: sessionType === 'session' ? 180 : 0 }
```

* Pressing `Escape` or clicking the dark backdrop overlay should cleanly call `onClose`.