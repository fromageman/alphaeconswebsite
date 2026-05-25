# AlphaEcons — Build & Deploy Spec

This folder contains a working static prototype of the AlphaEcons marketing site
+ multi-step sign-up wizard. Use it as the source of truth for design, copy,
and form behaviour when porting to a production stack.

---

## File tree

```
.
├── index.html             # Landing page markup + nav + theme + FAQ JS
├── styles.css             # Design tokens, components, responsive rules
├── wizard.jsx             # Multi-step sign-up form (React 18 via Babel)
├── app.jsx                # Tweaks panel mount (DESIGN REVIEW ONLY)
├── tweaks-panel.jsx       # Tweaks shell (DESIGN REVIEW ONLY)
├── assets/
│   ├── logo-full.jpg      # Original full-lockup logo (reference)
│   ├── logo-mark.png      # Square α tile — used in nav + footer brand mark
│   └── alpha-glyph.png    # Transparent α glyph mask — used for card watermarks
└── BUILD_NOTES.md         # This file
```

`app.jsx` and `tweaks-panel.jsx` are design-review-only — strip them before
deploying. See "Production checklist" below.

---

## Brand & design tokens

All tokens live in `:root` of `styles.css`. The site uses CSS variables
throughout — changing tokens reskins the whole site.

### Colors
| Token | Hex | Notes |
|---|---|---|
| `--navy-800` | `#0E2545` | Headline ink, primary text in light mode |
| `--navy-900` | `#07172E` | Deepest navy |
| `--emerald-500` | `#1FA582` | Brand green (default accent) |
| `--amber-500` | `#E8A442` | Brand amber (secondary accent) |
| `--cream-50` | `#FBF8F1` | Light-mode page bg |
| Dark bg | `#0A1426` | Dark-mode page bg |

Accent palette swaps via `<html data-accent="emerald|navy|amber">`. Default is
emerald. Wire to a CSS var; don't hardcode hex anywhere new.

### Typography
- **Display + body** — Geist (300–700) via Google Fonts
- **Mono accents** — Geist Mono
- Self-host both via `next/font` (or equivalent) in production for performance.

### Layout
- Max content width: 1180px (1320px wide variant for the syllabus row)
- Mobile breakpoint: 820px section content, 860px nav, 880px hero
- Section padding: `clamp(72px, 9vw, 128px)`

---

## Page sections (top → bottom)

1. **Sticky nav** — `<header.nav>`. Adds a bottom border once scrolled.
2. **Hero** — "Singapore's most engaging JC Economics tuition." Two CTAs +
   a sexy supply/demand SVG with a pulsing equilibrium dot.
3. **How we teach** — Philosophy strip, 3 cards.
4. **Syllabus** — H1 + H2 cards, plus 5 commitment cards:
   small group classes · weekly 1:1 consults · 48-hour marking ·
   exam-week intensives · Telegram support.
5. **Results / Testimonials** — 3 placeholders (Hwa Chong, Raffles, Eunoia).
   Replace once real testimonials land.
6. **FAQ** — Markup retained but `hidden`. Flip the attribute when ready.
7. **Sign-up** — Multi-step React wizard. See below.
8. **Footer**.

---

## Sign-up wizard (`wizard.jsx`)

9 steps, one question per screen. Keyboard-first:
- `Enter` advances (with validation)
- `Esc` or back button goes back
- `1`–`9` quick-picks options on choice steps

### Schema
| # | id | type | options / validation |
|---|---|---|---|
| 1 | `role` | choice | Student · Sibling · Parent |
| 2 | `name` | text | min length 2 |
| 3 | `email` | email | regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` |
| 4 | `phone` | tel | ≥ 8 digits |
| 5 | `channel` | choice | Telegram · WhatsApp |
| 6 | `year` | choice | JC1 · JC2 · JC3 · Sec 4 · Others |
| 7 | `school` | text | min length 2 |
| 8 | `subject` | choice | H1 Economics · H2 Economics |
| 9 | `source` | choice | Word of mouth · Flyers · Referral from current / ex-student · Instagram · TikTok · 小红书 / RedNote · Others |

### Current behaviour
On submit, the wizard logs to console and `postMessage`s
`{ type: "alphaecons_signup", payload }`. **Wire this to a real backend** —
see the deployment prompt below.

---

## Theming

- `<html data-theme="dark|light">` swaps all tokens.
- Pre-paint script in `<head>` reads `localStorage.alpha-theme`, falls back to
  `prefers-color-scheme`. No FOUC.
- Nav has a sun/moon toggle that persists user choice.
- System preference is honoured unless user manually toggles.

---

## Format / logistics commitments

These are real brand promises on the site. Wire ops accordingly:

| Promise | Operational implication |
|---|---|
| Small group classes (2–10, 1.5–2 h weekly) | Cap group sizes in your booking system |
| Weekly 1:1 consults (30 min each) | Calendly / Cal.com slot per student per week |
| 48-hour marking turnaround | SLA — Trello/Notion board to track |
| Exam-week intensives | One-off blocks around promos/prelims |
| Telegram support | Single brand channel — not WhatsApp on the support side |

---

## Production checklist

Before deploying:

1. **Remove design-review code**
   - Delete `app.jsx` and `tweaks-panel.jsx`
   - Remove their `<script type="text/babel">` tags from `index.html`
   - Hardcode `<html data-theme="…" data-accent="…">` to your chosen defaults
     (or keep the JS-driven toggle)

2. **Port React inline → real bundler** — see deploy prompt

3. **Wire the form to a backend** — see deploy prompt

4. **Self-host fonts** via `next/font` or `<link>` to your own woff2

5. **Add SEO meta**
   - `og:image` (1200×630, navy bg + α glyph)
   - `og:title`, `og:description`, `og:url`, `og:type=website`
   - `twitter:card="summary_large_image"`
   - JSON-LD `EducationalOrganization` schema

6. **Add legal pages** — Privacy + Terms (Singapore PDPA basics)

7. **Analytics** — Plausible or Umami (privacy-friendly, PDPA-safe)

8. **Replace placeholder testimonials and contact links** once real ones exist.

## Pre-launch KIV / TODO

- Replace placeholder testimonials before final launch. Current testimonial names,
  schools, and grade jumps are placeholders.
- Replace placeholder social links before final launch. Current Instagram, TikTok,
  and RedNote URLs are placeholders.
- Review Privacy and Terms pages before final launch for Singapore PDPA fit,
  consent wording, data-retention expectations, and operator contact details.

---

## Known-good behaviour to preserve

- ✅ Light + dark mode flip with no flash
- ✅ Multi-step form: validation, keyboard nav, number quick-pick, progress bar
- ✅ All "Sign up" / "Book consultation" CTAs anchor to `#wizard-root` with
   `scroll-margin-top: 88px` so the form lands cleanly under the sticky nav
- ✅ Responsive: single column on mobile, two columns on tablet+
- ✅ Accessible: focus rings, aria roles, semantic structure
- ✅ FAQ accordion (CSS `grid-template-rows: 0fr → 1fr`)
- ✅ `prefers-reduced-motion` disables transitions + the equilibrium pulse
