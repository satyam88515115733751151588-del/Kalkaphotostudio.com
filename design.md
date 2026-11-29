# Kalka Digital — Design System

The visual rules for kalkaphotostudio.com. Everything here is taken from the live `styles.css` and the pages in the repo. Use it as the reference when adding pages, features, or handing work to a designer or an AI tool.

**Design idea:** *The Editorial Gallery.* A quiet, monochrome, magazine-like frame so the photographs are the only colour on the page. Soft "liquid glass" surfaces, serif headlines, tiny uppercase labels, and slow, springy motion.

---

## 1. Principles

1. **Photos first.** The UI is black, white and grey. Never add brand colours that compete with client photos.
2. **Editorial typography.** Big, tight serif headlines with an italic accent word, paired with small, wide-spaced uppercase sans labels.
3. **Liquid glass.** Navbar, inputs, cards and tabs are translucent, softly blurred, with a bright inner rim, so they feel like glass over the page.
4. **Pill shapes.** Buttons, inputs, tabs and the navbar are fully rounded. Larger containers use big radii (18–28px).
5. **Calm motion.** Content fades up gently; interactive things bounce slightly with a spring curve. Nothing flashes or loops.
6. **Light and dark are equals.** Every component must work in both themes using the tokens below, never hard-coded colours.

---

## 2. Colour

All colours are CSS variables on `:root` (light) and `[data-theme="dark"]` (dark). **Always use the variable, never the hex.**

### Core tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--surface` | `#f9f9f9` | `#111111` | Page background |
| `--surface-container-lowest` | `#ffffff` | `#0d0d0d` | Cards on the page, footer (dark) |
| `--surface-container-low` | `#f3f3f3` | `#181818` | Subtle section bands |
| `--surface-container` | `#eeeeee` | `#1e1e1e` | Panels |
| `--surface-container-high` | `#e8e8e8` | `#252525` | Hover / raised panels |
| `--surface-container-highest` | `#e2e2e2` | `#2c2c2c` | Strongest panel fill |
| `--surface-dim` | `#dadada` | `#2a2a2a` | Skeletons, disabled |
| `--on-surface` | `#1a1c1c` | `#e8e8e8` | Main text, primary button fill |
| `--on-surface-variant` | `#474747` | `#999999` | Secondary text, captions |
| `--outline` | `#777777` | `#666666` | Placeholders, icons at rest |
| `--outline-variant` | `#c6c6c6` | `#333333` | Hairlines, dividers |
| `--primary` | `#000000` | `#e2e2e2` | Strong accents |
| `--primary-fixed` | `#5e5e5e` | `#a0a0a0` | Button hover |

### Glass tokens

| Token | Light | Dark |
|---|---|---|
| `--glass-fill` | `rgba(255,255,255,.04)` | `rgba(255,255,255,.025)` |
| `--glass-fill-strong` | `rgba(255,255,255,.46)` | `rgba(255,255,255,.07)` |
| `--glass-blur` / `--glass-blur-strong` | `3px` / `8px` | same |
| `--glass-rim` | `rgba(255,255,255,.95)` | `rgba(255,255,255,.32)` |
| `--glass-rim-soft` | `rgba(255,255,255,.55)` | `rgba(255,255,255,.14)` |
| `--glass-edge` | `rgba(0,0,0,.08)` | `rgba(0,0,0,.5)` |
| `--glass-shadow` | soft 32px drop | deeper drop |

### Status colours (account and admin only)

Used sparingly, and only for feedback messages.

| State | Light | Dark |
|---|---|---|
| Error | `#b23a3a` on `rgba(200,60,60,.12)` | `#e88080` |
| Success | `#2f8a5f` on `rgba(60,160,110,.14)` | `#6dbf99` |
| Neutral info | `--on-surface` on `rgba(120,120,120,.12)` | same |

**Rules:** text on `--surface` must be `--on-surface` or `--on-surface-variant`. Do not introduce a brand colour. Dark mode is switched with `data-theme="dark"` on the root element and remembered per visitor.

---

## 3. Typography

