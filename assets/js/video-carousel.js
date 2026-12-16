// Native scroll-snap handles trackpad and touch; buttons provide mouse/keyboard access.
document.querySelectorAll('[data-video-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('.parkour-tutorials-video-list');
  const controls = carousel.querySelector('.video-carousel-controls');
  const prev = controls.querySelector('[data-prev]');
  const next = controls.querySelector('[data-next]');
  const card = track.querySelector('.video-container');
  if (!card) return;

  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  function update() {
    const max = maxScroll();
    controls.hidden = max <= 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
  }
  function move(direction) {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    track.scrollBy({ left: direction * step, behavior });
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', (event) => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  window.addEventListener('resize', update);
  if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
  update();
});
