// Parallax ringan: elemen [data-parallax] bergerak lebih lambat dari scroll.
// Di-import dari beberapa komponen, tetapi modul ES hanya dieksekusi sekali.
const layers = Array.from(
  document.querySelectorAll<HTMLElement>("[data-parallax]"),
);
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (layers.length && !reduce) {
  let ticking = false;

  const update = () => {
    const vh = window.innerHeight;

    layers.forEach((el) => {
      const box = el.parentElement!.getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) return;

      const speed = parseFloat(el.dataset.speed || "0.15");
      const max = (el.offsetHeight - box.height) / 2; // batas geser agar tepi foto tidak terlihat
      const raw = -(box.top + box.height / 2 - vh / 2) * speed;
      const y = Math.max(-max, Math.min(max, raw));

      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });

    ticking = false;
  };

  const request = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  update();
}
