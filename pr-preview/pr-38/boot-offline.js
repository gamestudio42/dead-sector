// Shown when the game bundle never starts because the device is offline and nothing is cached yet.
// A file of its own, not an inline script: the desktop shell's Content-Security-Policy allows only
// scripts from the app itself.
window.setTimeout(function () {
  if (window.__PHASER_GAME__ || navigator.onLine) return;
  var el = document.querySelector('[data-boot]');
  if (el) el.textContent = 'Sem ligação. Abra o jogo online uma vez para o guardar neste aparelho.';
}, 4000);
