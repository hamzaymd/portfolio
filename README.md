# Yamid — Dot Matrix Portfolio

A production-ready portfolio for a **full stack engineer**, built around a refined
**dot matrix / LED display** aesthetic: a live 5×7 clock, dot-rendered headlines,
a scrolling ticker, registration-marked panels and a cursor glow. The interface
switches between **English and French**, and the demo previews stay in the page
inside a minimal browser frame.

Everything is custom-built. No component library, no icon package, no CSS framework
overrides to fight.

---

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript (the scaffold shipped React 19; the code uses only React 18-compatible APIs, so pinning 18 works) |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 with design tokens as CSS variables (`@theme inline`) |
| Motion | Framer Motion + CSS keyframes |
| Routing | TanStack Router (file-based) — a single page with smooth hash navigation |
| i18n | Small typed dictionary + context (`en` / `fr`), no i18n dependency |
| Fonts | Self-hosted via Fontsource: **DotGothic16** (display) and **JetBrains Mono** (body) |
| Graphics | Hand-written SVG glyph map + canvas clock, inline SVG icons and thumbnails |

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build to dist/
npm run preview    # serve the build locally
npm run lint       # eslint
```

## Project structure

```
yamid-portfolio/
├─ index.html                  # SEO/OG, theme + language bootstrap, JSON-LD
├─ vite.config.ts              # router, Tailwind, React Compiler, __BUILD_TIME__
├─ og-card.html                # source for the 1200×630 welcome card
├─ nginx.conf                  # production server config (SPA + caching)
├─ Dockerfile                  # multi-stage node build → nginx runtime
├─ docker-compose.yml
├─ public/
│  ├─ favicon.svg              # lime dot-matrix "Y"
│  ├─ og.png                   # Open Graph image (welcome, no name)
│  └─ thumbnails/              # SVG artwork for sample demos and sites
└─ src/
   ├─ main.tsx                 # router + theme + language providers
   ├─ index.css                # tokens, base styles, dot surfaces, keyframes
   ├─ i18n/
   │  ├─ dictionaries.ts       # every UI string in English and French
   │  ├─ types.ts              # Language, LocalizedText, LocalizedList
   │  └─ localized.ts          # pick() / pickList()
   ├─ data/
   │  ├─ site.ts               # profile, nav, stack groups, timeline, socials
   │  └─ projects.ts           # Demo + Website types and sample content
   ├─ lib/                     # language/theme contexts, contact, focus trap, …
   ├─ routes/
   │  ├─ __root.tsx            # background + navbar + footer layout
   │  └─ index.tsx             # home route
   └─ components/
      ├─ pages/HomePage.tsx     # section composition
      ├─ dots/                  # DotMatrixText, DotMatrixClock, DotLoader,
      │                         # DotProgress, LedBadge, DotGridBackground
      ├─ ui/                    # Button, Panel, SectionHeading, Logo, Reveal,
      │                         # LanguageToggle, ThemeToggle, …
      ├─ sections/              # Navbar, Hero, LiveDemos, Websites, Stack,
      │                         # About, Contact, Footer
      ├─ IframeStage.tsx        # loader + timeout + graceful fallback
      ├─ BrowserFrame.tsx       # website chrome, device widths, screenshots
      └─ DemoPreviewModal.tsx   # browser-framed, in-page demo iframe
```

---

## Bilingual content (EN / FR)

The site ships in English and French. The **EN / FR** control in the navbar and
mobile menu switches immediately; the choice is stored under
`portfolio-language`, and the first visit follows the browser language.

- **UI copy** lives in `src/i18n/dictionaries.ts`. `en` is the source of truth;
  `fr` is typed as `Dictionary`, so TypeScript fails the build if a key is
  missing.
- **Content** in `src/data/site.ts` and `src/data/projects.ts` uses
  `{ en, fr }` objects (`LocalizedText`, `LocalizedList`). Use `pick(value,
  language)` to read one.
- `LanguageProvider` updates `<html lang>`, the document title, the description,
  the OG/Twitter title and description, and `og:locale` whenever the language
  changes. The small inline script in `index.html` sets `lang` before first paint.
- Dates in the hero use French day/month abbreviations when the language is
  French.

To add a language: extend `Language` in `src/i18n/types.ts`, add the dictionary,
update `dictionaries`, and add the language to the `LanguageToggle` options.
French dot-matrix text strips accents automatically (`DÉMOS` → `DEMOS`), which is
standard for a 5×7 LED display.

### Design tokens

Tailwind v4 keeps configuration **in CSS**, so there is no `tailwind.config.js`.
The tokens live in `src/index.css`:

```css
:root {
  --bg: #0b0c0d;
  --surface-1: #121315;
  --surface-2: #1a1c1e;
  --surface-3: #24272a;
  --line: #2e3235;
  --fg: #e6e8ea;
  --fg-2: #9aa0a6;
  --fg-3: #5f6368;
  --accent: #b6ff3b;
  --accent-glow: rgba(182, 255, 59, 0.35);
  --amber: #ffb020;
}

