# Perfect Prints — Landing Page

Static single-page site for **Perfect Prints**, a digital printing business in Malad West, Mumbai.
Built with React + Vite + Tailwind CSS and compiled to plain HTML/CSS/JS so it can be dropped
straight into Hostinger shared hosting (`public_html`). No Node runtime, no router, no API.

## Commands

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` writes everything to `/dist`, including `.htaccess`.

## Deploying to Vercel

1. Run `npm run build`.
2. Upload the **contents** of `/dist` (not the folder itself) into `public_html`.
3. Make sure hidden files are shown in the file manager / FTP client so `.htaccess` uploads too —
   it enables Gzip + Brotli, sets long cache headers on hashed assets, and keeps `index.html`
   uncached.

## Structure

| Path | What it is |
| --- | --- |
| `src/data/site.js` | All copy and business data — phone numbers, address, the 13 services, gallery items. Edit here, not in the components. |
| `src/components/` | One component per page section, in render order. |
| `src/components/Icons.jsx` | Every icon, inline SVG. No icon package. |
| `src/index.css` | Design tokens as CSS variables + button/section component classes. |
| `tailwind.config.js` | Brand colours, fonts, shadows, gradient. |
| `public/images/` | WebP photo assets + the Perfect Prints logo mark and icons. |
| `public/favicon.ico` | Tab icon (16/32/48/64), generated from the logo mark. |
| `public/.htaccess` | Copied verbatim into `/dist` at build time. |

## Design tokens

Defined once in `src/index.css` as CSS variables and mirrored in `tailwind.config.js`:

```
--color-primary-purple: #6C4EE3
--color-primary-orange: #F97316
--color-gradient:       linear-gradient(90deg, #6C4EE3, #E94E9C, #F97316)
--color-navy-dark:      #14152B
--color-bg-light:       #FDF6F0
--color-text-dark:      #111827
--color-text-muted:     #6B7280
```

Fonts: Poppins (section headings) and Inter (body **and the hero headline**), loaded from Google
Fonts with `display=swap`. The hero headline uses Inter because the reference artwork's headline
has a double-storey `a`, which rules Poppins out, and because Inter's proportions sit closest to
the reference — see the hero note below.

The hero headline also uses its own gradient, `--color-hero-gradient`, sampled pixel-by-pixel
off the reference artwork. It runs blue → purple → crimson → orange, which is a visibly
different ramp from the specified `--color-gradient` (purple → pink → orange); that one is still
used on the CTA banner and the section dividers, as specified.

## Images — read this before going live

The hero uses the supplied banner artwork. Its headline, sub-head, icon row and logo were baked
into the picture, so those were painted out and are now live HTML — that keeps the copy indexable,
the CTAs clickable and the text able to reflow on small screens.

**Everything in and around the hero resolves to pure white**, which is what makes the photograph
merge into the page instead of sitting in a box:

- the page, the hero section and the Services section below are all `#fff`, so no section boundary
  carries a tonal step;
- the header is transparent at the top of the page (it only takes a background once you scroll) —
  an opaque white bar drew a visible seam where it met the plate's slightly grey wall;
- the plate's left and bottom edges are feathered to white **inside the file**, and its desk is
  extended downwards first so the fade eats blank pixels rather than real content;
- both paint splashes are shipped as separate pieces. Left inside the plate they reached its edges,
  so extending the desk smeared their colour into vertical streaks and the section boundary sliced
  through them. As standalone elements pinned to the section's corners they are feathered to white
  on every cut edge and composited with `mix-blend-mode: multiply`, which drops their ground
  completely.

The pieces:

- `hero-products.webp` — desktop plate, right-anchored, scaled by height only, never stretched.
- `hero-splash.webp` — top-left splash. Only shown from `xl` up: below that the container padding
  shrinks and the header logo would land in its densest corner.
- `hero-splash-br.webp` — bottom-right splash.
- `hero-mobile.webp` — product-only crop, full-bleed under the centred copy below `lg`. Built from
  the source with its splash intact, since there is no overlay on mobile to hide a paint-out.

The remaining WebP files are **vector-style mockups generated for this build**, not photographs of
real Perfect Prints work. Page 2 of `Perfect Prints.pdf` has genuine gallery photography that can
be extracted to replace them. Swapping any image is a straight file swap — keep the same filename
and roughly the same aspect ratio and nothing else has to change:

| File | Size | Used by |
| --- | --- | --- |
| `hero-products.webp` | 1240×1228 | Hero plate, desktop (above the fold, eager-loaded) |
| `hero-splash.webp` | 430×268 | Hero splash, top-left (xl and up) |
| `hero-splash-br.webp` | 460×215 | Hero splash, bottom-right (lg and up) |
| `hero-mobile.webp` | 1000×899 | Hero plate, mobile / tablet |
| `work-tshirts.webp` | 600×600 | Gallery 1 |
| `work-mug.webp` | 600×600 | Gallery 2 |
| `work-pens.webp` | 600×600 | Gallery 3 |
| `work-cards.webp` | 600×600 | Gallery 4 |
| `work-standees.webp` | 600×600 | Gallery 5 |
| `og-perfect-prints.webp` | 1200×630 | Open Graph / social share preview |

Export replacements as WebP at quality ~80 and keep each under 150 KB. Update the `alt` text in
`src/data/site.js` to describe the real photo.

## Things that need real values before launch

- `src/data/site.js` → `facebook` and `instagram` are placeholder profile URLs.
- `index.html` → the canonical URL and the two `og:image` / `twitter:image` URLs use
  `https://perfectprints.in/`. Swap in the real domain.
- `index.html` → the `geo` block in the LocalBusiness JSON-LD uses approximate Kanchpada
  coordinates (19.1839, 72.8378). Take the exact lat/long from the business's own Google Maps
  listing.
- `Gallery.jsx` → **View More Work** currently opens the lightbox at the first image. If a full
  portfolio page or an Instagram profile exists, point it there instead.

## Notes on implementation choices

- **No animation library.** Fade-ins use one `IntersectionObserver` (`src/hooks/useReveal.js`)
  plus a CSS transition; hover states are plain CSS. `prefers-reduced-motion` is respected.
- **No lightbox package.** `src/components/Lightbox.jsx` is ~100 lines with keyboard paging and
  Esc-to-close, which is smaller than any dependency that would do the same job.
- **The hero plate is a background, not an element.** Right-anchored at `background-size: auto
  100%`, so it scales by height and keeps its own aspect ratio. Section height is
  `clamp(500px, 46vw, 780px)`, which keeps the whole hero inside a laptop viewport — 500px tall at
  1024x768, 589px at 1280x800, 780px at 1920x1080.
- **The copy column is capped at `clamp(380px, 40vw, 600px)`.** The mug's left edge lands about
  0.95x the section height in from the right, so the cap is what keeps text off the products.
  Measured clearance: 93px at 1024, 130px at 1280, 180px at 1920.
- **Hero type is sized with `clamp()`** rather than fixed steps, so the headline scales smoothly
  between 46px and 78px instead of jumping at breakpoints.
- **Service grid uses flex-wrap, not `grid`.** With 13 cards the trailing row (3 on desktop)
  centres instead of hanging off to the left.
- **Contact form.** None is included. If one is added later it must POST to Formspree, EmailJS,
  or Web3Forms — shared hosting here serves static files only.
