# PHASE 2B SPEC — `src/admin/pages/AdminRequests.jsx` + `GlassModal.jsx`

## Goal
Manage incoming intake submissions from the public website (Free 15-min Phone Consults & Full Session requests) with a calm, uncluttered workflow to review, accept, complete intro calls, convert to active clients, or decline.

## Strict Scope
- **No income, payment, or session-revenue KPIs** on this page.
- Top filter bar replaces KPI cards: glass pill filter tabs (`All`, `Free Consults`, `Full Sessions`, `Accepted / Call Scheduled`).

## 1. Reusable `src/admin/components/GlassModal.jsx`
A clean, accessible floating glassmorphism overlay used by both `AdminRequests.jsx` and (next) `AdminClients.jsx`:
- **Backdrop:** `fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F3D32]/20 backdrop-blur-md`
- **Panel:** `w-full max-w-xl max-h-[88vh] overflow-y-auto bg-white/82 backdrop-blur-2xl border border-white/90 rounded-3xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(31,61,50,0.16)]`
- **Controls:** Soft close (`X`) circle button top-right, Escape-key close, and backdrop-click close.

## 2. Layout & Card Design (`AdminRequests.jsx`)
- **Header Row:**
  - Title: `"Incoming Requests"` (`text-2xl font-semibold text-[#1F3D32]`) + brief subtitle (`Review new consults and couples therapy inquiries`).
  - Right: Minimal glass pill filter (`All` | `Free Consults` | `Full Sessions` | `Accepted`).
- **Request Cards Grid (`grid grid-cols-1 md:grid-cols-2 gap-4`):**
  - Surface: `bg-white/65 backdrop-blur-lg border border-white/80 rounded-3xl p-5 shadow-[0_6px_24px_rgba(31,61,50,0.05)] hover:shadow-[0_12px_32px_rgba(31,61,50,0.08)] transition-all cursor-pointer`
  - Each card shows:
    - Couple names + submitted timestamp (e.g., `2 hours ago`)
    - Request type pill (`Free 15-min Consult` in Warm Sand tint vs. `Full 50-min Session` in Deep Pine tint)
    - Preferred format (`In-person • Austin` or `Online • Texas`) & time window (`Mornings` / `Afternoons` / `Evenings`)
    - Short 1–2 line preview of their optional intake note
    - Status pill (`New`, `Call Scheduled`, `Converted`, or `Declined`)
- **Click Action → Opens `GlassModal.jsx`:**
  - Displays full contact info (email, phone), preferred format/time, and complete intake note.
  - Workflow action buttons along the bottom:
    - **`Accept & Schedule Call`** (moves `New` → `Call Scheduled`)
    - **`Convert to Client`** (moves `Call Scheduled` / `New` → `Converted`, showing a calm confirmation toast/banner)
    - **`Decline`** (subtle muted bark-brown secondary action)
- **Live Badge Sync:** Pass `onPendingCountChange` callback up to `AdminLayout.jsx` so the `Requests` unread pill count in the topbar automatically drops when a `New` request is accepted, converted, or declined.

## 3. Realistic Seed Data
Include 4 realistic sample submissions:
- 2 × `New` (1 Free 15-min Phone Consult, 1 Full 50-min Session)
- 1 × `New` Free 15-min Phone Consult
- 1 × `Call Scheduled` (ready to be converted to a client)