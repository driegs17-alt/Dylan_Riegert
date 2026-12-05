# Dylan Riegert — portfolio and shop

Personal site of Dylan Riegert, graphic designer (Athens, Georgia), and the shop
for the FAÇADES poster series. Built with Jekyll and published by GitHub Pages
on every push to `main`. Checkout runs on Shopify; prints are made to order.

Live: https://driegs17-alt.github.io/Dylan_Riegert/

## Structure

```
_config.yml              Site settings, shop switch (status, Shopify keys)
_layouts/                default · case-study · print (product page)
_includes/               head, header, footer, cart drawer, print card
_includes/doodles/       Hand-drawn SVG marks (inlined, coloured with CSS)
_work/                   One file per case study  → /work/<name>/
_prints/                 One file per poster      → /shop/<name>/
index.html               Home
work/  shop/  about/  contact/  404.html

assets/css/main.css      All site styles (stdwytk.css is that case study's own theme)
assets/js/main.js        Scroll reveals, copy-to-clipboard
assets/js/cart.js        Cart drawer + Shopify Storefront checkout
assets/js/facades-street.js + street-lab.js   Live p5.js sketch on /work/facades/
assets/js/vendor/        p5.min.js 1.11.3
assets/fonts/            Self-hosted woff2 (Instrument Serif, Inter, Hanken Grotesk, IBM Plex Mono)
assets/img/<project>/    Web images (JPG, ~1600–2200 px long edge, sRGB)
assets/files/            Downloads (résumé PDF)
_source/                 Full-resolution originals (not published)
docs/                    Shop setup guide (not published)
```

## Common edits

- **Add a case study:** copy a file in `_work/`, change the front matter
  (`title`, `order`, `number`, `thumb`, `meta`), write the body. It appears on
  the home page, the work index and the résumé automatically.
- **Change a price or connect a poster to Shopify:** edit its file in
  `_prints/` (`price`, `shopify_variant_id`).
- **Turn checkout on:** in `_config.yml` set `shop.status: live`, plus
  `shopify_domain` and `storefront_token`. See `docs/shop-setup.md`.
- **Résumé PDF:** save it as `assets/files/dylan-riegert-resume.pdf`. The
  download buttons appear on their own.
- **Portrait:** save it as `assets/img/about/portrait.jpg` (4:5). It replaces
  the doodle on the About page.
- **Custom domain:** add it in the repo's Pages settings, then set `url` to the
  domain and `baseurl: ""` in `_config.yml`.

## Local preview

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000/Dylan_Riegert/.

## Credits

Fonts: Instrument Serif (Instrument), Inter (Rasmus Andersson), Hanken
Grotesk (Alfredo Marco Pradil), IBM Plex Mono (IBM), all SIL Open Font License
1.1. p5.js (Processing Foundation, LGPL 2.1). Doodles drawn with rough.js
(Preet Shihn, MIT) and inlined as static SVG.
