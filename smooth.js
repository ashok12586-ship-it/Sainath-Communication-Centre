// Smooth scrolling (Lenis) and one opening animation (GSAP).
// Both are skipped for visitors who ask for reduced motion, or if a library does not load.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (window.Lenis) window.lenis = new Lenis({ autoRaf: true, allowNestedScroll: true });

  // First screen: the headline block rises into place, one line after another.
  if (window.gsap && !location.hash) {
    const curtain = document.querySelector('.curtain');
    gsap.from('.hero .intro > *', {
      y: 32, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
      delay: curtain ? 1.4 : 0.1, clearProps: 'all',
    });
  }
})();