| Role | Font | Weights |
|---|---|---|
| Headlines (h1–h3), brand name, prices, big numbers | **Noto Serif** | 400, 700, italic 400 |
| Body, labels, buttons, forms, nav | **Inter** | 300, 400, 500, 600 |
| Icons | **Material Symbols Outlined** | variable |

Loaded from Google Fonts in `styles.css`. Always keep a fallback (`serif` / `sans-serif`).

### Scale

The site renders at **80% scale** (`html { font-size: 80% }`), so `1rem` ≈ 12.8px. Sizes below are in `rem`.

| Style | Size | Details |
|---|---|---|
| Page headline (h1) | `2rem`–hero `clamp` | Noto Serif, `letter-spacing: -0.04em`, `line-height: 1.05`. Put one word in `<em>` for the italic accent (e.g. "Let's curate your *visual legacy.*") |
| Section title (h2) | `1.15–1.2rem` | Noto Serif, `letter-spacing: -0.03em` |
| Card title | `0.9–1rem` | Inter 600 or Noto Serif, `-0.01em` to `-0.02em` |
| Body / helper text | `0.72–0.78rem` | Inter 400, `line-height: 1.55–1.6`, colour `--on-surface-variant` |
| Form input text | `0.78rem` | Inter 400 |
| **Label / eyebrow** | `0.52–0.6rem` | Inter, **UPPERCASE**, `letter-spacing: 0.15–0.22em`, colour `--on-surface-variant` |
| Brand (navbar) | `1rem` | Noto Serif 700, `-0.04em` |

**Rules:** headlines are tight (negative tracking); labels are loose (wide positive tracking) and always uppercase. Don't use bold sans for headlines. Don't centre-align long paragraphs.

---

## 4. Layout and spacing

- **Page gutter:** `--px: 38px` left/right on desktop.
- **Navbar offset:** content starts below `--nav-height: 78px` (+24px breathing room).
- **Section rhythm:** `3–5rem` vertical padding between major sections.
- **Form gaps:** `1.1rem` between fields, `0.4rem` between label and field.
- **Cards:** `1rem–1.1rem` inner padding; `0.8rem` between stacked cards.
- **Account card width:** `480px` max, centred.
- **Breakpoints in use:** `1359px`, `1080px` (tablet), `768px` (footer stacks), `600px`, `540px` (small phones).
- **Mobile first-class:** most customers arrive from WhatsApp or Instagram on phones. Check every change at ~380px wide.

### Radii

| Element | Radius |
|---|---|
| Buttons, inputs, tabs, navbar, pills | `9999px` |
| Textareas | `24px` |
| Cards / lite panels | `18px` |
| Large cards (account) | `28px` |
| Admin cards | `12px` |

---

## 5. Surfaces and depth

The signature "liquid glass" recipe. Reuse it, don't reinvent it:

```css
background: var(--glass-fill-strong);
backdrop-filter: blur(var(--glass-blur-strong)) saturate(160%);
box-shadow:
  0 0 0 0.5px var(--glass-edge),
  inset 0 0 0 1px var(--glass-rim-soft),
  inset 0 1.5px 1px var(--glass-rim),
  var(--glass-shadow);
```

- **Navbar** uses the lighter `--glass-fill` and tiny `--glass-blur` (almost transparent) so photos show through. It has a faint legibility halo on text.
- **Fields, cards, filter bars** use `--glass-fill-strong` so they are visible on a plain page.
- Depth comes from soft shadow plus the inner rim. **No hard borders** except `1px` hairlines in `--outline-variant`.

---

## 6. Components

### Island navbar
Floating pill, fixed `16px` from top, centred, `58px` tall. Serif brand + vertical hairline divider, icon-over-label tabs with a sliding glass "lens" behind the active tab, account icon, theme toggle, and a **Book a Session** button. On mobile it collapses to a drawer with large links and the same Book button at the bottom.

### Buttons