@theme inline {
  --color-bg: var(--bg);
  --color-accent: var(--accent);
  /* …mapped to Tailwind utilities: bg-bg, border-line, text-fg-2, bg-accent */
}
```

Change `--accent` (and `--accent-soft` / `--accent-glow`) in both themes to
re-skin the site. The light theme is an opt-in override on `[data-theme='light']`;
the toggle writes the choice to `localStorage` under `portfolio-theme`, and a tiny
inline script applies it before first paint.

**Contrast:** dark-theme text uses `--fg` and `--fg-2` for anything meaningful;
`--fg-3` is reserved for decorative metadata. The light theme uses a darkened
lime (`#4e7900`) and white button text so accent text and buttons keep AA
contrast on the off-white background.

### Typography

- **DotGothic16** — headings, labels, numbers only (never paragraphs).
- **JetBrains Mono Variable** — body copy and UI.

Both are bundled by Fontsource and emitted into `dist/assets`; the browser only
downloads the Latin subsets it needs. To switch fonts, change the two `@import`
lines at the top of `src/index.css` and the `--font-display` / `--font-mono`
stacks in the `@theme inline` block.

---

## Customising content

| What | Where |
| --- | --- |
| Name, role, tagline, bio, email, socials, location | `src/data/site.ts` |
| Nav links and section ids | `navItems` / `sectionIds` in `src/data/site.ts` |
| Stats under the hero (sample metrics — replace with yours) | `stats` in `src/data/site.ts` |
| Technology groups (names only, no ratings) | `stackGroups` in `src/data/site.ts` |
| Timeline | `timeline` in `src/data/site.ts` |
| Demos and websites | `src/data/projects.ts` |
| Card artwork / screenshots | `public/thumbnails/*` (SVG placeholders; replace with PNG/JPG) |
| UI labels, errors, aria strings | `src/i18n/dictionaries.ts` |
| Profile/OG URLs, title, description | `index.html` (search for `yamid.dev`) |
| Open Graph image | `public/og.png` (source: `og-card.html`) |

The project arrays are typed:

```ts
type ProjectStatus = 'production' | 'development' | 'offline'

type Demo = {
  id: string
  title: string
  description: { en: string; fr: string }
  url: string
  repoUrl?: string
  tags: string[]
  status: ProjectStatus
  embeddable: boolean
  thumbnail?: string
}

type Website = {
  id: string
  title: string
  /** Live domain; omit for a screenshot-only project. */
  url?: string
  description: { en: string; fr: string }
  tags: string[]
  status: ProjectStatus
  preview: 'embed' | 'screenshot'
  embeddable: boolean
  thumbnail?: string
}
```

The three demos and three websites are placeholders on `*.example.com` /
`*.yamid.dev`; replace them with your real URLs.

### Project status tags

Every card in **Live Demos** and **Websites** shows a tag driven by its `status`
field:

| Value | Tag (EN / FR) | Colour |
| --- | --- | --- |
| `production` | In production / En production | Lime |
| `development` | In development / En développement | Amber |
| `offline` | Offline / Hors ligne | Grey |

The label comes from `src/i18n/dictionaries.ts`, so it switches with the language.
Change the field per project in `src/data/projects.ts`; no component edits are
needed. The screenshot-only website also has a separate **Screenshot** badge in
its browser frame — that describes the preview style, not the project status.

### Demos are preview-only

There is deliberately **no “Open demo” link**. Each card has one **Preview**
action that opens a sandboxed iframe inside a minimal browser frame (dots, title,
address). The dialog has no fullscreen and no open-in-new-tab action; Escape,
backdrop click or the close button returns focus to the Preview button. The only
external link on a demo card is the optional GitHub source icon, which points at
the repository rather than the demo. Every demo card also carries its
**In production / In development / Offline** tag from the `status` field.

### Linking a demo — step by step

A demo is “linked” by putting its HTTPS URL in `demos`; there is no separate
link field, and the Preview modal is the only way visitors open it.

1. **Deploy the app behind HTTPS.** Run the container on the VPS (for example on
   `127.0.0.1:3001`) and keep it alive with Docker Compose or a systemd unit.
2. **Give it a domain.** Create an `A`/`AAAA` DNS record such as
   `ledger.demo.your-domain.com` pointing at the VPS, then issue a TLS
   certificate (Certbot, Caddy or your existing reverse proxy). A subdomain is
   simpler than a path prefix: asset URLs and client-side routing keep working
   unchanged.
