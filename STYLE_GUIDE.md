# Community Support Tracker – Style Guide

## 1. Color Palette

* Primary Brand Red: `#A14646` (Page background, main text, borders, buttons)
* Secondary Warm Peach: `#fbc982` (Main content background, header/footer text)
* Navigation Link Gold: `#FDB773` (Nav links)
* Dark Burgundy: `#3b1414` (Form labels and legends)
* Focus Outline: `#5c2727` (Keyboard focus indicator)
* Error Red: `#7a0000` (Validation error messages)
* Success Green: `#1d4d1d` (Form confirmation messages)
* White: `#ffffff` (Button text)

## 2. Typography

* Page Title (`h1`): `2.25rem` (`36px`), bold (`700`), `1.2` line height
* Section Heading (`h2`): `1.75rem` (`28px`), semi-bold (`600`), `1.25` line height
* Body & Inputs: `1rem` (`16px`) default size
* Error Text (`.error`):** `0.875rem` (`14px`), `1.4` line height
* Text Alignment:** Centered globally (`body`, `main`, `footer`); left-aligned inside form lists (`li`)

## 3. Layout & Spacing

* Main Container (`main`): `1.5rem 1rem` padding on mobile; expands to `2rem 1.5rem` on desktop (`min-width: 1024px`).
* Navigation (`nav`): Flexbox layout, centered, wrapping enabled with `0.5rem` gap and `1rem` padding.
* Forms (`form`): Centered with a maximum width of `32rem` (`512px`). Form list items (`li`) use `1rem` bottom margin with no bullet points.

## 4. Components & Borders

* Buttons (`button`): Solid `#A14646` background, `#ffffff` text, no border, `0.5rem` border radius (`--radius-md`), `0 1.5rem` horizontal padding.
* Text, Number & Date Inputs: Full width (`100%`), `2px solid #A14646` border, `0.25rem` border radius (`--radius-sm`), `0.5rem` padding, `box-sizing: border-box`.
* Fieldsets (`fieldset`): `2px solid #A14646` border, `0.5rem` border radius.

## 5. Accessibility Standards

* Touch Targets: All interactive elements (`nav a`, `button`, inputs, and `fieldset label`) must have a minimum height/width of `44px`.
* **Focus States (`:focus-visible`): `3px solid #5c2727` outline with a `2px` offset for keyboard navigation.
* Form Feedback: Error messages (`.error`) stay hidden (`display: none`) until triggered and reserve `1.4em` minimum height to prevent layout shifts.


## 4. Accessibility & States
- **Focus States:** Never remove `:focus-visible` outlines without providing a high-contrast custom focus ring.
- **Contrast:** All body text must maintain at least a `4.5:1` contrast ratio against its background.
- **Interactive Targets:** Buttons and links must have a minimum clickable area of `44px × 44px` on touch screens.
- **Motion:** Wrap animations in `@media (prefers-reduced-motion: no-preference)`.
