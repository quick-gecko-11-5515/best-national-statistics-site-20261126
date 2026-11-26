// Hash Router & Interactive State Controller for Statistik Indonesia

import {
  renderHomeView,
  renderPendudukView,
  renderEkonomiView,
  renderPendidikanView,
  renderKesehatanView,
  renderProvinsiView,
  renderMetodologiView,
} from './views.js';

const ROUTES = {
  '/': { title: 'Beranda — Statistik Indonesia', render: renderHomeView },
  '/penduduk': { title: 'Penduduk & Demografi — Statistik Indonesia', render: renderPendudukView },
  '/ekonomi': { title: 'Ekonomi & PDB — Statistik Indonesia', render: renderEkonomiView },
  '/pendidikan': { title: 'Pendidikan — Statistik Indonesia', render: renderPendidikanView },
  '/kesehatan': { title: 'Kesehatan & Sanitasi — Statistik Indonesia', render: renderKesehatanView },
  '/provinsi': { title: 'Data 20 Provinsi — Statistik Indonesia', render: renderProvinsiView },
  '/metodologi': { title: 'Metodologi & Sumber — Statistik Indonesia', render: renderMetodologiView },
};

const state = {
  year: 2024,
  chartType: 'line',
  homeMetric: 'gdpGrowth',
  econSeries: 'growth',
  econBreakdown: 'sectors',
  provinceRegion: 'Semua',
  provinceQuery: '',
  provinceSortBy: 'hdi',
  provinceSortDir: 'desc',
  provinceChartMetric: 'hdi',
  selectedProvinceId: 'dki',
  methodCategory: 'Semua',
};

const appRoot = document.getElementById('app');
const navEl = document.getElementById('primary-nav');
const navToggle = document.getElementById('nav-toggle');

function currentRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[raw] ? raw : '/';
}

function updateActiveNav(route) {
  navEl.querySelectorAll('a[data-route]').forEach((link) => {
    const active = link.dataset.route === route;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function render(preserveFocusId = null) {
  const route = currentRoute();
  const entry = ROUTES[route];
  document.title = entry.title;
  updateActiveNav(route);
  appRoot.innerHTML = entry.render(state);

  if (preserveFocusId) {
    const el = document.getElementById(preserveFocusId);
    if (el) {
      el.focus();
      if (typeof el.setSelectionRange === 'function') {
        const len = el.value.length;
        el.setSelectionRange(len, len);
      }
    }
  }
}

appRoot.addEventListener('click', (event) => {
  const actionBtn = event.target.closest('[data-action]');
  if (actionBtn) {
    const { action, value } = actionBtn.dataset;
    if (action === 'set-year') state.year = Number(value);
    else if (action === 'set-chart-type') state.chartType = value;
    else if (action === 'set-home-metric') state.homeMetric = value;
    else if (action === 'set-econ-series') state.econSeries = value;
    else if (action === 'set-econ-breakdown') state.econBreakdown = value;
    else if (action === 'set-region') state.provinceRegion = value;
    else if (action === 'set-method-cat') state.methodCategory = value;
    render();
    return;
  }

  const sortBtn = event.target.closest('[data-sort]');
  if (sortBtn) {
    const key = sortBtn.dataset.sort;
    if (state.provinceSortBy === key) {
      state.provinceSortDir = state.provinceSortDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.provinceSortBy = key;
      state.provinceSortDir = key === 'name' || key === 'region' ? 'asc' : 'desc';
    }
    render();
    return;
  }

  const row = event.target.closest('tr[data-province-id]');
  if (row) {
    state.selectedProvinceId = row.dataset.provinceId;
    render();
  }
});

appRoot.addEventListener('input', (event) => {
  if (event.target.id === 'province-search') {
    state.provinceQuery = event.target.value;
    render('province-search');
  }
});

appRoot.addEventListener('change', (event) => {
  if (event.target.id === 'province-chart-metric') {
    state.provinceChartMetric = event.target.value;
    render();
  }
});

navToggle.addEventListener('click', () => {
  const opened = navEl.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(opened));
});

navEl.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navEl.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
});

render();