3. **Reverse-proxy it and allow framing.** Remove any upstream
   `X-Frame-Options` and set a CSP that names the portfolio origin (see the
   Nginx example below). Both the portfolio and the demo must be HTTPS; an HTTPS
   portfolio cannot embed an HTTP demo.
4. **Add the data entry** in `src/data/projects.ts`:

   ```ts
   {
     id: 'ledger',
     title: 'Ledger',
     description: { en: '…', fr: '…' },
     url: 'https://ledger.demo.your-domain.com',
     repoUrl: 'https://github.com/you/ledger',
     tags: ['React', 'TypeScript', 'Docker'],
     status: 'production', // or 'development' / 'offline'
     embeddable: true,
     thumbnail: '/thumbnails/ledger.png',
   }
   ```

5. **Test it in the portfolio.** Reload the dev server, open the card’s
   Preview, and confirm the iframe loads. If it shows the fallback, check the
   browser console/network panel, DNS, TLS and the framing headers. The probe is
   a no-CORS `HEAD`; the iframe has an 8-second load timeout.

Because demo cards no longer offer an “Open demo” button, a host that refuses
framing is only visible as the fallback. Set `embeddable: true` only after the
frame actually works; if the host cannot be changed, use a screenshot-style
website entry or keep the demo in development.

**Nginx for a demo subdomain:**

```nginx
server {
    listen 443 ssl http2;
    server_name ledger.demo.your-domain.com;

    ssl_certificate     /etc/letsencrypt/live/ledger.demo.your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ledger.demo.your-domain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Requires ngx_http_headers_more_filter_module (nginx-extras).
        more_clear_headers X-Frame-Options;
        add_header Content-Security-Policy "frame-ancestors https://portfolio.your-domain.com" always;
    }
}
```

If you cannot use `headers-more`, remove `X-Frame-Options` inside the demo app
and let the app or an outer proxy emit the CSP. The portfolio’s own
`X-Frame-Options` does not affect iframes it contains.

### Websites: live domains and screenshots

- `preview: 'embed'` mounts the live site in `BrowserFrame` with Desktop /
  Tablet / Mobile widths and a fullscreen action. The address bar shows the
  domain and the frame offers a “Visit site” link.
- `preview: 'screenshot'` (or a missing `url`) renders the thumbnail with no
  network request, no device switch and no fullscreen. It is the right choice for
  a project you only have screenshots of. Add a real screenshot to
  `public/thumbnails/` and point `thumbnail` at it.

The first two sample websites use `https://*.example.com` domains; the third,
**Field Notes**, is the screenshot-only example.

### Welcome OG card

`public/og.png` is a 1200×630 welcome card. It intentionally contains **no
personal name**: a dot-matrix **WELCOME**, the role **FULL STACK ENGINEER**, a
short message and an `EN · FR` marker. The link preview also uses
“Welcome — Full Stack Engineer” rather than the site owner’s name.

Edit `og-card.html`, then re-render (headless Chrome or Edge):

```bash
chrome --headless=new --disable-gpu --hide-scrollbars \
  --run-all-compositor-stages-before-draw --virtual-time-budget=5000 \
  --force-device-scale-factor=1 --window-size=1200,630 \
  --screenshot="C:/absolute/path/to/yamid-portfolio/public/og.png" \
  "file:///C:/absolute/path/to/yamid-portfolio/og-card.html"
```

Use an absolute `--screenshot` path on Windows; a relative one is resolved
against Chrome’s own directory.

---

## Contact form

The form validates name (2+ chars), email and message (10+ chars) inline and on
submit, with `aria-invalid` / `aria-describedby` wiring, a spam honeypot and a
receipt-style success state. Validation messages are stored as field flags, so
they re-render in the active language.

Set an endpoint in `.env.local`:

