(function () {
  var root = document.body.getAttribute('data-root') || './';
  var art = window.ART || [];
  var src = function (f) { return root + 'assets/img/art/' + f; };
  var thumb = function (f) { return root + 'assets/img/art/thumb/' + f; };

  function el(tag, attrs, text) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  // Lightbox
  var box = el('dialog', { class: 'lightbox', 'aria-label': 'Artwork' });
  var boxImg = el('img', { alt: '' });
  var boxCap = el('p');
  var close = el('button', { class: 'close', 'aria-label': 'Close' }, '×');
  close.addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  box.append(close, boxImg, boxCap);
  document.body.appendChild(box);

  // "MC-001 · Name" plus an optional "Series fan art" line
  function label(piece) { return (piece.code ? piece.code + ' · ' : '') + piece.title; }
  function full(piece) { return label(piece) + (piece.series ? ' (' + piece.series + ' fan art)' : ''); }

  function tile(piece) {
    var fig = el('figure', { class: 'tile', 'data-color': piece.color });
    var versions = [piece.file].concat(piece.variants || []);
    var current = 0;
    var media = el('div');
    function draw() {
      media.innerHTML = '';
      var f = versions[current];
      if (f) {
        var b = el('button', { class: 'open', type: 'button', 'aria-label': 'View ' + full(piece) + ' larger' });
        var img = el('img', { src: thumb(f), alt: full(piece), loading: 'lazy', decoding: 'async' });
        b.appendChild(img);
        b.addEventListener('click', function () {
          boxImg.src = src(f); boxImg.alt = full(piece); boxCap.textContent = full(piece);
          box.showModal();
        });
        media.appendChild(b);
      } else {
        media.appendChild(el('div', { class: 'ph' }, versions.length > 1 ? '[Version ' + String.fromCharCode(65 + current) + ']' : '[Artwork]'));
      }
    }
    draw();
    fig.appendChild(media);
    if (versions.length > 1) {
      var bar = el('div', { class: 'variants', role: 'group', 'aria-label': 'Versions' });
      versions.forEach(function (_, i) {
        var b = el('button', { type: 'button', 'aria-pressed': i === 0 ? 'true' : 'false', 'aria-label': 'Version ' + (i + 1) }, String.fromCharCode(65 + i));
        b.addEventListener('click', function () {
          current = i; draw();
          bar.querySelectorAll('button').forEach(function (x, j) { x.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
        });
        bar.appendChild(b);
      });
      fig.appendChild(bar);
    }
    var cap = el('figcaption');
    var name = el('span', { class: 'name' });
    name.appendChild(el('strong', null, label(piece)));
    if (piece.series) name.appendChild(el('small', null, piece.series + ' fan art'));
    cap.appendChild(name);
    cap.appendChild(el('span', { class: 'tag' }, piece.color === 'bw' ? 'B&W' : 'Color'));
    fig.appendChild(cap);
    return fig;
  }

  // Alternate color and B&W pieces, spreading the smaller group evenly
  // (e.g. color, color, B&W, color, color, color, B&W...). Keeps art.js order within each group.
  function mix(list) {
    var col = list.filter(function (p) { return p.color !== 'bw'; });
    var bw = list.filter(function (p) { return p.color === 'bw'; });
    if (!col.length || !bw.length) return list;
    var big = col.length >= bw.length ? col : bw, small = big === col ? bw : col;
    var n = list.length, out = [], placed = 0;
    for (var i = 0; i < n; i++) {
      if (placed < small.length && Math.floor((i + 1) * small.length / n + 0.5) > placed) out.push(small[placed++]);
      else out.push(big[i - placed]);
    }
    return out;
  }

  document.querySelectorAll('[data-gallery]').forEach(function (grid) {
    var which = grid.getAttribute('data-gallery');
    mix(art.filter(function (p) {
      if (which === 'featured') return p.featured;
      return p.type === which;
    })).forEach(function (p) { grid.appendChild(tile(p)); });
  });

  // Color / B&W filter on the portfolio page
  var pills = document.querySelector('[data-filter]');
  if (pills) {
    pills.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var f = b.getAttribute('data-value');
      pills.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      document.querySelectorAll('.tile').forEach(function (t) {
        t.hidden = !(f === 'all' || t.getAttribute('data-color') === f);
      });
    });
  }
})();
