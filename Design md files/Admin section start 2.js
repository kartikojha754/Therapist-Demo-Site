# DESIGN SPEC — MODEL2 Therapist Admin Portal (Topbar Glassmorphic Edition)

## 1. Visual Direction & Color Palette
A calm, airy, "forest-meets-linen" dashboard designed for a solo private-pay couples therapist (Dr. Sarah Jenkins, LMFT). Replaces heavy dark sidebars with a sunlit skin-toned ivory canvas and floating frosted glass elements.

### Core Tokens
- **Canvas Base ("Warm Skin / Linen"):** `#FAF6F0`
- **Ambient Background Blobs (soft radial gradients behind canvas):**
  - Top-Left Sage Mist: `rgba(182, 204, 188, 0.28)`
  - Top-Right Warm Peach/Sand: `rgba(235, 214, 188, 0.32)`
  - Bottom-Center Pale Moss: `rgba(206, 220, 210, 0.22)`
- **Primary Brand ("Deep Pine"):** `#1F3D32` (active pill, primary buttons, key headings)
- **Secondary Accent ("Warm Bark"):** `#8C7258` (muted labels, subtle icons, soil accent)
- **Soft Highlight ("Warm Sand"):** `#C9B79C` (borders, secondary badges, hover tints)
- **Success / Available Sage:** `#3E7C61`
- **Pending / Amber Clay:** `#B87D4B`
- **Body Text:** `#1E2623` (primary), `#5C6661` (secondary/muted)

### Glassmorphism Surfaces
- **Floating Topbar Pill & Nav Capsule:**
  `bg-white/55 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_rgba(31,61,50,0.06)]`
- **Content Cards / KPI Tiles:**
  `bg-white/65 backdrop-blur-lg border border-white/80 rounded-3xl shadow-[0_6px_24px_rgba(31,61,50,0.05)]`
- **Hovering Detail Modal (Clients & Requests):**
  - Backdrop: `bg-[#1F3D32]/20 backdrop-blur-md`
  - Modal Panel: `bg-white/82 backdrop-blur-2xl border border-white/90 rounded-3xl shadow-[0_24px_60px_rgba(31,61,50,0.16)]`

---

## 2. Layout Architecture (Floating 3-Zone Topbar)
No left sidebar. Use a full-width, centered max-width container (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`).

### Top Navigation Bar (Sticky, Floating)
Positioned `sticky top-4 z-30 mb-8` with subtle top/bottom spacing so it visibly floats above the warm canvas as the user scrolls.

1. **Left Zone — Brand & Therapist Identity**
   - Reuse the circular sapling SVG badge (`h-10 w-10 rounded-full bg-[#EFEAE2] border border-[#1F3D32]/15`).
   - Beside it: **Dr. Sarah Jenkins** (bold, `#1F3D32`, `text-sm`) with subtle subtext **LMFT • Practice Portal** (`text-[11px] text-[#8C7258]`).
   - Clicking navigates back to the `home` tab.

2. **Center Zone — Floating Glass Pill Navigation**
   - A single long, rounded capsule (`rounded-full p-1.5 flex items-center gap-1`) using the glassmorphic surface token.
   - Contains the **4 core workspace sections**:
     - `Home` (Overview & Analytics)
     - `Requests` (with compact pill badge showing unread count, e.g. `3`)
     - `Clients` (Active couples directory)
     - `Calendar` (Weekly schedule & blocked days)
   - **Active Tab State:** Solid Deep Pine inner pill (`bg-[#1F3D32] text-[#FAF6F0] rounded-full shadow-sm transition-all duration-200`).
   - **Inactive Tab State:** `text-[#4A5550] hover:text-[#1F3D32] hover:bg-white/50 rounded-full`.

3. **Right Zone — Utility & Account Cluster**
   - **Settings Icon Button** (`Settings` from `lucide-react`): Glass circle (`h-10 w-10 rounded-full`). Clicking opens the **Practice Settings** tab (`settings`), highlighting the button in Deep Pine when active.
   - **Live Site Icon Button** (`ExternalLink`): Glass circle with tooltip *"View Live Site"*.
   - **Avatar / Menu Button** (`SJ` initials in `#1F3D32` circle): Opens a tiny glass dropdown with **Availability Status** (*"Accepting 2 new couples"*), **Practice Settings**, and **Log Out**.

### Responsive Behavior (Mobile `< 768px`)
- Left zone shows the circular sapling badge + short name.
- Right zone keeps the Settings icon + Avatar.
- Center pill navigation shifts neatly into either a **scrollable glass pill row directly below the top header** or a **floating bottom glass dock** so thumb navigation stays effortless on phones.

---

## 3. Page Structure (`src/admin/`)
```text
src/admin/
├── AdminLayout.jsx          # Warm linen canvas + ambient blobs + 3-zone floating glass topbar
├── pages/
│   ├── AdminHome.jsx        # Greeting, KPI glass cards, income chart, today's sessions
│   ├── AdminRequests.jsx    # Intake leads (Free 15-min Consult vs Full Session) + Convert button
│   ├── AdminClients.jsx     # Active couples grid/table + opens GlassModal on click
│   ├── AdminCalendar.jsx    # Simple weekly slot view
│   └── AdminSettings.jsx    # Editable intro, pricing ($180), offers, availability badge
└── components/
    └── GlassModal.jsx       # Reusable frosted floating detail window