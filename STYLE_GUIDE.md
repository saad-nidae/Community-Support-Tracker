# Website UI & CSS Style Guide

This document defines the visual tokens, layout rules, and CSS conventions for the website.

## 1. Design Tokens (CSS Variables)
Always use defined CSS custom properties (`var(--...)`) rather than hardcoding hex values or pixel sizes.

### Colors
- **Brand:** `--color-primary` (`#2563EB`), `--color-primary-hover` (`#1D4ED8`)
- **Neutrals:** `--color-bg` (`#FFFFFF`), `--color-surface` (`#F8FAFC`), `--color-border` (`#E2E8F0`)
- **Text:** `--color-text-main` (`#0F172A`), `--color-text-muted` (`#475569`)
- **Status:** `--color-success` (`#16A34A`), `--color-error` (`#DC2626`)

### Typography
- **Font Families:** `--font-sans` (`'Inter', system-ui, sans-serif`), `--font-mono` (`'Fira Code', monospace`)
- **Scale:** Base size is `16px` (`1rem`). Use `rem` for font sizes and `em` or unitless values for line-height.
  - **H1:** `2.25rem` / line-height `1.2` / weight `700`
  - **H2:** `1.75rem` / line-height `1.25` / weight `600`
  - **Body:** `1rem` / line-height `1.6` / weight `400`
  - **Small/Caption:** `0.875rem` / line-height `1.4` / weight `400`

### Spacing & Radius
- **Spacing Scale:** Multiples of `4px` (`0.25rem`): `--space-1` (`4px`), `--space-2` (`8px`), `--space-4` (`16px`), `--space-6` (`24px`), `--space-8` (`32px`), `--space-12` (`48px`).
- **Border Radius:** `--radius-sm` (`4px`), `--radius-md` (`8px`), `--radius-lg` (`16px`), `--radius-full` (`9999px`).

---

## 2. Layout & Breakpoints
- **Approach:** Write mobile-first CSS (`min-width` media queries).
- **Max Container Width:** `1200px` centered with `16px` (`--space-4`) horizontal padding on mobile and `24px` (`--space-6`) on desktop.
- **Breakpoints:**
  - `sm`: `640px` (Large phones / small tablets)
  - `md`: `768px` (Tablets)
  - `lg`: `1024px` (Laptops / small desktops)
  - `xl`: `1280px` (Large desktops)

---

## 3. CSS Architecture & Rules
- **Naming Convention:** Use BEM (`block__element--modifier`, e.g., `.card__title--featured`) in `kebab-case`.
- **Low Specificity:** Style with classes only. Avoid styling raw HTML tags (outside of base resets) or using `#id` selectors.
- **No `!important`:** Never use `!important` except for utility override classes (e.g., `.sr-only`, `.hidden`).
- **Units:** Use `rem` for typography, `px` for `1px` borders/hairlines, and `%` / `vw` / `fr` for layout widths.
- **Layout Tools:** Use CSS Grid for two-dimensional page/card layouts and Flexbox for one-dimensional alignment (navbars, button groups).

**Do:**
```css
.btn--primary {
  background-color: var(--color-primary);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-md);
}
```

**Don't:**
```css
#header div.nav > button {
  background-color: #2563EB !important;
  padding: 8px 16px;
}
```

---

## 4. Accessibility & States
- **Focus States:** Never remove `:focus-visible` outlines without providing a high-contrast custom focus ring.
- **Contrast:** All body text must maintain at least a `4.5:1` contrast ratio against its background.
- **Interactive Targets:** Buttons and links must have a minimum clickable area of `44px × 44px` on touch screens.
- **Motion:** Wrap animations in `@media (prefers-reduced-motion: no-preference)`.
