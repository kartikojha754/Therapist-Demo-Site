# PHASE 2A SPEC — `src/admin/pages/AdminHome.jsx` (Home & Analytics)

## Goal
Build the therapist's daily command center and revenue analytics board inside the warm-linen (`#FAF6F0`) glassmorphic shell. This page is the **sole owner** of income, payment, and session-completion KPIs—do not duplicate these metrics on other tabs.

## 1. Visual Hierarchy & Layout (`space-y-6`)
- **Top Greeting Row:**
  - Left: `"Good afternoon, Dr. Jenkins"` (`text-2xl font-semibold text-[#1F3D32]`) + concise date subtitle (`Sunday, Dec 20 • Austin, TX`).
  - Right: Compact timeframe pill switcher (`This Month` | `Last 30 Days` | `Quarter`) styled as a mini glass pill matching the topbar.

- **Row 1 — 4 Dedicated Analytics KPI Cards (`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4`):**
  Glass surface: `bg-white/65 backdrop-blur-lg border border-white/80 rounded-3xl p-5 shadow-[0_6px_24px_rgba(31,61,50,0.05)]`
  1. **Collected Income:** `$3,240` (`18 paid × $180` • green sage delta `+12% vs last month`)
  2. **Pending Payments:** `$540` (`3 unpaid sessions` • subtle Amber Clay `#B87D4B` indicator)
  3. **Completed Sessions:** `18` (`11 Online • 7 In-person`)
  4. **Upcoming This Week:** `6` (`4 Couples • 2 Free Consults`)

- **Row 2 — Main Split Grid (`grid grid-cols-1 lg:grid-cols-3 gap-6`):**
  - **Left (2/3 width) — Income Breakdown Card:**
    - Clean bar/area chart (using lightweight SVG bars or `recharts` if already installed) showing weekly revenue over the last 6 weeks in Deep Pine (`#1F3D32`) for **Collected** and Warm Sand (`#C9B79C`) for **Pending**.
    - Below or beside the chart header: crisp 2-pill legend (`Collected` / `Pending`) and **format split progress bar** (*Online across TX* vs. *In-person Austin*).
  - **Right (1/3 width) — Today's Sessions Card:**
    - Chronological list of today's booked appointments (e.g., `10:00 AM — Maya & Alex R. (Online • $180)`, `1:30 PM — Free 15-min Consult • Sam & Jordan`, `4:00 PM — Elena & Chris T. (In-person • $180)`).
    - Each row shows time, couple name, session type badge (`50-min Session` or `Free Consult`), and a subtle payment status pill (`Paid` / `Pending` / `Free`).

- **Row 3 — Recent Session Payment Log (Full-width Glass Card):**
  - Clean, airy table (`bg-white/80` inner surface for razor-sharp readability) listing the 5 most recent sessions:
    - Columns: `Couple` | `Date` | `Format` | `Amount` | `Status` | `Action`
    - One-click **`Mark Paid`** button on `Pending` rows (updates status locally in state and immediately recalculates **Collected Income** and **Pending Payments** KPIs above).

## 2. Realistic Seed Data
Keep dummy data in a local array inside `AdminHome.jsx` matching the practice rates:
- Couples Therapy Session: **$180** (50 min)
- Free 15-Min Phone Consult: **$0** (15 min)
- Mix of `Paid` and `Pending` rows across `Online` and `In-person`.

## 3. Scope Guardrail
- Mount `<AdminHome />` inside `AdminLayout.jsx` when `activeTab === 'home'`.
- Remove the temporary 3-card preview row from `AdminLayout.jsx` so KPIs only live inside `AdminHome.jsx`.
- Do NOT add income or payment KPIs to `requests`, `clients`, `calendar`, or `settings` placeholder views.