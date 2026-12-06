/*
  YOUR ARTWORK LIST: edit this file to add, remove or reorder pieces.
  - Put image files in assets/img/art/ (WebP, 1800px on the long side) plus a
    small copy with the same name in assets/img/art/thumb/ (700px) for the grid.
  - file:     the image file name. Leave it as null to show a grey placeholder.
  - code:     catalog number (MC-001, MC-002...). Also used as the shop/price-tag code.
              A piece with 2 versions keeps one code; the toggle shows A and B.
  - title:    the piece's own name (fan art gets an original name too).
  - series:   fan art only: the series name, shown small under the title.
  - type:     "original" or "fanart" (originals are shown first; cons want 50%+ originals).
  - color:    "color" or "bw" (black and white).
  - variants: optional list of extra versions of the same piece, e.g. ["piece-b.jpg"].
  - featured: true shows it on the home page.
*/
window.ART = [
  { file: null, title: "[Original 01]", type: "original", color: "color", featured: true },
  { file: null, title: "[Original 03]", type: "original", color: "bw", featured: true },
  { file: null, title: "[Original 04]", type: "original", color: "bw", featured: true },
  { file: null, title: "[Original 05]", type: "original", color: "color", featured: true },
  { file: null, title: "[Original 06]", type: "original", color: "bw", featured: true },
  { file: null, title: "[Original 07]", type: "original", color: "color" },
  { file: null, title: "[Original 08]", type: "original", color: "bw" },
  { file: "mc-001-fma.webp", code: "MC-001", title: "Into the Shadow", series: "Fullmetal Alchemist", type: "fanart", color: "color", featured: true },
  { file: "mc-002-gachiakuta.webp", code: "MC-002", title: "Overcast", series: "Gachiakuta", type: "fanart", color: "bw", featured: true },
  { file: "mc-003-chainsaw-man.webp", code: "MC-003", title: "Neon Frenzy", series: "Chainsaw Man", type: "fanart", color: "color", featured: true },
  { file: "mc-004-attack-on-titan.webp", code: "MC-004", title: "Last Stand", series: "Attack on Titan", type: "fanart", color: "bw", featured: true },
  { file: "mc-005a-demon-slayer.webp", code: "MC-005", title: "Calm Tide", series: "Demon Slayer", type: "fanart", color: "color", variants: ["mc-005b-demon-slayer.webp"], featured: true }
];
