# Efendi Turkish Cafe — Landing Page

One-page landing for **Efendi**, a Turkish restaurant in Bishkek (Dordoi Plaza, 4th floor).
The link replaces the current `wa.me` link in the Instagram bio (@efendi_kg). The single
goal is to convert a profile visitor into a **booking / call / visit**.

> Original client brief is preserved at `info/brief-original.txt`. This file is the
> living project spec — keep it in sync when things change.

## Stack
- Plain **HTML + CSS + vanilla JS**. No frameworks, no jQuery/Bootstrap, no build step.
- Files: `index.html` (landing), `menu.html` (full menu), `styles.css`, `script.js`,
  `config.js` (Supabase keys, gitignored) + `config.example.js` (template) (+ `images/`).
- One external runtime dependency beyond Google Fonts: **supabase-js v2** via CDN.
- Deploy: Netlify drag-and-drop of the project folder.
- **Mobile-first** — ~90% of traffic comes from Instagram on phones.

## Data source (Supabase — read-only) + config
The menu and venue info are read **live from the Venue Admin Supabase DB** on each page
load; owners edit content in the admin panel and this site just displays it. **This site
never writes** (anon key + RLS, read-only).
- Project: `https://zvsxrfhmfjkbkwcgtbrk.supabase.co` · venue slug `efendi`
  (venue_id `982eebde-a430-4464-9eda-93a5a7d81107`).
- **Config:** `config.js` is **committed and deployed** (Netlify builds from Git with no
  build step, so a gitignored config would leave production stuck on fallback). It holds the
  **anon/publishable** key, which is public by design — supabase-js ships it to every
  browser anyway, and RLS (read-only) is the real boundary, so committing it is safe.
  `config.example.js` keeps the `PASTE_ANON_KEY_HERE` placeholder as documentation.
  **NEVER commit a service-role key or any private secret** — only the public anon key.
- **Fallback:** if `config.js` is missing/placeholder, supabase-js fails to load, or the
  fetch errors, the site renders from the built-in `MENU` object and logs a `console.warn`
  — it never shows an empty menu. Data flows through one normalized shape
  (`state.cats`) so DB and fallback render identically.
- **Venue fields** (`[data-venue=...]` in `index.html`): address, phone, instagram are
  filled from the `venues` row when present, else the HTML stays as fallback. WhatsApp /
  booking links always use the `WA_NUMBER` constant (never the DB) so they can't break.
- **working_hours** (jsonb): NOT parsed in v1 — static "10:00 — 22:00" text. Hook marked in
  `applyVenueInfo()` / `[data-venue="hours"]` for later once the JSON shape is confirmed.
- **Brand colors from DB**: `applyVenueTheme()` exists but is **OFF** (not called). Current
  CSS palette is intentional; only enable after confirming DB colors match `#6B1F2A`/`#C9962E`.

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
6. **Menu teaser** — 4 dish cards (one each from Завтраки/Кебабы/Стейки/Десерты, photo-first)
   pulled from the **same Supabase data** + prominent "Смотреть всё меню" button → `menu.html`.
   The full 108-item menu lives on its **own page** (`menu.html`, card grid) so it doesn't
   bury the booking form / contacts.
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
Primary source is **Supabase** (see "Data source" above). The hardcoded `MENU` array in
`script.js` (~108 dishes / 15 categories from the `15 апреля` story menu) is kept **only as
the offline fallback** — do not treat it as the source of truth anymore; edits happen in
the admin panel. Both paths normalize to `state.cats`.
- **`menu.html`** — `renderMenu()` builds sticky category chips + a responsive **card grid**
  per category (1-up phone / 2-up tablet / 3-up desktop / 4-up ≥1600). Each `.mcard` =
  fixed 4:3 media area (real `photo_url` or a muted gold çay-glass placeholder) + name +
  weight + price. Card photos open in the lightbox.
- **Landing teaser** — `renderTeaser()` shows 4 dish cards, one per `TEASER_CATEGORIES`
  (Завтраки/Кебабы/Стейки/Десерты), each preferring that category's **first item with a
  photo** so admin photo uploads flow through automatically; links to the category on
  `menu.html`. No separate hardcoded teaser images.
- **Price** is number | range-string (`"340 / 440"`) | **null**. Null renders
  **"Цена по запросу" / "Баасы суроо боюнча"** (never "0 сом"). The 10 drinks are null.
- **RU/KG**: cards read `name`/`description` vs `name_ky`/`description_ky`; a missing KG
  value falls back to the RU value.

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
