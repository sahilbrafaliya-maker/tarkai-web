# TARK AI — Core UI Design System & iOS-Inspired Style Guide (`style.md`)

This document defines the visual language, color tokens, typography, **iOS-inspired border radii**, frosted glassmorphism surfaces, hairline borders, diffused shadows, and component patterns for the **TARK AI** web application. All buttons, badges (`span`), cards, inputs, and containers follow an **iOS-inspired aesthetic** built on TARK AI's signature teal & light palette.

---

## 1. Color Palette

### Core Brand Palette (Defined in `app/globals.css`)
| Token Name | CSS Variable | Hex | RGB | Role & Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Brand Lightest (Canvas)** | `--color-brand-lightest` / `--background` | `#D4EEEE` | `212, 238, 238` | Primary canvas tint, frosted navbar surface (`bg-brand-lightest/75`), soft section backgrounds |
| **Brand Light (Glow)** | `--color-brand-light` | `#9FEFFF` | `159, 239, 255` | Ambient background glows, luminous highlights, cyan accents |
| **Brand Accent (Teal)** | `--color-brand-accent` | `#2DA5A3` / `#20A6A8` | `45, 165, 163` | Primary brand accent, primary CTA buttons, active states, focus rings, badges |
| **Brand Dark (Deep Teal)** | `--color-brand-dark` | `#186474` | `24, 100, 116` | Secondary headings, warm/deep teal hover states, subtle borders, nav text |
| **Brand Darkest (Ink)** | `--color-brand-darkest` / `--foreground` | `#0F1C1E` | `15, 28, 30` | Primary ink/text, dark headings, high-contrast dark cards & footer (`#021214`) |

### Extended Surface & iOS Glass Tokens
- **Canvas Background:** `#FFFFFF` / `#F8FCFC` / `#EAF7F7` alternating clean sections.
- **Elevated Frosted Card Surface:** `rgba(255, 255, 255, 0.82)` with `backdrop-filter: blur(20px) saturate(180%)` and subtle inner top highlight `inset 0 1px 0 rgba(255, 255, 255, 0.75)`.
- **Grouped / Inset Surface:** `#F4FAFA` or `rgba(234, 247, 247, 0.75)`.
- **Frosted Navigation / Floating Bar:** `rgba(212, 238, 238, 0.75)` with `backdrop-filter: blur(24px) saturate(180%)` and `border: 1px solid rgba(255, 255, 255, 0.65)`.
- **Muted Body Text:** `#4D666D` or `slate-600`.
- **Hairline Border (iOS Separator):** `rgba(32, 166, 168, 0.14)` on light cards; `rgba(255, 255, 255, 0.65)` on frosted glass inner highlights.

---

## 2. iOS Design Principles

