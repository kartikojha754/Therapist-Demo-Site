# PHASE 2C SPEC (OPTION 2) — `src/admin/pages/AdminClients.jsx` (Separated Row Format)

## Goal
Build a clean, scannable directory where **every client sits in their own separated, floating single-line glass box** (with subtle vertical spacing between boxes rather than one merged table). Clicking a box smoothly expands it inline to reveal full details, session history, and private notes.

## Strict Scope
- **No global revenue, income, or payment KPI cards** on this page.
- Top controls only: Page title (`Active Clients`), compact search input (by name or email), and minimal filter pills (`All` | `Online` | `In-person` | `Inactive`).

## Layout & Separated Row Box Design
- **Stack Container:** `flex flex-col gap-3` (every client is an independent floating box with clear breathing room between rows).
- **Box Surface:** `bg-white/70 backdrop-blur-xl border border-white/85 rounded-2xl overflow-hidden shadow-[0_4px_18px_rgba(31,61,50,0.04)] transition-all hover:shadow-[0_8px_24px_rgba(31,61,50,0.08)]`
- **Collapsed Single-Line Row:**
  - Small initials badge (`h-9 w-9 rounded-full`) + **Couple Names** (bold `#1F3D32`)
  - Format pill (`Online` / `In-person`)
  - Session count (`8 sessions`)
  - Next session / Last session timestamp (right-aligned)
  - Status pill (`Active` / `Paused`) + rotating `ChevronDown` icon

## Inline Expansion on Click
- Only one client box stays expanded at a time (clicking another collapses the previous one).
- Expanded panel sits directly beneath the row inside the same box with a soft `#FAF6F0/70` background and thin top divider (`border-t border-[#1F3D32]/10`):
  - **2-column detail grid:** Contact info (`email`, `phone`, start date) + recent session history log
  - **Private Therapist Notes** textarea (saved locally in state)
  - Quick action buttons: **`Log Completed Session`** and **`Toggle Active / Inactive`**

## Seed Data
Include the exact same 5 realistic active couples as Option 1 so you can compare both formats side by side cleanly.