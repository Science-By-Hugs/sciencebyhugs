(function () {
  var KEY = 'sbh-ruo-ack-v1';
  var gate = document.getElementById('ruo-gate');
  var ok = false;
  try { ok = localStorage.getItem(KEY) === '1'; } catch (e) {}
  if (gate && !ok) {
    gate.hidden = false;
    document.body.classList.add('gate-open');
    var btn = gate.querySelector('[data-gate-enter]');
    if (btn) {
      btn.focus();
      btn.addEventListener('click', function () {
        try { localStorage.setItem(KEY, '1'); } catch (e) {}
        gate.hidden = true;
        document.body.classList.remove('gate-open');
      });
    }
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
