# Efendi Turkish Cafe — Landing Page

One-page landing for **Efendi**, a Turkish restaurant in Bishkek (Dordoi Plaza, 4th floor).
The link replaces the current `wa.me` link in the Instagram bio (@efendi_kg). The single
goal is to convert a profile visitor into a **booking / call / visit**.

> Original client brief is preserved at `info/brief-original.txt`. This file is the
> living project spec — keep it in sync when things change.

## Stack
- Plain **HTML + CSS + vanilla JS**. No frameworks, no jQuery/Bootstrap, no build step.
- Files: `index.html` (landing), `menu.html` (full menu), `styles.css`, `script.js` (+ `images/`).
- Deploy: Netlify drag-and-drop of the project folder.
- **Mobile-first** — ~90% of traffic comes from Instagram on phones.

## Brand

### Palette (from the logo)
| Token | Hex | Use |
|---|---|---|
| `--maroon` | `#6B1F2A` | primary background |
| `--maroon-deep` | `#561622` | deeper sections |
| `--gold` | `#C9962E` | warm metallic/antique gold accent (default Option A) |
| `--gold-soft` | `#E8C45C` | lighter gold (hover, captions) |
| `--gold-grad` | amber gradient | gilded sheen on primary buttons |
| `--cream` | `#F5EBE0` | primary text — **never pure #FFFFFF** |
| `--ink` | `#1A0F10` | near-black dark sections |

The accent was deepened from the original washed-out beige `#D4B27A` to a richer
amber/antique gold so it pops against the burgundy. A second variant
(**Option B**, bronze-antique `#B8860B`) is kept commented in `:root` for easy swap.

### Typography (Google Fonts, Cyrillic subset — RU + KG both Cyrillic)
- Headings: **Playfair Display** (serif, Ottoman/Turkish mood).
- Body: **Inter** (clean sans).

### Logo
**Text-based inline SVG** built in `script.js` (`logoMarkup()` / `GLASS`): the word
"Efendi" in Playfair Display (cream) with a minimalist Turkish çay-glass line-art accent
(gold). Three variants via `data-logo`: `lockup` (nav/footer), `hero` (big, with
"TURKISH CAFE" subtitle), `mark` (glass only — used as the placeholder watermark).
Crisp at any size, recolors via CSS variables. The old cropped IG avatar
(`images/logo.png`) is kept only for favicon / og:image.
**The client can later supply an official hi-res logo to swap in.**

### Tone
"Турция ближе, чем ты думаешь." Warm, hospitable, premium-casual. Charcoal grill,
open kitchen, family feel. Not corporate, not pompous. No emoji in final copy
(the one 🇹🇷 next to the slogan is the only allowed exception).

## Facts (do NOT invent)
- Name: **Efendi | Turkish Cafe**
- Address: ТРЦ Дордой Плаза, 4 этаж, ул. Ибраимова 115, Бишкек
- Hours: **10:00 — 22:00** daily
- WhatsApp / phone: **+996 503 53 12 12** → `wa.me/996503531212`
- Instagram: **@efendi_kg**
- Strong offers to surface: **Turkish breakfasts until 14:00**, **open kitchen**, **VIP room**.

## Languages
Russian (default) + Kyrgyz. Toggle in the header (RU / KG). Kyrgyz is delivered via a
**JS dictionary** (`I18N` in `script.js`), not duplicated HTML. Static copy uses
`[data-i18n]` / `[data-i18n-ph]` attributes; the menu renders from the `MENU` array
(each item carries both `r` (RU) and `k` (KG) strings). Choice persists in `localStorage`.

## Section order (top → bottom)
1. **Header** — logo, nav, RU/KG toggle, mobile burger.
2. **Hero** — full-screen, dark gradient (placeholder bg), big SVG logo, slogan
   "Турция ближе, чем ты думаешь" (no emoji), subline, 3 buttons:
   *Забронировать стол* (scroll to form) · *WhatsApp* · *Маршрут / 2GIS*.
   (QR idea dropped — visitor is already on their phone.)
3. **Trust strip** — "Готовим при вас", "Всё свежее", "Завтраки до 14:00".
4. **About** — short, open kitchen + Turkish traditions (+ interior placeholder).
5. **Turkish breakfast до 14:00** — highlighted offer block (+ breakfast placeholder).
6. **Menu teaser** — 4 photo highlight cards (Завтраки/Кебабы/Стейки/Десерты) +
   prominent "Смотреть всё меню" button → `menu.html`. The full 108-item menu lives
   on its **own page** (`menu.html`) so it doesn't bury the booking form / contacts.
7. **Gallery / Atmosphere** — 6 placeholder tiles, lightbox-ready.
8. **VIP-кабинка** — short block (+ VIP placeholder).
9. **Booking** — form (Имя, Телефон, Дата, Время, Кол-во гостей, Комментарий) →
   builds a prefilled message and opens `wa.me/996503531212?text=…`. **No backend.**
10. **Contacts / Location** — address, hours, phone, Instagram; buttons
    *2GIS / Google Maps / WhatsApp*; embedded keyless Google Maps iframe.
11. **Footer** — logo, tagline, Instagram/WhatsApp/phone, copyright.

## Images
- **Real assets:** `images/logo.png`; menu hero thumbnails `images/menu-*.jpg`
  (cropped from the IG story menu, price badges removed). Source screenshots live in `info/`.
- **Placeholders (no real photo yet):** hero bg, interior, breakfast, 6 gallery tiles, VIP.
  Implemented as **brand-gradient blocks with the logo watermark** + caption
  "Фото скоро / Сүрөт жакында". Intended swap filenames are in `data-fill` /
  CSS comments: `placeholder-hero.jpg`, `placeholder-interior.jpg`,
  `placeholder-breakfast.jpg`, `placeholder-vip.jpg`, `placeholder-gallery-1..6.jpg`.
- **Do not use stock photos.** Only assets in `info/`. Ask the client for clean
  hi-res dish/interior/VIP photos to upgrade.

## Menu data
`MENU` array in `script.js` — ~95 dishes across 15 categories, read verbatim from the
`15 апреля` story menu. Prices in сом. Rendered on **`menu.html`** by `renderMenu()`
(sticky category chips + text list per category, one cropped hero photo per major
section). The landing teaser is rendered by `renderTeaser()` from the `HIGHLIGHTS` list.
**Drinks** are not on the screenshots: Turkish standards added with price `—` (do not
invent). Verify prices/composition with the client before publishing.

## Booking form
Fields: Имя, Телефон, Дата, Время, Кол-во гостей, Комментарий. Neutral gray placeholders
("Ваше имя", "Номер телефона", … / KG equivalents) — **no sample names**. Submit builds a
prefilled message and opens `wa.me/996503531212?text=…`. No backend.

## ⚠️ Open items to confirm with client before publishing
- **Drink prices** — currently `—`.
- **2GIS / Google Maps pin** — using a "Дордой Плаза" search query; replace with the
  exact firm link/pin.
- Replace placeholder images with real photos.
- (Halal badge was removed for now — re-add only if the client confirms halal status.)

## Technical rules
- `loading="lazy"` on images; flag heavy images for optimization.
- Smooth anchor scroll; soft fade-in on scroll only (no parallax, no heavy animation).
- No hero carousel/slider (kills conversion).
- Semantic HTML (header/main/section/footer); meta title+description (per-language),
  og:image (logo), favicon (logo).
- Breakpoints: **768px** and **1024px**.
- Only external dependency: Google Fonts.

## Local preview
Static site — open `index.html`, or `python -m http.server` / `npx serve` from the root.
