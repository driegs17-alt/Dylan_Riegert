/*
  Home: the FAÇADES series as a scroll story. The poster stays pinned while the
  six cities scroll past; each one wipes in from the street up.
*/
(() => {
  const root = document.querySelector('[data-story]');
  if (!root || !('IntersectionObserver' in window)) return;
  const imgs = root.querySelectorAll('[data-story-img]');
  const steps = root.querySelectorAll('[data-story-step]');
  const no = root.querySelector('[data-story-no]');
  let current = steps[0] && steps[0].dataset.storyStep;
  let z = 1;

  function show(step) {
    const city = step.dataset.storyStep;
    if (city === current) return;
    current = city;
    steps.forEach((s) => s.classList.toggle('is-on', s === step));
    imgs.forEach((img) => {
      if (img.dataset.storyImg !== city) return;
      img.style.zIndex = ++z;
      img.classList.remove('is-on'); void img.offsetWidth; img.classList.add('is-on');
    });
    if (no) no.textContent = step.dataset.no;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) show(e.target); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => io.observe(s));
})();