| Type | Style |
|---|---|
| **Primary** (`.btn-book`, `.btn-auth`, `.btn-send`) | Fill `--on-surface`, text `--surface`, pill, Inter `0.58–0.6rem` uppercase, `letter-spacing: 0.15–0.18em`, padding about `0.62rem 1.15rem` (nav) / `0.95rem 1.6rem` (forms). Hover: `scale(1.02–1.05)` with spring easing |
| **Ghost** (`.btn-ghost`) | Transparent, text `--on-surface`, `inset 0 0 0 1px var(--outline-variant)` |
| **Disabled / busy** | `opacity: .55`, `cursor: wait`, no scale |
| **Google sign-in** | White pill, `#3c4043` text, 1px `#dadce0` border (Google's brand rule, don't restyle) |

Only **one** primary button per view.

### Form fields (`.glass-field`)
Pill-shaped glass container with a 16px line icon at `left: 1.05rem` and input padding `0.85rem 1.3rem 0.85rem 2.8rem`. Icon sits in `--outline`, turns `--on-surface` and scales 1.1× on focus. Applies to `input`, `select`, `textarea` and `date`. Labels sit above in the uppercase label style. Required fields use the `required` attribute; errors go in the message box, not browser alerts.

### Icons
Thin **line icons** (24px viewBox, ~1.5px stroke, round caps, `currentColor`) inside fields; **Material Symbols Outlined** for UI arrows and toggles. No filled or multicolour icons.

### Message box (`.auth-msg`)
Rounded `14px` strip, `0.74rem` text. Neutral / `.ok` / `.error` variants (see status colours).

### Lite cards (`.card-lite`)
`18px` radius, `--glass-fill-strong`, inner 1px rim. Used for offers and bookings. Title `0.9rem` 600, body `0.72rem` in `--on-surface-variant`.

### Promo code chip (`.promo`)
Pill with 1px `--on-surface` outline, uppercase `0.66rem`, wide tracking.

### Booking status tracker (`.steps`)
Four equal pills: **Requested → Confirmed → Shoot done → Delivered**. Reached steps are filled `--on-surface` with `--surface` text; upcoming steps are `rgba(120,120,120,.14)` with muted text. "Cancelled" replaces the tracker with red text.

### Galleries
Masonry grid for photos (`#gallery-grid`), captions from alt text. Videos are YouTube embeds. Images are served from Cloudinary; always provide alt text.

### Footer
Three columns (brand and copyright / Directory links / Contact and newsletter), stacking to one column under `768px`. Dark theme uses `#0d0d0d`.

### Admin dashboard (`admin.html`)
Separate, utilitarian style: pill tabs (Images, Videos, Sections, Bookings, Offers), white cards with `12px` radius and 1px hairlines, simple tables, red text-only "Remove" buttons. Not customer-facing, so function over polish. **Always escape customer-entered text** before rendering.

---

## 7. Motion

| Pattern | Spec |
|---|---|
| **Scroll reveal** (`.reveal`) | Start `opacity: 0; translateY(24px)`; end visible. `0.7s cubic-bezier(.22,1,.36,1)`. Stagger with `.reveal-delay-1…4` (0.1s steps) |
| **Spring hover** | `cubic-bezier(.34, 1.56, .64, 1)` (`--spring`) on buttons and glass fields, `0.3–0.45s`, scale 1.02–1.05 |
| **Colour / shadow changes** | `0.2–0.3s` ease |
| **Image hover** | slow zoom `scale(1.04)` over `2s` |
| **Reduced motion** | `@media (prefers-reduced-motion: reduce)` disables glass transitions. Keep honouring this for anything new |

---

## 8. Voice and content

- Warm, confident, studio-professional. Short sentences. "Let's curate your *visual legacy*." "We'll confirm your request shortly."
- Use "we" for the studio and "you" for the customer.
- Calls to action are verbs: *Book a Session*, *Send request*, *Save details*, *Sign in*.
- Prices and dates use Indian formats (`₹`, `12 Nov 2026`, `en-IN`). Phone numbers assume India (+91).
- WhatsApp is the main follow-up channel, so always make the phone number tappable (`https://wa.me/91XXXXXXXXXX`).

---

