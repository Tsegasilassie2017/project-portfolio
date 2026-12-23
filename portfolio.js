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

const researchFilterBar = document.querySelector('.research-filter-bar');
if (researchFilterBar) {
  const researchButtons = [...researchFilterBar.querySelectorAll('button[data-research-filter]')];
  const researchGroups = [...document.querySelectorAll('.research-group')];
  const researchItems = [...document.querySelectorAll('.research-item')];
  const researchStatus = document.querySelector('#research-filter-status');

  researchFilterBar.addEventListener('click', (event) => {
    const selected = event.target.closest('button[data-research-filter]');
    if (!selected) return;

    const kind = selected.dataset.researchFilter;
    for (const button of researchButtons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }

    let visibleCount = 0;
    for (const item of researchItems) {
      item.hidden = kind !== 'all' && item.dataset.kind !== kind;
      if (!item.hidden) visibleCount += 1;
    }

    for (const group of researchGroups) {
      group.hidden = !group.querySelector('.research-item:not([hidden])');
    }

    const noun = visibleCount === 1 ? 'research work' : 'research works';
    researchStatus.textContent = `${visibleCount} ${noun} shown.`;
  });

  researchFilterBar.hidden = false;
}
