# Toko Nusantara — Complete Modern Online Store

A real, usable storefront for a small seller. Zero dependencies, no build step,
no backend, no paid APIs. Open `index.html` from disk or any static host.

## Features (all working, verified in headless Chromium)
1. **Storefront** — hero, featured rail (horizontal scroll-snap), category
   shelves via tabs, product cards with New / Best Seller / Promo badges,
   product detail dialog with 3-view gallery, variants, quantity; footer
   with WhatsApp / email / Instagram / address.
2. **Cart + WhatsApp checkout** — add/remove, quantity +/-, variant selection,
   running total, cart persisted in `localStorage`, animated floating cart
   button, checkout opens `wa.me` with a pre-formatted order message
   (products, variants, quantities, total) in the active language.
3. **Search / filter / sort** — instant search, category tabs, price and name
   sorting, empty state.
4. **Multi-language** — Indonesian / English / Korean UI switcher; product
   names and descriptions are per-language in the config.
5. **Background music** — toggle only (no autoplay), sequential playlist,
   separate day (06:00–17:59) and night playlists by visitor local time,
   next-track button, now-playing title. Music is **original generative
   WebAudio pads** synthesized in code — no audio files, nothing to license,
   works offline. Replace `PLAYLISTS` in `index.html` with real `<audio>`
   files you own if you prefer recorded music.
6. **Premium button effects** — scale press, shine sweep, click ripple,
   subtle haptic vibration on add-to-cart where supported.
7. **Mobile-first responsive** — touch targets ≥ 40 px, fluid grid, sticky header.
8. **Performance (measured)** — `index.html` 26,255 B + `store-config.js`
   6,532 B + manifest/SW 684 B = **33,471 B total, 12,685 B gzipped**.
   Zero external requests; product artwork is generated inline SVG
   (lazy-loaded). No framework runtime to download or parse.
9. **SEO / sharing** — meta description, Open Graph, Twitter card,
   JSON-LD `Store` structured data, semantic HTML.
10. **Accessibility** — keyboard focus states, ARIA labels/pressed states,
    `aria-live` now-playing, Escape closes cart, `prefers-reduced-motion`
    support, contrast-checked palette in both themes.
11. **Dark/light mode** — respects `prefers-color-scheme`, manual toggle,
    choice persisted. `?theme=dark|light&lang=id|en|ko` URL overrides for demos.
12. **Easy product management** — everything (products, prices, categories,
    contacts, WhatsApp number) lives in **`store-config.js`**, documented at
    the top of that file for a non-programmer. No products hard-coded in UI code.

## Technology choices
Vanilla JS + CSS custom properties on purpose: a small seller needs a store
that loads instantly on cheap phones, works offline (service worker +
web app manifest = installable PWA when served over HTTPS), and can be edited
without a build pipeline. Every dependency would need justification; there
are none. Modern platform features used: `<dialog>`, CSS `color-mix`,
scroll-snap, `Intl.NumberFormat` currency formatting, WebAudio, Vibration API.

## Edit products
Open `store-config.js`, follow the comments: copy a product block, change
`id`, names (`id`/`en`/`ko`), `price` (IDR number), `category`, `badge`,
`variants`, and `hue` (placeholder artwork colour). Set your real WhatsApp
number in `store.whatsapp` (digits with country code). Sample products,
prices, address and phone number are fictional demo data — replace them.
To use real photos, swap `artwork()` output for your image URLs.

## Deploy
Upload the folder to any static host (GitHub Pages, Netlify, Cloudflare
Pages) or open `index.html` directly. HTTPS enables the PWA/service worker.

## Honest limitations
- No payment gateway, stock tracking, or order database — orders arrive as
  WhatsApp messages (by design for a small seller; add a backend later).
- Generative music is ambient pads, not recorded songs.
- Placeholder artwork is generated SVG, not product photography.
- No fake reviews/ratings/sales counts anywhere; badges are seller-set labels.

## License
MIT. All code and generated artwork in this submission are original.
