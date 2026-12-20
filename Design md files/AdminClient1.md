# PHASE 2C SPEC (OPTION 1) — `src/admin/pages/AdminClients.jsx` (Card Format)

## Goal
Build a calm, searchable directory of active couples rendered as a responsive grid of frosted glass cards. Clicking any card opens the reusable `GlassModal.jsx` hovering window with full contact info, session history, and private therapist notes.

## Strict Scope
- **No global revenue, income, or payment KPI cards** on this page.
- Top controls only: Page title (`Active Clients`), compact search input (by name or email), and minimal format/status filter pills (`All` | `Online` | `In-person` | `Inactive`).

## Layout & Card Design
- **Grid:** `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5`
- **Card Surface:** `bg-white/65 backdrop-blur-lg border border-white/80 rounded-3xl p-5 shadow-[0_6px_24px_rgba(31,61,50,0.05)] hover:shadow-[0_12px_32px_rgba(31,61,50,0.09)] hover:-translate-y-0.5 transition-all cursor-pointer`
- **Inside Each Card:**
  - Couple initials avatar (`bg-[#1F3D32]/10 text-[#1F3D32]`) + **Couple Names** (e.g., `Maya & Alex Rivera`)
  - Status pill (`Active` in sage `#3E7C61` tint or `Paused` in muted bark `#8C7258` tint)
  - Compact 2-row metadata: Format (`Online • TX` / `In-person • Austin`) & Last Session date
  - Bottom line: Next upcoming session pill (e.g., `Next: Thu, 10:00 AM`) + subtle session count (`8 sessions`)

## Click Action (`GlassModal.jsx`)
- Displays full contact info (`email`, `phone`), format, start date, and session history list (recent dates + notes summary).
- Editable **Private Therapist Notes** textarea (saved locally in state).
- Quick action buttons: **`Log Completed Session`**, **`Toggle Active / Inactive`**, and **`Close`**.

## Seed Data
Include 5 realistic active couples (mix of `Online` and `In-person`, 1 marked `Paused` or `Inactive`).