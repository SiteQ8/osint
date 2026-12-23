// The form in which a certificate log writes an Arabic name. The browser's own address parser does the work and nothing is sent.
(function () {
  'use strict';
  var box = document.querySelector('.idn'); if (!box) return;
  var name = box.querySelector('input'), out = box.querySelector('pre'), say = box.querySelector('.say'), first = out.textContent;
  function form(v) {
    v = v.trim().replace(/\s+/g, '-'); if (!v || /[\/?#@:\\]/.test(v)) return '';
    try { return new URL('http://' + (v.indexOf('.') > -1 ? v : v + '.example') + '/').hostname; } catch (e) { return ''; }
  }
  name.readOnly = false;
  name.addEventListener('input', function () {
    var f = name.value.trim() ? form(name.value) : first;
    out.textContent = f || '...';
    say.hidden = !!f;
  });
})();
