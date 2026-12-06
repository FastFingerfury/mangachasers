/*
  YOUR ARTWORK LIST: edit this file to add, remove or reorder pieces.
  - Put image files in assets/img/art/ (JPG or WebP, about 1600px on the long side).
  - file:     the image file name. Leave it as null to show a grey placeholder.
  - title:    the name shown under the piece.
  - type:     "original" or "fanart" (originals are shown first; cons want 50%+ originals).
  - color:    "color" or "bw" (black and white).
  - variants: optional list of extra versions of the same piece, e.g. ["piece-b.jpg"].
  - featured: true shows it on the home page.
*/
window.ART = [
  { file: null, title: "[Original 01]", type: "original", color: "color", featured: true },
  { file: null, title: "[Color piece, 2 versions]", type: "original", color: "color", variants: [null], featured: true },
  { file: null, title: "[Original 03]", type: "original", color: "bw", featured: true },
  { file: null, title: "[Original 04]", type: "original", color: "bw", featured: true },
  { file: null, title: "[Original 05]", type: "original", color: "color", featured: true },
  { file: null, title: "[Original 06]", type: "original", color: "bw", featured: true },
  { file: null, title: "[Original 07]", type: "original", color: "color" },
  { file: null, title: "[Original 08]", type: "original", color: "bw" },
  { file: null, title: "[Fan art 01]", type: "fanart", color: "color" },
  { file: null, title: "[Fan art 02]", type: "fanart", color: "bw" },
  { file: null, title: "[Fan art 03]", type: "fanart", color: "color" },
  { file: null, title: "[Fan art 04]", type: "fanart", color: "bw" }
];
