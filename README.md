# Mangachasers

Portfolio and shop site for Mangachasers (マンガチェイサーズ): original manga-style art for US anime con artist alleys.
Plain HTML and CSS. No build step. Hosted on GitHub Pages.

## Pages
- `index.html`: Home
- `portfolio/`: the link to paste into con applications (originals first, then fan art)
- `shop/`: merch and table setup photo
- `process/`: sketches and WIP (shows the work is hand-drawn)
- `about/`: bio, socials, upcoming cons
- `contact/`: email address and contact form (the form is sent by the Cloudflare Worker in `contact-worker/`)

## Add or change artwork
1. Put the image in `assets/img/art/` (JPG or WebP, about 1600px on the long side, under 500 KB).
2. Open `assets/js/art.js` and set `file` to the image's file name. Instructions are at the top of that file.
3. A piece with two versions lists its second image under `variants`.

Placeholder text in [BRACKETS] still needs your real content.
