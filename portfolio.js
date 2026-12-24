const toolbar = document.querySelector('.toolbar');
const searchInput = document.querySelector('#search-input');
const typeFilter = document.querySelector('#type-filter');
const yearFilter = document.querySelector('#year-filter');
const tabButtons = [...document.querySelectorAll('.tab-btn[data-tab]')];
const items = [...document.querySelectorAll('[data-item]')];
const dashboardSection = document.querySelector('#projects');
const researchSection = document.querySelector('#research');
const researchCount = document.querySelector('#research-count');
const emptyState = document.querySelector('#empty-state');
const filterStatus = document.querySelector('#filter-status');

let activeTab = 'all';

function applyFilters() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const selectedType = typeFilter ? typeFilter.value : 'all';
  const selectedYear = yearFilter ? yearFilter.value : 'all';

  let visibleResearch = 0;
  let visibleDashboard = 0;

  for (const item of items) {
    const itemType = item.dataset.type;
    const itemYear = item.dataset.year;
    const itemText = (item.dataset.text || item.textContent).toLowerCase();

    const matchesTab =
      activeTab === 'all' ||
      (activeTab === 'dashboard' && itemType === 'dashboard') ||
      (activeTab === 'research' && itemType !== 'dashboard');

    const matchesType = selectedType === 'all' || itemType === selectedType;
    const matchesYear = selectedYear === 'all' || itemYear === selectedYear;
    const matchesQuery = !query || itemText.includes(query);

    const visible = matchesTab && matchesType && matchesYear && matchesQuery;
    item.hidden = !visible;

    if (visible) {
      if (itemType === 'dashboard') visibleDashboard += 1;
      else visibleResearch += 1;
    }
  }

  if (dashboardSection) {
    dashboardSection.hidden = visibleDashboard === 0;
  }

  if (researchSection) {
    const hideResearchForTab = activeTab === 'dashboard' && selectedType === 'all';
    researchSection.hidden = hideResearchForTab || (visibleResearch === 0 && activeTab !== 'research' && selectedType === 'dashboard');
  }

  if (researchCount) {
    const noun = visibleResearch === 1 ? 'work' : 'works';
    researchCount.textContent = `${visibleResearch} ${noun}`;
  }

  if (emptyState) {
    emptyState.hidden = visibleResearch > 0 || visibleDashboard > 0;
  }

  if (filterStatus) {
    const total = visibleDashboard + visibleResearch;
    filterStatus.textContent = `${total} ${total === 1 ? 'item' : 'items'} shown.`;
  }
}

for (const btn of tabButtons) {
  btn.addEventListener('click', () => {
    activeTab = btn.dataset.tab;
    for (const other of tabButtons) {
      const pressed = other === btn;
      other.classList.toggle('is-active', pressed);
      other.setAttribute('aria-pressed', String(pressed));
    }
    if (typeFilter) typeFilter.value = 'all';
    applyFilters();
  });
}

if (toolbar) {
  toolbar.hidden = false;
  searchInput.addEventListener('input', applyFilters);
  typeFilter.addEventListener('change', applyFilters);
  yearFilter.addEventListener('change', applyFilters);
}

applyFilters();
