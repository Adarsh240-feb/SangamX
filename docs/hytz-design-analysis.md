# Hytz (`https://www.hytz.co.in`) — Visual, Layout, Typography & Motion Analysis

> **Audit Date:** 2026-11-28  
> **Method:** Headless Chromium (Microsoft Edge) via Playwright at desktop (`1440×900`) and mobile (`390×844`), full-page scroll capture, DOM & computed-style extraction, network font/script inspection, and stylesheet analysis.  
> **Purpose:** Design specification for revamping **SangamX** (`https://sangam-x.vercel.app/`) to match Hytz's craft, spacing rhythm, typography hierarchy, and tactile motion feel—while keeping SangamX's own developer-collective identity and shifting to a **dark warm color theme**.

---

## 1. Layout & Spatial Rhythm

* **Viewport & Document Dimensions:**
  * Desktop (`1440×900`): `scrollWidth: 1440px` (zero horizontal overflow), `scrollHeight: 18585px` (driven by scroll-scrubbed pinned/tall stages).
  * Mobile (`390×844`): `scrollWidth: 390px` (zero horizontal overflow), `scrollHeight: 15841px`.
* **Container System:**
  * Max container width: `--max: 1280px` (`max-w-[1280px]`).
  * Responsive horizontal gutter: `--gutter: clamp(20px, 5vw, 80px)` — resolves to `72px` left/right padding on 1440px desktop (`23.04px` on the header's full-bleed bar) and `20px` on 390px mobile.
  * Corner radius system: `--radius: 20px` on cards/media frames, `--pill: 999px` on nav links, tags, and buttons.
* **Section Order & Measured Heights (Desktop 1440px):**
  1. **Sticky Header (`<header class="nav">`)**: `80px` height (`68px` on mobile), full-bleed (`1440px` wide), `23.04px` horizontal padding.
  2. **Hero Stage (`section.signal`)**: `4500px` scroll runway (`100vh` sticky stage inside), warm cream `#fdf6dc` canvas with animated constellation nodes + centered headline (`"From out of sight to top of mind."`) + bottom `SCROLL` indicator.
  3. **Editorial Intro + Stacked Card Deck (`section.sstack`)**: `966px` height, `padding: 172.8px 0`, `max-width: 1280px` (`72px` side padding). Asymmetric 2-column split: left editorial copy + 3 pill tags (`Think Beyond`, `Creative Excellence`, `Measurable Impact`), right interactive fanned/draggable card stack with `01 / 08` counter and prev/next buttons.
  4. **Scroll-Drawn Services Path (`section.spath`)**: `1443px` height, `padding: 115.2px 0 28.8px`. Section eyebrow + heading (`"Work that leaves a mark."`), followed by a serpentine SVG path connecting 6 staggered service items with inline hand-drawn/illustrated badges and floating pill subtitles.
  5. **3D Cylindrical Client Ring (`section.client-wall.client-ring`)**: `3060px` tall dark interruption (`#000000` background, `#ffffff` text), interactive draggable 3D perspective ring of client logo tiles (`"Our clients"`, `"Drag to turn it, hover a logo to see who it is"`).
  6. **Work / Studio Reel Showcase (`section.reel.reel--grow`)**: `2340px` scroll-driven expand stage, `padding: 0`, centered heading (`"Six services, one studio."`) above a `20px`-rounded media frame that expands on scroll with a pill category tag bottom-left and circular terracotta pause/play control (`#b15822`) bottom-right.
  7. **Impact & Case Metrics (`section.effect2`)**: `1029px` height, `padding: 115.2px 0`, dark warm espresso `#1f150b` canvas, `1280px` inner container. Top header splits bold condensed `Anton` uppercase title (`"OTT RELEASES"`) left and summary paragraph right; below sit 3 tilted/alternating feature cards (two `#b15822` rust, one `#fdf6dc` cream center card) with bold metric callouts, followed by a hairline divider and a 4-column summary stat strip.
  8. **Methodology / Stepped Process (`section.process-section`)**: `2815px` scroll stage, `padding-top: 115.2px`. Heading (`"How we work"`) above 4 rising/staggered terracotta cards (`01 Understand` → `04 Execute`) arranged in an ascending staircase with dashed rule + scalloped wave SVG dividers.
  9. **About / Studio Culture (`section.section-xl.section--sand`)**: `880px` height, `padding: 115.2px 0`, `#f3e9c6` warm sand background. 2-column split: left studio narrative + inline arrow text links (`Read our story →`, `Meet the team →`), right large `20px`-rounded editorial team photograph.
  10. **Pre-Footer Signoff (`section.signoff`)**: `728px` height, `padding-top: 115.2px`, `#fdf6dc` cream. Split CTA header (`"Ready to create something unforgettable?"` left; pill CTA `"Start a conversation →"` + email pill right) above an oversized rising/animated brand monogram (`h`).
  11. **Footer (`footer.footer`)**: `824px` height, `padding: 120.96px 0 32px`, `#1f150b` espresso background, `#b9ad95` muted sand text. Centered large invitation heading (`"Have a brand that deserves to be seen?"`) with rotating circular `"LET'S TALK •"` ring + center send button, email link, social icon circle row, and bottom copyright/legal bar.

* **Sub-route Highlights Observed:**
  * `/work`: Dark `#1f150b` canvas, centered `"Works"` headline, curved horizontal fanned deck of `20px`-rounded project cards.
  * `/services`: Cream `#fdf6dc` header transitioning into full-width tilted/stacked `#b15822` rust capability cards (`01`, `02`, ...) with `WHAT WE DO` and `RECENT WORK` two-column lists + preview media.
  * `/contact`: Full `#b15822` terracotta-rust background; left column pairs massive `Anton` uppercase headline (`"LET'S MAKE IT HAPPEN."`) in cream + black, concise copy, email/booking pills, and studio address; right column holds a slightly tilted `#fdf6dc` cream `20px`-rounded form card with `#f3e9c6` soft-filled inputs, `optional` micro-pills, and outlined pill selectors for services.

---

## 2. Color Palette (Extracted Hex Tokens)

Hytz relies on an earthy, tactile contrast between warm cream/sand surfaces, deep espresso/pitch darks, and burnt terracotta-rust accents:

| Role | Extracted Value | Usage in Hytz |
| :--- | :--- | :--- |
| **Warm Espresso (Theme Color)** | `#1f150b` | `meta[name="theme-color"]`, primary text on cream, dark sections (`effect2`, `footer`, `/work`) |
| **Warm Cream (Light Canvas)** | `#fdf6dc` | Primary light background, text on dark/rust surfaces, form card |
| **Deep Sand (Surface / Pill)** | `#f3e9c6` | Header nav pills, secondary section (`about`), input fills inside form cards |
| **Burnt Terracotta / Rust (Accent)** | `#b15822` | Highlight headline phrases, brand mark, process/metric cards, primary CTA pill, `/contact` canvas |
| **Bright Terracotta Hover** | `#d9783a` | Warm accent highlight on dark backgrounds |
| **Muted Warm Taupe (On Light)** | `#6e6052` | Secondary copy and captions on cream/sand |
| **Muted Warm Sand (On Dark)** | `#b9ad95` | Body/meta copy in dark footer and espresso bands |
| **Pitch / Charcoal Black** | `#000000` / `#0b0907` | Header `"Let's talk"` pill, 3D client ring canvas, active nav pill, dark contrast word |
| **Pure White** | `#ffffff` | High-contrast labels on `#b15822` and `#000000` |
| **Error Red** | `#b42318` | Form validation state |
| **Subtle Borders** | `rgba(253, 246, 220, 0.12–0.28)` / `rgba(255, 255, 255, 0.28)` | Hairline dividers on dark backgrounds, 3D ring card outlines |

### SangamX Dark Warm Adaptation Tokens (Distinct Identity)
Per Step 3, SangamX will use a **dark warm color theme** inspired by Hytz's `#1f150b` / `#fdf6dc` / `#b9ad95` palette while remaining distinctly SangamX, paired with **one signature accent color**:
* `--bg-base`: `#120c07` (deep roasted obsidian-espresso canvas)
* `--bg-elevated`: `#1f150b` (Hytz theme-color espresso surface for alternating bands & cards)
* `--bg-card`: `#261a0f` (elevated interactive surface)
* `--bg-pill`: `#2e2014` (header nav pills & subtle chips)
* `--text-primary`: `#fdf6dc` (warm bone cream)
* `--text-secondary`: `#b9ad95` (warm sand/taupe — passes WCAG AA on `#120c07` and `#1f150b`)
* `--text-muted`: `#8f826d` (eyebrows/metadata for large/bold labels or `#b9ad95` at higher opacity for small text)
* **Signature Accent Color (`--accent`)**: **`#e07a2f`** (Molten Amber-Copper — warmer, brighter, and higher-luminance than Hytz's `#b15822` so it passes WCAG AA against `#120c07` and `#1f150b` as text, while `#120c07` text on `#e07a2f` buttons also achieves >6:1 contrast). Hover/glow variants: `--accent-hover: #ee8c44`, `--accent-soft: rgba(224, 122, 47, 0.14)`.
* `--border-subtle`: `rgba(253, 246, 220, 0.12)`
* `--border-strong`: `rgba(253, 246, 220, 0.24)`

---

## 3. Typography Hierarchy

### Network Font Requests & `document.fonts`
Hytz self-hosts **two open-source Google Fonts** as `.woff2`:
1. **`Plus Jakarta Sans`** (`/fonts/plus-jakarta-sans-latin-wght-normal.woff2`, variable weight `200 800`) — primary UI, body, nav, and editorial headings.
2. **`Anton`** (`/fonts/anton-latin-400-normal.woff2`, weight `400`, uppercase condensed) — high-impact display callouts, large metric numbers (`70M+`, `150M+`), and `/contact` hero display (`LET'S MAKE IT HAPPEN.`).

### Computed Type Scale (1440px Desktop / 390px Mobile)
| Role | Family | Size | Weight | Line-Height | Letter-Spacing | Casing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero / Editorial H2** | `Plus Jakarta Sans` | `clamp(32px, 3.8vw, 58px)` (`48.96px`–`57.6px`) | `800` (ExtraBold) | `1.06` (`51.9px`–`61.05px`) | `-0.035em` (`-1.7px` to `-2.0px`) | Sentence case |
| **Large Showcase Heading** | `Plus Jakarta Sans` | `72px` (desktop) | `800` | `1.06` (`76.32px`) | `-0.035em` (`-2.52px`) | Sentence case |
| **Impact / Condensed Display** | `Anton` | `34.56px`–`63.36px` | `400` | `0.92`–`1.0` | `normal` | `UPPERCASE` |
| **Section Title (`H2`)** | `Plus Jakarta Sans` | `40.32px`–`43.2px` | `800` | `1.06` | `-0.035em` (`-1.4px` to `-1.5px`) | Sentence case |
| **Service / Process Title (`H3`)** | `Plus Jakarta Sans` | `33.12px`–`37.44px` | `300` (Light) | `1.06` | `-0.03em` (`-0.99px` to `-1.12px`) | Sentence case |
| **Editorial Lead (`p`)** | `Plus Jakarta Sans` | `23.04px` | `400` | `1.6` (`36.86px`) | `normal` | Sentence case |
| **Body Copy** | `Plus Jakarta Sans` | `16px` (`15px` compact) | `400` | `1.6` (`25.6px`) | `normal` | Sentence case |
| **Eyebrow / Kicker** | `Plus Jakarta Sans` | `13px` | `600` | `1.6` | `0.08em` (`1.04px`) | `UPPERCASE` |
| **Nav Pill Links** | `Plus Jakarta Sans` | `15px` | `700` | `1.6` (`24px`) | `normal` | Title case (`Work`, `Services`…) |
| **Primary CTA Pill** | `Plus Jakarta Sans` | `14px`–`16px` | `500`–`700` | `1.4` | `normal` | Sentence case |

**Key Insight:** Hytz creates contrast by pairing **ultra-tight ExtraBold (`800`, `-0.035em`)** headings with **airy Light (`300`, `-0.03em`)** service/step titles and **condensed `Anton` (`400`, uppercase)** impact numbers—avoiding generic all-caps monospace everywhere. Adding `JetBrains Mono` selectively for code/numeric index markers (`01`–`05`, `₹` budgets) keeps SangamX's engineering identity sharp while adopting Hytz's `Plus Jakarta Sans` + `Anton` hierarchy.

---

## 4. Navigation & Header Behavior

* **Positioning & Backdrop:** `position: sticky; top: 0`, `height: 80px` desktop (`68px` mobile), transparent background (`rgba(0,0,0,0)`), zero full-width border so content flows cleanly behind detached pills.
* **Three-Zone Flex/Grid Layout:**
  * **Left:** Brand wordmark (`30px`, `font-weight: 700`, `-0.6px` tracking, `#b15822` on light / `#fdf6dc` on dark).
  * **Center:** Row of **individual rounded-full pills** (`padding: 9px 20px`, `15px` bold, `#f3e9c6` background, `#1f150b` text, `gap` between pills, `0.25s` color/background transition; active route flips to `#000000` fill + `#fdf6dc` text).
  * **Right:** Signature **split-circle CTA pill** (`"Let’s talk"` + `→`/`↗` inside an embedded circular `#b15822` badge on the right end, `padding: 4px 50px 4px 20px` or `0 6px 0 26px`, `border-radius: 999px`).
* **Mobile (`390px`) Header & Menu:**
  * Shows brand wordmark left, compact `"Let's talk ↗"` pill + circular hamburger button right (`68px` header height).
  * Tapping the hamburger opens a **floating rounded `20px` cream card dropdown** (`margin` inset from viewport edges) with full-width rows separated by hairline rules, `Work / Services / About / ...` bold labels left and minimal monochrome icons right.

---

## 5. Motion, Scroll Choreography & Libraries

* **Loaded Scripts Inspection:**
  * Built as a React SPA (`jsx-runtime`) — **no GSAP**, **no Locomotive**, **no Three.js**, **no WebGL `<canvas>`** (`canvases: 0`, `svgs: 39`, `videos: 1`).
  * Uses **custom `requestAnimationFrame` + `IntersectionObserver` + `scrollY` progress drivers** pushing normalized CSS variables (`--p`, `--t`, `--e`, `--rx`, `--ry`) paired with CSS `@keyframes` and spring-like cubic-bezier transitions.
* **Signature Easings:**
  * Expo Out (primary UI & reveal): `cubic-bezier(0.16, 1, 0.3, 1)` (`0.35s`–`0.4s`)
  * Smooth Decel: `cubic-bezier(0.22, 1, 0.36, 1)`
  * Playful Overshoot (buttons/badges/pills): `cubic-bezier(0.34, 1.56, 0.64, 1)` (`0.3s`)
* **Key Motion Patterns Observed:**
  * **Hero Entry & Scroll Stage:** Soft blur/fade word reveal (`blurIn`, `wordIn`, `heroBlur`), subtle drifting dot/node constellation, and scroll-linked progress.
  * **Scroll-Triggered Reveals:** Elements enter with `is-in` state transitions (`translateY`, subtle tilt/settle, opacity) using `IntersectionObserver` and `prefers-reduced-motion` guards.
  * **Tactile Pill & Card Hover States:** Padding shift + background flip (`cubic-bezier(0.16, 1, 0.3, 1)`), subtle card rotation/lift, and circular arrow badge scale/translate.
  * **3D Perspective Ring & Stacked Cards:** CSS 3D transforms (`perspective` + `rotateY` drag/inertia on client showcase; fan/deal stacking on About/Work cards).
  * **Continuous Marquees & Rotating Footer Ring:** CSS `marquee` keyframes and `spinCW` rotating SVG text badge (`"• LET'S TALK • LET'S TALK"`).
  * **View / Page Transitions:** Smooth enter/exit keyframes (`vtIn` / `vtOut` / `stageEnter`).

For **SangamX**, we already have `framer-motion` (`^12.0.0`) and `lenis` (`^1.3.29`) installed, so we will implement Lenis smooth scroll + Framer Motion scroll-linked transforms (`useScroll`/`useTransform`) and CSS `cubic-bezier(0.16, 1, 0.3, 1)` transitions, respecting `prefers-reduced-motion` globally.

---

## 6. Component Patterns

* **Buttons:** Pill-shaped (`999px`) with an internal circular directional icon badge on the trailing edge (`padding` asymmetric to cradle the circle), `0.3s–0.4s cubic-bezier(0.16, 1, 0.3, 1)` hover transitions.
* **Cards & Case-Study Tiles:** `border-radius: 20px`, generous internal padding, crisp subtle `1px` borders, alternating warm dark/accent fills, subtle resting/hover tilt (`-1.5deg` to `+1.5deg`) on feature decks, clean `object-cover` imagery.
* **Forms (`/contact`):** Split 2-column layout (editorial display headline + direct contact pills on left; rounded `20px` elevated card on right), soft-tinted borderless/subtle-border inputs (`border-radius: 12px`), `optional` micro-badges, interactive pill radio/multi-select buttons for project scope & budget.
* **Footer:** Centered editorial prompt, circular rotating `"START A PROJECT"` CTA badge, direct contact link, social icon circles, and clean copyright/legal row (plus SangamX's signature hover-reveal wordmark adapted to the warm palette).
* **Custom Cursor:** Subtle pointer enhancement on desktop pointer devices only, disabled on touch & `prefers-reduced-motion`.

---

## 7. Responsive & PWA Details

* **Mobile (`390×844`):** Clean single-column stacks, `0px` horizontal overflow (`scrollWidth === 390`), `68px` header height, body text stays `16px`, hero headline scales cleanly (`clamp`), stepped process cards stack vertically as crisp full-width rounded cards.
* **PWA & Meta Touches:**
  * `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />`
  * `<meta name="theme-color" content="#120c07" />` (or `#1f150b` warm espresso)
  * `manifest.webmanifest` with `display: "standalone"`, `theme_color`, `background_color`, and app shortcuts (`/work`, `/contact`).
