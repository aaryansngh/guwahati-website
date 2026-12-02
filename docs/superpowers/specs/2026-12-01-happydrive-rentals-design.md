# Happydrive Rentals — Guwahati Demo Landing Page Design Spec

**Date:** 2026-12-01  
**Target Business:** Happydrive Rentals (Guwahati, Assam)  
**Google Maps Profile:** https://maps.app.goo.gl/5mA9JqCrgBxWUHLe7  
**Workspace:** `/Users/notzebcs/Desktop/websites/car rental `

---

## 1. Purpose & Audience

This is a high-craft, interactive demo landing page built to pitch to the owner of **Happydrive Rentals** in Guwahati. It turns their existing local credibility (24×7 operation at Basistha Chariali, 4.8–5.0★ rating across 200+ local directory reviews, self-drive cars and two-wheelers, airport/station delivery) into a modern digital storefront designed to convert travelers heading across Guwahati, Assam, and Meghalaya straight into WhatsApp bookings.

### Verified Business Details (from Online Search)
- **Business Name:** Happydrive Rentals
- **Address:** H. No. 49, Kundil Nagar, Basistha Chariali Road (Beside Prity Store), Guwahati, Assam – 781029
- **Phone / WhatsApp:** `+91 93959 58055` (`https://wa.me/919395958055`)
- **Hours:** Open 24×7
- **Services:** Self-drive cars (hatchbacks, sedans, SUVs), self-drive bikes & scooters, Basistha Chariali hub pickup, doorstep / LGBI Airport / railway station delivery (extra charge), outstation Northeast road trips.
- **Reputation:** ~4.8–5.0★ across 200+ ratings on local platforms (Justdial / Magicpin).

> **Demo Disclaimer Policy:** Sample daily tariffs, specific vehicle availability counts, and illustrative route durations/reviews are clearly marked in the UI and code as demo placeholders so the owner knows what can be customized with their exact rate card.

---

## 2. Tech Stack & Architecture

- **Framework:** React 19 + Vite (TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with `@theme` design tokens
- **Motion:** `motion` (`motion/react`) with spring physics and `useReducedMotion()` support
- **Icons:** `@phosphor-icons/react` (consistent `light` / `regular` stroke weight; no mixed icon libraries, no hand-rolled icon paths)
- **Fonts:** Self-hosted / `@fontsource` packages (`@fontsource/outfit`, `@fontsource/plus-jakarta-sans`, `@fontsource/jetbrains-mono`) so typography renders offline and reliably without external `<link>` tags
- **Visual Assets:** Custom generated high-resolution imagery stored in `src/assets/` (hero SUV on a misty Northeast mountain highway, hatchback/sedan city drive, adventure motorcycle, and Guwahati/Meghalaya expedition scenery)

### Component Structure
```text
src/
  data/
    happydrive.ts        # Business info, fleet catalog, pickup zones, routes, demo reviews
  components/
    Navbar.tsx           # Single-line floating glass island nav + mobile full-screen drawer
    Hero.tsx             # Asymmetric split hero (min-h-[100dvh]) with double-bezel vehicle frame
    BookingCalculator.tsx# Interactive trip & WhatsApp quote estimator
    FleetShowcase.tsx    # Filterable fleet cards (All / SUVs & 4x4 / Hatchbacks & Sedans / Bikes & Scooters)
    ExpeditionBento.tsx  # Asymmetric 4-cell bento (value props + Guwahati/NE routes)
    RiderSentiment.tsx   # 3-card customer sentiment strip + rating badge
    LocationHub.tsx      # Basistha Chariali pickup hub, Google Maps CTA, 24x7 contact card
    Footer.tsx           # Compact dark footer with demo notice & verified NAP details
  App.tsx
  index.css
```

---

## 3. Visual & Design Rules

### Color System (Theme-Locked Dark Expedition Slate)
- **Canvas Background:** `#0B110F` (deep forest-slate)
- **Elevated Surface:** `#121B18` (pine charcoal) and `#17231F` (interactive card hover)
- **Text Primary:** `#F4F5F2` (crisp bone white)
- **Text Secondary:** `#9AA8A1` (muted sage-slate, WCAG AA compliant on `#0B110F` and `#121B18`)
- **Single Locked Accent:** `#E59838` (Expedition Amber) with `#0B110F` text on primary buttons for maximum contrast
- **Hairline Borders:** `rgba(244, 245, 242, 0.10)` outer rings and `inset 0 1px 0 rgba(255, 255, 255, 0.08)` top highlights

### Layout & Copy Discipline
- **Hero Fit:** `min-h-[100dvh]`, top padding ≤ `pt-24`, headline ≤ 2 lines, subtext ≤ 20 words, primary + secondary CTA visible above the fold.
- **CTA Consistency:** Primary booking intent uses one consistent label (`Book on WhatsApp`) across Navbar, Hero, and Location Hub; fleet cards use `Reserve Ride` to pre-fill the calculator/WhatsApp flow with that specific vehicle.
- **Eyebrow Restraint:** At most 2 uppercase tracking eyebrows across the entire 6-section page (Hero + Location Hub).
- **Shape Consistency:** `rounded-2xl` (`16px`) for content cards with double-bezel outer/inner nesting (`rounded-[20px]` outer shell + `rounded-[14px]` inner core), `rounded-full` for pill buttons and filter chips, `rounded-xl` for form controls.
- **Mobile Collapse (`< 768px`):** Every multi-column split, bento grid, and calculator grid collapses cleanly to single-column `w-full` with `px-4` padding.

---

## 4. Interactive Behavior & Verification

1. **Instant WhatsApp Quote Calculator:**
   - Inputs (each with explicit visible `<label>` above input, never placeholder-as-label):
     - Vehicle Category (`SUV & 4×4`, `Sedan`, `Hatchback`, `Bike & Scooter`) or pre-selected specific vehicle
     - Pickup Location (`Basistha Chariali Hub — Free`, `LGBI Airport Delivery`, `Guwahati Railway Station`)
     - Pickup Date & Return Date (validated so return ≥ pickup, defaulting to a 2-day trip)
     - Trip Scope (`Local Guwahati` vs. `Outstation Northeast`)
   - Outputs: Calculated day count, estimated base rental + delivery fee breakdown, explicit `Demo Estimate` badge, and a live `Send Quote on WhatsApp` link opening `https://wa.me/919395958055?text=...` with formatted trip details.
2. **Fleet Filter & Pre-Selection:**
   - Clicking a category tab filters the 6 fleet cards smoothly via Motion layout/enter transitions.
   - Clicking `Reserve Ride` on any vehicle card scrolls smoothly to the calculator, pre-selects that vehicle and its category/rate, and highlights the updated WhatsApp message.
3. **Verification Plan:**
   - Run `npm run build` and TypeScript check (`npx tsc --noEmit`) with zero errors.
   - Launch the local Vite preview and visually + interactively test in the browser (desktop + mobile viewport): hero fold fit, fleet filtering, calculator date/location updates, WhatsApp URL generation, and image loading.