## 9. Accessibility checklist

- Text contrast: `--on-surface` on `--surface` passes AA in both themes. Don't put `--outline` text on glass for anything essential.
- Every input has a `<label>`; icons are `aria-hidden`.
- Interactive elements are real `<button>` / `<a>`; tap targets at least ~38px (theme toggle is 38px).
- Provide `alt` text for every photo (it also drives captions).
- Don't convey status by colour alone (status steps also have text).
- Respect `prefers-reduced-motion`.

---

## 10. Do and don't

| Do | Don't |
|---|---|
| Use the CSS variables for every colour | Hard-code `#fff` / `#000` or new greys |
| Reuse `.glass-field`, `.btn-auth`, `.card-lite` | Create a second button or input style |
| Keep headlines Noto Serif with one italic word | Use bold sans-serif headlines |
| Let photos carry the colour | Add coloured buttons, gradients, or stock illustrations |
| Test light, dark, and a 380px phone | Ship a page that only works in one theme |
| Escape user-entered text in HTML | Insert customer text with `innerHTML` |
| One primary button per view | Several competing filled buttons |

---

## 11. File map

| File | Role |
|---|---|
| `styles.css` | All tokens, navbar, buttons, glass fields, footer, reveal animations |
| `main.js` | Navbar behaviour, theme toggle, reveal-on-scroll |
| `index.html`, `gallery.html`, `wedding-gallery.html`, `family-functions.html`, `haldi-mehndi.html`, `video-gallery.html`, `about.html`, `contact.html` | Public pages |
| `login.html` | Account: sign in, profile, offers, bookings |
| `admin.html` | Studio dashboard (images, videos, sections, bookings, offers) |
| `assets/site-content.js` | Loads admin-uploaded images/videos into pages |
| `promo-banner.js`, `diwali-hero.js` | Seasonal banner / hero |

---

---

## 12. App-style screens (account, invoice, saved dates, admin)

These pages share `assets/app.css` and `assets/app.js` and open in **dark mode by default** (a visitor's saved light/dark choice still wins).

- **Layout:** a single column, max `520px`, `1.25rem` side padding, sections stacked with `1.25rem` gaps. From `1024px` up, `.app.wide` opens to `1180px` and `.split` becomes two columns (7fr / 5fr); the right `.col.sticky-col` stays in view while scrolling.
- **Heading pattern:** small uppercase eyebrow (optionally with a pulsing dot) → serif headline with one italic word → one-line lead in `--on-surface-variant`.
- **Classes to reuse:** `.card` (`.lowest`, `.glass`, `.sheen`, `.lift`), `.pill` (`.ok`, `.warn`, `.bad`, `.solid`), `.chip`, `.btn` (`.soft`, `.ghost`, `.sm`), `.f-input` / `.f-select` / `.f-area`, `.chip-radios`, `.toggle`, `.check-row`, `.stepper`, `.ledger-item`, `.total-row`, `.drawer`, `.qr-frame`, `.toast`, `.skeleton`.
- **Money:** Noto Serif, Indian grouping (`₹1,00,000`), balances count up on load.
- **Animation:** `.rise` (staggered fade-up, `--i` sets the delay), `.pop` (spring scale-in), stepper bars fill left to right, drawers open with a grid-row transition, toggles and checkboxes use the spring curve, loading uses `.skeleton` shimmer. All of it stops under `prefers-reduced-motion`.
- **No sample data:** screens show real records or a short empty-state message. Placeholders are hints only, never pre-filled values.
- **Payments:** UPI only. A QR is generated from the studio UPI ID with the exact balance, or the studio's own QR image is shown instead. Payments are confirmed by hand in the admin (Invoices → Mark balance as paid).
- **Admin:** same dark tokens, pill buttons and uppercase labels. Tabs: Images, Videos, Sections, Bookings, Invoices, Reminders, Offers, Settings.
- **Printing:** the invoice page has a print stylesheet (white background, no navbar, buttons or animations) for "Download / Print PDF".

*Source of truth is `styles.css`. If a token changes there, update this file.*
