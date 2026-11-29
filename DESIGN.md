# Cosmos Healing Center — Design Specification

## 1. Visual Theme & Atmosphere

A warm, editorial wellness site for **Swati Dabhi**, Reiki Grandmaster and healer. The design should feel personal, grounded and quietly luxurious rather than like a generic spiritual template.

Keywords: warm ivory, deep plum, botanical, tactile, intimate, editorial, intentional.

Core idea: **“Find your calm. Wear your intention.”** The site pairs Swati’s real portrait with close-up crystal photography, generous serif typography and restrained botanical details.

## 2. Color Palette & Roles

```css
:root {
  --color-bg: #F7F3EC;
  --color-surface: #FFFCF7;
  --color-ink: #2D1E2B;
  --color-muted: #6E5B64;
  --color-plum: #5A2948;
  --color-plum-dark: #3F1933;
  --color-rose: #C98B91;
  --color-rose-soft: #E9D5D2;
  --color-sage: #8EA08C;
  --color-sage-soft: #DDE3D7;
  --color-gold: #B58B4A;
  --color-line: #DED3C8;
  --color-whatsapp: #2F6B4F;
  --color-white: #FFFFFF;
}
```

Roles:
- Page background: `--color-bg`
- Main text: `--color-ink`
- Secondary text: `--color-muted`
- Primary action and dark sections: `--color-plum` / `--color-plum-dark`
- Decorative warmth: `--color-rose`, `--color-rose-soft`
- Botanical accents: `--color-sage`, `--color-sage-soft`
- Rules and dividers: `--color-line`
- WhatsApp action: `--color-whatsapp`
- Gold is decorative only; never use it for small body text.

All body and interactive text must meet WCAG AA contrast. Do not use rose, sage or gold as small text on ivory.

## 3. Typography Rules

Fonts:
- Display: **Cormorant Garamond**, weights 500 and 600.
- Body/UI: **Manrope**, weights 400, 500, 600 and 700.
- Load from Google Fonts with a preconnect and fallback stacks.

