# PHASE 2E SPEC — `src/admin/pages/AdminSettings.jsx` (Practice Settings & FAQs)

## Goal
Build the therapist's live site editor in the warm-linen (`#FAF6F0`) glassmorphic shell. Changes here control the public website's intro copy, availability badge, pricing/offers, contact info, and FAQs (and will later sync straight to the Express backend + AI chat agent's knowledge base).

## Strict Scope
- **No revenue, income, request-volume, or client KPIs** on this page.
- Organize into clean, full-width frosted glass section cards (`bg-white/65 backdrop-blur-lg border border-white/80 rounded-3xl p-6 shadow-[0_6px_24px_rgba(31,61,50,0.05)]`) with a sticky bottom or top **`Save Changes`** bar showing a calm sage confirmation toast when saved.

## Sections
1. **Practice Identity & Live Availability**
   - Therapist Name (`Dr. Sarah Jenkins, LMFT`) & License/Location (`Austin, TX • Online across Texas`)
   - **Availability Badge Text** (e.g., `Accepting 2 new couples`) with a quick toggle (`Accepting New Clients` / `Waitlist Only`)
   - Bio / Intro paragraph textarea (used in the Hero/About section)

2. **Pricing & Offers**
   - **Couples Therapy Session:** Price (`$180`), Duration (`50 min`), Short Description
   - **Free Phone Consult:** Enabled toggle, Duration (`15 min`), Short Description
   - Optional **Special Offer / Note** field (e.g., *Sliding scale slots available upon request*)

3. **Contact & Practice Details**
   - Public Email, Phone Number, Office Address (for In-person Austin sessions), and Practice Hours

4. **FAQs Manager (Interactive CRUD)**
   - List of existing FAQs in clean, separated frosted rows (`bg-white/75 rounded-2xl border border-[#1F3D32]/10`)
   - Each FAQ item has inline-editable **Question** + **Answer** fields, subtle up/down reorder or drag handle feel, and a **`Delete`** icon button
   - **`+ Add FAQ`** button at the bottom that appends a blank editable FAQ card immediately