// Slide viewer for project presentations: arrows, keyboard, swipe, counter.
document.querySelectorAll('.slides').forEach(box => {
  const dir = box.dataset.dir, n = +box.dataset.n;
  const alts = JSON.parse(box.dataset.alts || '[]');
  const img = box.querySelector('img'), count = box.querySelector('.count');
  const prev = box.querySelector('.prev'), next = box.querySelector('.next');
  const src = i => `${dir}/${String(i + 1).padStart(2, '0')}.jpg`;
  let i = 0;
  function show(k) {
    i = (k + n) % n;
    img.src = src(i);
    img.alt = `Slide ${i + 1} of ${n}` + (alts[i] ? `: ${alts[i]}` : '');
    count.textContent = `${i + 1} / ${n}`;
    [i + 1, i - 1].forEach(j => { if (j >= 0 && j < n) new Image().src = src(j); });
  }
  prev.addEventListener('click', () => show(i - 1));
  next.addEventListener('click', () => show(i + 1));
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); show(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(i - 1); }
  });
  let x0 = null;
  img.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  img.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
  });
  img.addEventListener('click', () => show(i + 1));
  show(0);
});