1. **Frosted Glass & Vibrancy:** Navigation bars, floating badges, modals, and cards use translucent backgrounds with `backdrop-blur-xl` (`20px–24px`) and subtle inner top-edge highlights (`inset 0 1px 0 rgba(255, 255, 255, 0.65)`).
2. **Continuous Rounded Corners:** Generous radii across all containers—never sharp `0px` or tiny `4px` corners on cards, inputs, or buttons.
3. **Hairline Separators:** Use `1px` low-opacity borders (`border-[#20A6A8]/15` or `border-slate-200/75`) instead of heavy outlines.
4. **Soft Diffused Shadows:** Multi-layered, airy teal-tinted shadows (`rgba(24, 100, 116, 0.06)`–`0.12`) for depth without harshness.
5. **Tactile Spring Feedback:** Interactive buttons, pills, and cards scale down subtly on press (`active:scale-[0.97]`) with smooth iOS deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`).

---

## 3. iOS Border Radius Scale

| Element Type | Tailwind Class | Value |
| :--- | :--- | :--- |
| **Form Inputs, Inset Fields, Compact Chips** | `rounded-2xl` | `16px` |
| **Inner Media Frames, Icon Tiles, Dropdowns** | `rounded-2xl` / `rounded-3xl` | `16px` / `24px` |
| **Standard iOS Cards, Bento Tiles, Accordions** | `rounded-3xl` / `rounded-[28px]` | `24px` / `28px` |
| **Hero Containers, Showcase Cards, Modals** | `rounded-4xl` (`rounded-[32px]`) | `32px` |
| **All Buttons, Nav Bar, Badges (`span`), Segmented Controls** | `rounded-full` | `9999px` |

---

## 4. Typography

- **Heading Font (`h1`–`h6`):** `Sora` (`var(--font-sora), sans-serif`), weights `600`, `700`.
- **Body / UI Font:** `Manrope` (`var(--font-manrope), sans-serif`), weights `400`, `500`, `600`.
- **Mono / Numeric Font:** `"Courier New", monospace` (use `tabular-nums` for durations, stats, and step numbers).

---

## 5. Elevation & Shadows

- **iOS Card Shadow (`shadow-ios`):**
  `0 4px 20px -2px rgba(24, 100, 116, 0.06), 0 1px 3px rgba(15, 28, 30, 0.04)`
- **iOS Elevated / Hover Shadow (`shadow-ios-lg`):**
  `0 16px 40px -8px rgba(24, 100, 116, 0.14), 0 4px 12px -2px rgba(32, 166, 168, 0.08)`
- **Primary Button Glow (`shadow-teal-glow`):**
  `0 8px 24px -4px rgba(32, 166, 168, 0.32)`
- **Floating Glass Nav Shadow:**
  `0 8px 32px rgba(15, 28, 30, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.65)`

---

## 6. Component Specifications (iOS Standard)

### A. Floating iOS Navigation Bar
- **Shape:** `rounded-full` floating pill centered at top (`top-4`).
- **Surface:** `bg-brand-lightest/75 backdrop-blur-2xl border border-white/65 shadow-ios-nav`.
- **Links:** `rounded-full` pill links with spring `layoutId` hover pill (`bg-white/60`).

### B. Buttons (iOS Pill Style)
All buttons MUST use `rounded-full font-semibold transition-all duration-200 active:scale-[0.97] cursor-pointer`:
- **Primary (Teal Accent):** `rounded-full bg-linear-to-r from-[#2DA5A3] to-[#186474] text-white shadow-teal-glow hover:-translate-y-0.5 px-7 py-3.5`
- **Secondary (Frosted Glass):** `rounded-full bg-white/80 backdrop-blur-md text-[#0F1C1E] border border-[#20A6A8]/20 hover:bg-white hover:border-[#20A6A8]/45 px-7 py-3.5`
- **Dark Ink:** `rounded-full bg-[#0F1C1E] text-white hover:bg-[#20A6A8] shadow-md px-6 py-3`

### C. Badges & Category Spans
- **Category / Eyebrow Pill (`span`):** `rounded-full bg-[#20A6A8]/10 text-[#20A6A8] border border-[#20A6A8]/20 px-4 py-1.5 text-xs font-semibold`
- **Frosted Pill Tag:** `rounded-full bg-white/85 backdrop-blur-md text-[#186474] border border-[#20A6A8]/15 px-3 py-1 text-xs font-semibold`

### D. Cards (iOS Grouped & Bento Cards)
- **Standard Glass Card:** `rounded-3xl bg-white/85 backdrop-blur-xl border border-[#20A6A8]/15 shadow-ios p-6`
- **Feature / Showcase Card:** `rounded-4xl bg-white border border-slate-200/75 shadow-ios p-6 sm:p-8`
- **Media Frame Inside Card:** `rounded-2xl sm:rounded-3xl overflow-hidden`

### E. Form Inputs (iOS Inset Style)
- `rounded-2xl bg-[#F8FCFC] border border-[#20A6A8]/20 px-4 py-3.5 text-[#0F1C1E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#20A6A8]/25 focus:border-[#20A6A8]`
