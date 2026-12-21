const filterBar = document.querySelector('.filter-bar');
const filterButtons = [...filterBar.querySelectorAll('button')];
const cards = [...document.querySelectorAll('.project-grid article')];
const filterStatus = document.querySelector('#filter-status');

filterBar.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  const area = selected.dataset.filter;
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  let visibleCount = 0;
  for (const card of cards) {
    card.hidden = area !== 'all' && !card.dataset.area.split(' ').includes(area);
    if (!card.hidden) visibleCount += 1;
  }

  const noun = visibleCount === 1 ? 'project' : 'projects';
  filterStatus.textContent = `${visibleCount} ${noun} shown.`;
});

filterBar.hidden = false;
