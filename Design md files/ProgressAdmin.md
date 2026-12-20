# MODEL2 — Therapist Admin Portal Progress

## 1. Aim & Core Constraints
- **Goal:** Build a standalone, calm, therapist-only admin portal (`src/admin/`) for Dr. Sarah Jenkins, LMFT (Austin, TX • $180/50-min sessions • Free 15-min phone consults) to manage daily sessions, income, incoming requests, active couples, calendar, and live site settings.
- **Visual Direction:** "Forest-meets-linen" glassmorphic aesthetic (replaces the earlier dark sidebar design, which was reverted as too plain).
  - **Canvas Base:** Warm skin/linen `#FAF6F0` with 3 subtle fixed ambient radial blobs (sage mist, warm peach-sand, pale moss).
  - **Brand Palette:** Deep Pine (`#1F3D32`), Warm Bark (`#8C7258`), Warm Sand (`#C9B79C`), Success Sage (`#3E7C61`), Pending Amber Clay (`#B87D4B`).
  - **Glassmorphism:** Frosted translucent pills and cards (`bg-white/55–65`, `backdrop-blur-lg/xl`, `border-white/80`) with slightly crisper inner tables (`bg-white/80–85`) for readability.
- **Navigation Constraint:** **Floating 3-zone topbar** (no left sidebar).
  - **Left:** Circular organic sapling badge + `Dr. Sarah Jenkins` (`LMFT • Practice Portal`).
  - **Center:** Rounded glass pill capsule with `Home`, `Requests` (with live unread badge), `Clients`, and `Calendar`.
  - **Right:** `Settings` icon button, `Live Site` external link icon, and `SJ` avatar dropdown (`Accepting 2 new couples`, `Practice Settings`, `Log Out`).
- **Strict KPI Ownership Rule:** No unnecessary or duplicated summary KPIs across sections. Every metric belongs strictly to its own tab:
  - `Home & Analytics` → **Only** owner of income, pending/collected payments, session counts, and revenue breakdown.
  - `Requests` → **Only** intake volume, request type (`Free Consult` vs. `Full Session`), and review status (no dollar amounts or revenue).
  - `Clients` → **Only** active couples info, session history, and private notes.
  - `Calendar` → **Only** schedule slots and blocked days.
  - `Practice Settings` → **Only** editable bio/intro, pricing, offers, and availability badge.
- **Architecture Rule:** Keep `src/admin/` cleanly separated so it can be gated behind authentication (`<ProtectedRoute>`) later and connected to the Express backend.

---

## 2. Completed
- [x] **Design Spec Finalized (`ADMIN_DESIGN.md`):** Locked in the warm-linen canvas, ambient gradients, 3-zone floating glass topbar, glassmorphism tokens, and 5-page architecture.
- [x] **Phase 1 — Admin Shell (`src/admin/AdminLayout.jsx`):**
  - Warm `#FAF6F0` canvas with ambient radial blobs.
  - Floating 3-zone glassmorphic topbar with mobile responsive scrollable pill row.
  - Live tab switching across `home`, `requests`, `clients`, `calendar`, and `settings`.
  - Temporary `/admin` preview route wired in `src/App.jsx`.
- [x] **Phase 2A — Home & Analytics (`src/admin/pages/AdminHome.jsx`):**
  - Greeting row + timeframe pill switcher (`This Month` | `Last 30 Days` | `Quarter`).
  - 4 dedicated KPI glass cards (`Collected Income`, `Pending Payments`, `Completed Sessions`, `Upcoming This Week`).
  - 6-week stacked revenue bar chart (Collected vs. Pending) + Online vs. In-person ratio bar.
  - Today's upcoming sessions list.
  - Interactive payment log table with one-click **`Mark Paid`** updating income KPIs live in state.
- [x] **Phase 2B — Reusable Modal + Requests (`GlassModal.jsx` & `AdminRequests.jsx`):**
  - Reusable frosted floating `GlassModal.jsx` (backdrop blur, Escape & click-outside dismiss).
  - Request filter pills (`All` | `Free Consults` | `Full Sessions` | `Accepted`).
  - Compact **Requests Summary Strip** with timeframe toggle (`Today` | `7 Days` | `All`) showing request volume, Free Consults, Full Sessions, and Awaiting Action (no dollar/revenue metrics).
  - 2-column grid of frosted request cards opening `GlassModal` with **`Accept & Schedule Call`**, **`Convert to Client`**, and **`Decline`**.
  - Topbar `Requests` unread badge synced dynamically via `onPendingCountChange`.

---

## 3. Left to Build
- [ ] **Phase 2C — `src/admin/pages/AdminClients.jsx`:**
  - Searchable/filterable directory of active couples (names, format, last session, status).
  - Clicking any couple opens `GlassModal.jsx` with full contact details, session history, private therapist notes textarea, and quick actions (*Log Completed Session*, *Move to Inactive*).
  - No global revenue KPIs on this tab.
- [ ] **Phase 2D — `src/admin/pages/AdminCalendar.jsx`:**
  - Clean weekly view showing booked appointments and available windows.
  - Simple toggle to block off days/hours.
- [ ] **Phase 2E — `src/admin/pages/AdminSettings.jsx`:**
  - Separate tab for editing therapist bio/intro, availability badge (*"Accepting 2 new couples"*), session pricing ($180), offers, and FAQs.
- [ ] **Phase 3 — Backend, Auth & Production Wiring:**
  - Connect `AdminRequests`, `AdminClients`, `AdminCalendar`, and `AdminSettings` to real Express/database endpoints.
  - Sync `AdminSettings` edits into the AI chat agent's knowledge base (`knowledge.md`) so the bot never quotes outdated pricing or availability.
  - Move AI chat agent logic from n8n to Express `POST /api/chat`.
  - Wrap `/admin` in a real `<ProtectedRoute>` authentication gate.