```bash
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

The endpoint must accept a JSON `POST` of `{ name, email, message }`
(Formspree does). **Without an endpoint, submitting opens a prefilled mail draft
to `profile.email`** — so a fresh clone still works.

For Docker builds pass the same value as a build arg:

```bash
VITE_CONTACT_ENDPOINT=https://formspree.io/f/xxx docker compose up -d --build
```

---

## Iframe previews — and making your own apps embeddable

Every live preview uses `IframeStage`:

- `loading="lazy"`, a descriptive `title`, and sandbox
  `allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-presentation`.
- A no-CORS `HEAD` reachability probe before the frame mounts, so a dead
  domain or an offline demo shows the fallback instead of an empty browser
  error page.
- A dot loader while the probe runs and until the iframe reports `onLoad`.
- An **8 second timeout** → fallback (thumbnail, explanation, Retry).
- `embeddable: false` in `projects.ts` skips straight to the fallback.
- HTTP demos are blocked on an HTTPS portfolio (mixed content) and produce a
  dedicated message.
- Websites only mount their iframe when they scroll near the viewport.
- Demo fallbacks never link away from the page. Website frames keep their domain
  link and fullscreen action in the browser chrome.

### Why previews fail

Browsers refuse to frame a page when the host sends any of:

```
X-Frame-Options: DENY
X-Frame-Options: SAMEORIGIN
Content-Security-Policy: frame-ancestors 'self'
```

`onLoad` can fire for a blocked frame, so the timeout + `embeddable` flag are the
practical detection. The fallback is designed to look intentional, not broken.

### Allow framing from your portfolio domain

Serve **every demo over HTTPS** first (an HTTPS portfolio cannot embed HTTP).

**Nginx** — for a demo container reverse-proxied under `/demos/ledger/`:

```nginx
location /demos/ledger/ {
    proxy_pass http://127.0.0.1:3001/;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;

    # Remove any upstream X-Frame-Options. Requires
    # ngx_http_headers_more_filter_module (nginx-extras / headers-more module).
    more_clear_headers X-Frame-Options;

    add_header Content-Security-Policy "frame-ancestors 'self' https://portfolio.your-domain.com" always;
}
```

If you cannot use `headers-more`, make sure the **application itself** does not
set `X-Frame-Options` (e.g. Express `helmet()`: `frameguard: false`; Next.js:
`async headers()` returning only the CSP you want). A `frame-ancestors` policy
takes precedence over `X-Frame-Options` in modern browsers, so setting the CSP is
the cleanest path.

**Docker Compose** for the demo app:

```yaml
services:
  ledger:
    image: your-registry/ledger:latest
    restart: unless-stopped
    expose: ["3001"]
    environment:
      - PUBLIC_ORIGIN=https://portfolio.your-domain.com
```

Put one TLS reverse proxy (Nginx, Caddy, Traefik) in front of both the portfolio
container and the demos. With Caddy the header is:

```
header Content-Security-Policy "frame-ancestors 'self' https://portfolio.your-domain.com"
```

**Can't change the headers?** Set `embeddable: false` and supply a real
screenshot as `thumbnail`. Demo cards will show the framed fallback; website
cards can use `preview: 'screenshot'` for a clean static image with no iframe.

> The portfolio's own `nginx.conf` sets `X-Frame-Options: SAMEORIGIN` — that is
> correct, since the portfolio itself is not meant to be embedded. It does not
> stop the page from *containing* iframes.

---

## Deploying

### Static

```bash
npm run build
# upload dist/ to any static host; add an SPA rewrite to index.html
```

`vite.config.ts` injects `__BUILD_TIME__`; the footer shows it as
**LAST DEPLOYED**. It is the build timestamp, not a runtime heartbeat.

### Docker on a VPS

```bash
git clone <your-repo> && cd yamid-portfolio
cp .env.example .env        # optional contact endpoint
docker compose up -d --build
```

The app listens on `http://127.0.0.1:8080` (host port `8080`). Put your existing
TLS reverse proxy in front of it:

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate     /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

The image is multi-stage (`node:22-alpine` build → `nginx:1.27-alpine` runtime),
includes a healthcheck, gzip, immutable caching for `/assets/`, a one-month cache
for images and a no-cache rule for `index.html`.

---

## Accessibility, motion and performance notes

- Semantic landmarks (`header`, `main`, `footer`, `nav`), skip link, visible lime
  focus rings, labelled icon buttons, `aria-current` on the active nav link.
- The language control is a labelled group with `aria-pressed` buttons; changing
  it updates `<html lang>` and the document metadata immediately.
- The demo modal is a focus-trapped dialog (`role="dialog"`, `aria-modal`), focuses
  the close button on open, closes on Escape/backdrop, and restores focus to the
  trigger. The mobile menu uses the same trap.
- `prefers-reduced-motion` disables the cursor glow, tickers, boot dots, LED
  pulses, scroll reveals and smooth scrolling.
- The clock pauses when off-screen or when the tab is hidden; it draws one path
  for the unlit grid and one for lit dots per frame.
- Dot density and scanlines are reduced below 768px; iframes, images and the
  preview artwork are lazy.
- Icons are inline SVG; there is no icon library or runtime font request.
- The technology section deliberately shows **no levels or percentages**:
  `stackGroups` is a list of names grouped by area. `DotProgress` still exists as
  a component if you want meters elsewhere, but the stack does not use it.

Lighthouse has **not** been measured in this environment — run it against the
built Docker image or `npm run preview` before quoting a score.

## Credits

Design and implementation are original. Dot-matrix glyphs are hand-authored.
Fonts: [DotGothic16](https://fonts.google.com/specimen/DotGothic16) and
[JetBrains Mono](https://www.jetbrains.com/lp/mono/), both SIL Open Font License,
served locally through Fontsource.
