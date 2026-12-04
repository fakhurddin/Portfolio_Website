/* Soft light that follows the mouse, behind the content. Desktop only. */
(function () {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var glow = document.createElement('div');
  glow.className = 'fx-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);

  var x = 0, y = 0, tx = 0, ty = 0, frame = 0, seen = false;
  function step() {
    x += (tx - x) * 0.14;
    y += (ty - y) * 0.14;
    glow.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
  }
  addEventListener('mousemove', function (e) {
    tx = e.clientX; ty = e.clientY;
    if (!seen) { seen = true; x = tx; y = ty; }
    glow.classList.add('is-on');
    if (!frame) frame = requestAnimationFrame(step);
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { glow.classList.remove('is-on'); });
})();
