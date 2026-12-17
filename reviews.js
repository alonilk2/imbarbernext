(() => {
  const section = document.getElementById('reviews');
  if (!section) return;
  const slides = [...section.querySelectorAll('.review')];
  if (slides.length < 2) return;

  const controls = section.querySelector('.reviews-controls');
  const toggle = controls.querySelector('.review-toggle');
  const counter = controls.querySelector('.reviews-counter b');
  const announcement = section.querySelector('.review-announcement');
  const track = section.querySelector('.reviews-track');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 7500;
  let index = 0;
  let paused = reduced.matches;
  let visible = !('IntersectionObserver' in window);
  let reading = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (!paused && visible && !reading && !document.hidden) {
      timer = setTimeout(() => step(1), interval);
    }
  }

  function setPaused(value) {
    paused = value;
    const text = paused ? 'הפעלת החלפת הביקורות' : 'עצירת החלפת הביקורות';
    toggle.setAttribute('aria-label', text);
    toggle.title = text;
    toggle.classList.toggle('is-paused', paused);
    schedule();
  }

  function step(delta, manual = false) {
    const previous = slides[index];
    index = (index + delta + slides.length) % slides.length;
    const next = slides[index];
    previous.classList.remove('is-current');
    previous.setAttribute('aria-hidden', 'true');
    next.classList.add('is-current');
    next.setAttribute('aria-hidden', 'false');
    counter.textContent = String(index + 1).padStart(2, '0');
    if (manual) {
      setPaused(true);
      announcement.textContent = [
        next.getAttribute('aria-label'),
        next.querySelector('bdi').textContent,
        next.querySelector('blockquote').innerText
      ].join('. ');
    }
    schedule();
  }

  controls.hidden = false;
  toggle.addEventListener('click', () => setPaused(!paused));
  controls.querySelector('.review-next').addEventListener('click', () => step(1, true));
  controls.querySelector('.review-back').addEventListener('click', () => step(-1, true));
  section.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible') && !section.contains(event.relatedTarget)) setPaused(true);
  });
  track.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { reading = true; schedule(); }
  });
  track.addEventListener('pointerleave', () => { reading = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener?.('change', () => { if (reduced.matches) setPaused(true); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      schedule();
    }, {threshold: [0, 0.25]}).observe(track);
  }
  setPaused(paused);
})();
