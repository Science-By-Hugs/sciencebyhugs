(function () {
  var KEY = 'sbh-ruo-ack-v1';
  var gate = document.getElementById('ruo-gate');
  var ok = false;
  try { ok = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (gate && !ok) {
    gate.hidden = false;
    document.body.classList.add('gate-open');
    // Keyboards and screen readers stay inside the gate while it is open.
    var behind = Array.prototype.filter.call(document.body.children, function (el) { return el !== gate && el.tagName !== 'SCRIPT'; });
    behind.forEach(function (el) { el.inert = true; });
    var btn = gate.querySelector('[data-gate-enter]');
    if (btn) {
      btn.focus();
      btn.addEventListener('click', function () {
        try { localStorage.setItem(KEY, '1'); } catch (e) {}
        gate.hidden = true;
        document.body.classList.remove('gate-open');
        behind.forEach(function (el) { el.inert = false; });
      });
    }
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
