const workControls = document.querySelector('.work-controls');
const workGroups = document.querySelectorAll('[data-work-group]');
const filterStatus = document.querySelector('#work-filter-status');

workControls.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected || selected.getAttribute('aria-pressed') === 'true') return;

  for (const button of workControls.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  const filter = selected.dataset.filter;
  let count = 0;
  for (const group of workGroups) {
    group.hidden = filter !== 'all' && filter !== group.dataset.workGroup;
    if (!group.hidden) count += group.querySelectorAll('a').length;
  }
  filterStatus.textContent = `Showing ${count} projects`;
});
workControls.hidden = false;

// Follow the pointer subtly on devices that support hover and allow motion.
const hero = document.querySelector('.hero');
const motion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
let frame = 0;

function resetArtwork() {
  cancelAnimationFrame(frame);
  hero.style.removeProperty('--art-x');
  hero.style.removeProperty('--art-y');
}

hero.addEventListener('pointermove', (event) => {
  if (!motion.matches || event.pointerType !== 'mouse') return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    hero.style.setProperty('--art-x', `${x * 26}px`);
    hero.style.setProperty('--art-y', `${y * 18}px`);
  });
});
hero.addEventListener('pointerleave', resetArtwork);
motion.addEventListener('change', resetArtwork);
