/* Cadrage des photos détourées des podiums (page Challenges, leaders de la home) :
   le buste du coureur prend toute la largeur du dossard placé dessous, et la tête n'est jamais coupée.
   On mesure la zone visible (non transparente) de chaque image une fois chargée. */
(function () {
  var cv = document.createElement('canvas'), ctx = cv.getContext('2d', { willReadFrequently: true });
  function measure(img) {
    if (img._fit) return img._fit;
    var w = 120, h = Math.round(120 * img.naturalHeight / img.naturalWidth);
    cv.width = w; cv.height = h; ctx.clearRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
    var d; try { d = ctx.getImageData(0, 0, w, h).data; } catch (e) { return null; }
    var a = function (x, y) { return d[(y * w + x) * 4 + 3] > 40; };
    // bas de l'image : largeur et centre du buste
    var l = w, r = -1, sx = 0, n = 0;
    for (var y = Math.floor(h * 0.85); y < h; y++) for (var x = 0; x < w; x++) if (a(x, y)) { if (x < l) l = x; if (x > r) r = x; sx += x; n++; }
    if (r < 0) return null;
    var cx = (sx / n + 0.5) / w;
    // haut de la tête, dans une bande étroite au-dessus du buste
    var x0 = Math.max(0, Math.floor((cx - 0.1) * w)), x1 = Math.min(w, Math.ceil((cx + 0.1) * w)), top = 0;
    search: for (var y2 = 0; y2 < h; y2++) for (var x2 = x0; x2 < x1; x2++) if (a(x2, y2)) { top = y2; break search; }
    // largeur maximale du coureur (épaules / manches), ligne par ligne
    var bw = 0;
    for (var y4 = top; y4 < h; y4++) {
      var rl = -1, rr = -1;
      for (var x4 = 0; x4 < w; x4++) if (a(x4, y4)) { if (rl < 0) rl = x4; rr = x4; }
      if (rl >= 0 && rr - rl + 1 > bw) bw = rr - rl + 1;
    }
    return (img._fit = { t: top / h, cx: cx, bw: bw / w, ratio: img.naturalHeight / img.naturalWidth });
  }
  function fit(img) {
    var box = img.parentElement, W = box.clientWidth, H = box.clientHeight;
    if (!W || !H || !img.naturalWidth) return;
    var m = measure(img); if (!m) return;
    var D = Math.min(2.6 * W, Math.max(W, W / m.bw));  // épaules = largeur du dossard
    var mt = 0.05 * H - D * m.ratio * m.t;              // tête à 5 % du haut
    var ml = W / 2 - D * m.cx;
    img.style.setProperty('width', D + 'px', 'important');
    img.style.setProperty('max-width', 'none', 'important');
    img.style.setProperty('height', 'auto', 'important');
    img.style.setProperty('margin', mt + 'px 0 0 ' + ml + 'px', 'important');
    img.style.setProperty('position', 'absolute', 'important');   // hors du flux : la photo agrandie n'élargit pas la colonne
    img.style.setProperty('top', '0'); img.style.setProperty('left', '0');
  }
  var SEL = '.velo-podium-card__img-wrap > img.velo-podium-card__img';
  function all() { document.querySelectorAll(SEL).forEach(function (img) { if (img.complete && img.naturalWidth && img.offsetParent) fit(img); }); }
  document.querySelectorAll(SEL).forEach(function (img) { img.addEventListener('load', function () { fit(img); }); });
  all();
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(all, 150); });
  // vues masquées (sélecteur d'année / de type) : recadrer quand elles apparaissent
  new MutationObserver(function () { setTimeout(all, 30); }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['hidden'] });
})();
