/**
 * Revela los elementos `[data-reveal]` la primera vez que entran en pantalla.
 * El valor del atributo es la variante (up · fade · wipe · lines); la
 * animación en sí vive en CSS (global.css).
 */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.setAttribute('data-revealed', '');
      observer.unobserve(entry.target);
    }
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
);

for (const el of document.querySelectorAll('[data-reveal]')) observer.observe(el);
