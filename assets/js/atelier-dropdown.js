/*
 * Menu déroulant Atelier : remplace l'apparence d'un <select> natif (qui reste dans la page et porte la valeur).
 * Usage : AtelierDropdown.enhance(select, { labelEl, id, isSet })
 *  - labelEl : élément qui nomme le champ (pour les lecteurs d'écran)
 *  - isSet(select) : renvoie vrai si le choix est « actif » (bouton blanc) ; par défaut, valeur différente de « all »
 * Si le script de la page modifie les options ou la valeur du select, il envoie l'événement « a-dd-sync » au select.
 */
(function () {
  'use strict';
  var count = 0;
  function enhance(sel, cfg) {
    cfg = cfg || {};
    var lid = cfg.id || ('a-dd-' + (++count));
    var labelEl = cfg.labelEl || null;
    var isSet = cfg.isSet || function (s) { return s.value !== 'all'; };
    var wrap = document.createElement('div'); wrap.className = 'a-dd';
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'a-dd__btn';
    btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
    var val = document.createElement('span'); val.id = lid + '-v'; btn.appendChild(val);
    if (labelEl) { labelEl.id = labelEl.id || lid + '-l'; btn.setAttribute('aria-labelledby', labelEl.id + ' ' + val.id); }
    var list = document.createElement('ul');
    list.className = 'a-dd__list'; list.setAttribute('role', 'listbox'); list.id = lid + '-list'; list.hidden = true; list.tabIndex = -1;
    if (labelEl) list.setAttribute('aria-labelledby', labelEl.id);
    btn.setAttribute('aria-controls', list.id);
    var opts = [], active = 0;

    function build() {
      list.innerHTML = '';
      opts = Array.prototype.map.call(sel.options, function (o, i) {
        var li = document.createElement('li');
        li.setAttribute('role', 'option'); li.id = lid + '-o' + i; li.dataset.value = o.value; li.textContent = o.textContent;
        li.addEventListener('click', function () { choose(i); close(true); });
        li.addEventListener('mousemove', function () { focusOpt(i); });
        list.appendChild(li); return li;
      });
      render();
    }
    function render() {
      var o = sel.options[sel.selectedIndex];
      val.textContent = o ? o.textContent : '';
      opts.forEach(function (li, i) { li.setAttribute('aria-selected', i === sel.selectedIndex ? 'true' : 'false'); });
      wrap.classList.toggle('is-set', isSet(sel));
    }
    function focusOpt(i) {
      if (!opts.length) return;
      active = Math.max(0, Math.min(opts.length - 1, i));
      opts.forEach(function (li, j) { li.classList.toggle('is-active', j === active); });
      list.setAttribute('aria-activedescendant', opts[active].id);
      opts[active].scrollIntoView({ block: 'nearest' });
    }
    function choose(i) {
      if (sel.selectedIndex !== i) { sel.selectedIndex = i; sel.dispatchEvent(new Event('change')); }
      render();
    }
    function open() {
      document.querySelectorAll('.a-dd.is-open').forEach(function (d) { if (d !== wrap && d._close) d._close(false); });
      list.hidden = false; wrap.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true');
      focusOpt(sel.selectedIndex); list.focus();
    }
    function close(refocus) {
      list.hidden = true; wrap.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    }
    wrap._close = close;
    btn.addEventListener('click', function () { if (list.hidden) open(); else close(true); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
    list.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); focusOpt(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); focusOpt(active - 1); }
      else if (e.key === 'Home') { e.preventDefault(); focusOpt(0); }
      else if (e.key === 'End') { e.preventDefault(); focusOpt(opts.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); close(true); }
      else if (e.key === 'Escape' || e.key === 'Tab') { close(e.key === 'Escape'); }
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target) && !list.hidden) close(false); });
    sel.addEventListener('a-dd-sync', build);
    sel.addEventListener('change', render);
    sel.classList.add('a-dd__native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn); wrap.appendChild(list);
    build();
    return { rebuild: build, render: render };
  }
  window.AtelierDropdown = { enhance: enhance };
})();