```css
--font-display: "Cormorant Garamond", Georgia, serif;
--font-body: "Manrope", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Scale:
- Hero H1: `clamp(3rem, 5.2vw, 5.6rem)`, line-height `0.93`, weight 500.
- Section H2: `clamp(2.6rem, 4.5vw, 4.5rem)`, line-height `1.02`.
- H3: `clamp(1.55rem, 2.4vw, 2.15rem)`.
- Body: `1rem` to `1.08rem`, line-height `1.75`.
- Small/UI: `0.82rem` to `0.92rem`, line-height `1.5`, weight 600.
- Hero and section headings use sentence case.
- Use letter-spacing sparingly: `-0.035em` for large display text; `0.02em` for small labels.
- Do not use all-caps eyebrows above every section. At most one or two purposeful labels.

## 4. Component Stylings

### Buttons

Primary:
- Background `--color-plum`, text `--color-white`.
- Border-radius: `999px`.
- Min-height: 48px; padding `0.8rem 1.4rem`.
- Hover: background `--color-plum-dark`, transform `translateY(-2px)`.
- Active: transform `translateY(0)`.
- Focus-visible: 3px outline `--color-gold`, offset 3px.
- Disabled: opacity 0.5, cursor not-allowed.

Secondary:
- Transparent background, `--color-plum` text, 1px border `--color-plum`.
- Hover: background `--color-plum`, text `--color-white`.

Text link:
- Underline offset 5px, thickness 1px.
- Hover: color `--color-plum`, underline thickness 2px.
- No automatic trailing arrows.

### Navigation

- Fixed/sticky top bar, 84px desktop / 72px mobile.
- Background `--color-bg` at 94% opacity after scroll; subtle bottom border only when scrolled.
- Brand uses display serif, two lines: “Cosmos” / “Healing Center”.
- Links use body font, sentence case.
- Mobile menu is a real button with accessible expanded state and a panel that closes on link selection and Escape.

### Product items

Do not place every product in an identical floating card. Use a responsive editorial grid with images of varied proportions, product names beneath, and thin dividers where useful.
- Image wrapper: overflow hidden, background `--color-surface`.
- Border-radius: 4px on images; 0 on product text blocks.
- Hover: image scale 1.035, product name color `--color-plum`.
- No default drop shadow on product items.
- Product quick-view may be a modal/drawer with a shadow because it genuinely floats.

### Service rows

- Two-column list with generous padding and a 1px `--color-line` divider.
- Hover: background `--color-surface`, slight inset padding shift.
- Each row has a title, short description and text enquiry link.
- No rounded card treatment for every service.

### Forms

- Inputs: surface background, 1px `--color-line`, 4px radius, min-height 48px.
- Focus: border `--color-plum`, 3px outline with plum at low opacity.
- Error: plum-dark text plus an explicit message; not colour alone.
- Labels are always visible.
- Submit opens a pre-filled WhatsApp enquiry; do not simulate a successful server submission.

### FAQ

- Native button controls with `aria-expanded`.
- Answer region animates max-height/opacity only.
- Divider style, not card style.
- Focus-visible follows the global focus treatment.

## 5. Layout Principles

- Maximum content width: 1240px.
- Desktop gutters: 48px; tablet 32px; mobile 20px.
- Vertical rhythm: 96px desktop, 64px mobile between major sections.
- Use CSS Grid and Flexbox; no fixed-height text containers.
- Hero: asymmetric two-column composition, roughly 55% copy / 45% portrait.
- Portrait crop sits in an arch-shaped frame with a small offset crystal image or botanical line detail.
- Services: two-column editorial list.
- Products: 12-column asymmetric grid; items span different widths and image ratios.
- About: portrait and text split with a narrow credential column.
- Contact: deep plum section with ivory text and a simple WhatsApp enquiry form.

## 6. Depth & Elevation

Shadows are scarce and meaningful:
- Sticky header: none; use background and hairline.
- Product images: none.
- Mobile menu: `0 18px 50px rgba(45, 30, 43, 0.12)`.
- Product dialog / quick-view: `0 28px 80px rgba(45, 30, 43, 0.22)`.
- Intent-finder result: no shadow; use a surface colour step and border.

Use hairline borders, background steps and space to separate most content.

## 7. Animation & Interaction

Interaction level: **L2 — fluid but restrained**.

Required signature moments:
1. Hero H1 mask/reveal on load.
2. Section headings reveal with IntersectionObserver.
3. Body/eyebrow content reveals with a short stagger.
4. Primary CTA has a subtle magnetic/hover response on pointer devices.
5. Product gallery uses hover image scale and an accessible quick-view dialog.
6. Ambient hero background includes a slow, low-cost orbital line/particle movement.

Implementation:
- CSS first; IntersectionObserver for reveals.
- `requestAnimationFrame` for any pointer-follow effect.
- Sticky header changes state after 24px scroll.
- Hero portrait uses a small parallax transform capped at 12px.
- Marquee intention strip may move slowly, but must pause for reduced motion.
- All interactive elements have hover and focus-visible states.
- `prefers-reduced-motion` removes parallax, marquee movement, large transforms and non-essential looping animation; opacity fades may remain short.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 8. Do's and Don'ts

### Do
- Use Swati’s real portrait and the curated bracelet photography.
- Keep copy warm, direct and specific.
- Use sentence case and purposeful whitespace.
- Make WhatsApp the primary enquiry path with pre-filled messages.
- Provide a visible wellness disclaimer.
- Keep product names descriptive without inventing medical benefits.
- Ensure every control works by keyboard.
- Test at 320px, 390px, 768px and 1440px.

### Don't
- Do not show Bhavini Thakkar, “Soul Space”, social handles, Instagram/Facebook chrome or “Convert to PPT” UI.
- Do not use medical claims such as migraine relief, PCOD balance, fertility, weight loss, sugar balance or addiction cure.
- Do not invent testimonials, certifications, years of experience, delivery promises or prices.
- Do not use a full-bleed purple gradient hero with a centred headline and two generic buttons.
- Do not put every item in an identical rounded card with the same shadow.
- Do not use emoji as interface icons.
- Do not use all-caps labels above every heading.
- Do not add a trailing arrow to every link.
- Do not auto-play audio or video.
- Do not hide focus indicators.

## 9. Responsive Behavior

Breakpoints:
- `>= 1100px`: full desktop layout.
- `768–1099px`: two-column hero and about, simplified product grid.
- `<= 767px`: single column, portrait below hero copy, mobile navigation, stacked service list, two-column product grid where space permits.
- `<= 420px`: single-column product grid or compact two-column tiles, larger tap targets, reduced display type.

Accessibility:
- Body text contrast at least 4.5:1.
- Large text contrast at least 3:1.
- Control/focus indication at least 3:1 against adjacent colours.
- Pointer targets at least 44×44 CSS px on touch layouts.
- No horizontal scrolling at 320px.
- Visible focus, logical heading order and accessible names for all controls.
- Dialog traps focus, closes on Escape and returns focus to the trigger.
- Colour is never the only signal for selected filters or form errors.
