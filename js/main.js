/* ============================================================
   NÉON — taller de letreros
   · CERCANÍA: cada tubo (.glow) brilla más cuanto más cerca está el
     cursor (distancia → --lit 0..1). rAF-throttled.
   · ZUMBIDO: cada tanto, un tubo al azar titila (.flick).
   Todo con base visible: sin JS, los tubos igual se ven encendidos.
   ============================================================ */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const glows = [...document.querySelectorAll(".glow")];

  /* ---------- glow por cercanía del cursor ---------- */
  if (matchMedia("(pointer:fine)").matches && !reduce && glows.length) {
    document.documentElement.classList.add("lux"); // tubos apagados hasta que el cursor se acerque
    let mx = -1e5, my = -1e5, pend = false;
    const R = 340; // radio de influencia en px
    const actualizar = () => {
      pend = false;
      for (const el of glows) {
        const r = el.getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy);
        const lit = d > R ? 0 : Math.pow(1 - d / R, 1.6);
        el.style.setProperty("--lit", lit.toFixed(3));
      }
    };
    const pedir = () => { if (!pend) { pend = true; requestAnimationFrame(actualizar); } };
    addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; pedir(); }, { passive: true });
    addEventListener("scroll", pedir, { passive: true });
  }

  /* ---------- zumbido: un tubo titila de vez en cuando ---------- */
  if (!reduce && glows.length) {
    const titilar = () => {
      const el = glows[Math.floor(Math.random() * glows.length)];
      if (el) { el.classList.add("flick"); setTimeout(() => el.classList.remove("flick"), 560); }
      setTimeout(titilar, 2600 + Math.random() * 5200);
    };
    setTimeout(titilar, 2600);
  }
})();
