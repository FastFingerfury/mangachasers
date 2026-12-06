/*
  YOUR ARTWORK LIST: edit this file to add, remove or reorder pieces.
  - Put image files in assets/img/art/ (WebP, 1800px on the long side) plus a
    small copy with the same name in assets/img/art/thumb/ (700px) for the grid.
  - file:     the image file name. Leave it as null to show a grey placeholder.
  - code:     catalog number (MC-001, MC-002...). Also used as the shop/price-tag code.
              A piece with 2 versions gets two entries: MC-005A and MC-005B.
              (Optional: variants: ["file-b.webp"] instead shows one tile with an A/B toggle.)
  - title:    the piece's own name (fan art gets an original name too).
  - series:   fan art only: the series name, shown small under the title.
  - type:     "fanart" (or "original": to show originals again, put the Originals
              heading + <div class="grid" data-gallery="original"> back in portfolio/index.html).
  - color:    "color" or "bw" (black and white).
  - variants: optional list of extra versions of the same piece, e.g. ["piece-b.jpg"].
  - featured: true shows it on the home page.
*/
window.ART = [
  { file: "mc-001-fma.webp", code: "MC-001", title: "Into the Shadow", series: "Fullmetal Alchemist", type: "fanart", color: "color", featured: true },
  { file: "mc-002-gachiakuta.webp", code: "MC-002", title: "Overcast", series: "Gachiakuta", type: "fanart", color: "bw", featured: true },
  { file: "mc-003-chainsaw-man.webp", code: "MC-003", title: "Neon Frenzy", series: "Chainsaw Man", type: "fanart", color: "color", featured: true },
  { file: "mc-004-attack-on-titan.webp", code: "MC-004", title: "Last Stand", series: "Attack on Titan", type: "fanart", color: "bw", featured: true },
  { file: "mc-005a-demon-slayer.webp", code: "MC-005A", title: "Calm Tide", series: "Demon Slayer", type: "fanart", color: "color", featured: true },
  { file: "mc-005b-demon-slayer.webp", code: "MC-005B", title: "Calm Tide (Dark)", series: "Demon Slayer", type: "fanart", color: "color", featured: true },
  { file: "mc-006-chainsaw-man.webp", code: "MC-006", title: "Day Off", series: "Chainsaw Man", type: "fanart", color: "color", featured: true },
  { file: "mc-007-gachiakuta.webp", code: "MC-007", title: "Red Glare", series: "Gachiakuta", type: "fanart", color: "bw", featured: true },
  { file: "mc-008-cowboy-bebop.webp", code: "MC-008", title: "Bounty Run", series: "Cowboy Bebop", type: "fanart", color: "color", featured: true },
  { file: "mc-009-spy-x-family.webp", code: "MC-009", title: "Crimson Waltz", series: "Spy x Family", type: "fanart", color: "color", featured: true },
  { file: "mc-010-spy-x-family.webp", code: "MC-010", title: "Rooftop Standoff", series: "Spy x Family", type: "fanart", color: "color", featured: true },
  { file: "mc-011-dandadan.webp", code: "MC-011", title: "Moonfall", series: "Dandadan", type: "fanart", color: "color", featured: true },
  { file: "mc-012-zelda.webp", code: "MC-012", title: "Torchbearer", series: "The Legend of Zelda", type: "fanart", color: "color", featured: true }
];
