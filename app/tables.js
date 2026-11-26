// Interactive Province Table Engine: Search, Region Filter, Multi-Column Sort & Spotlight

import { PROVINCES_2024, MACRO_SERIES, formatNum } from './data.js';

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function filterAndSortProvinces({ query = '', region = 'Semua', sortBy = 'hdi', sortDir = 'desc' }) {
  const q = query.trim().toLowerCase();
  const filtered = PROVINCES_2024.filter((p) => {
    const matchRegion = region === 'Semua' || p.region === region;
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.region.toLowerCase().includes(q);
    return matchRegion && matchQuery;
  });

  const dir = sortDir === 'asc' ? 1 : -1;
  return filtered.sort((a, b) => {
    if (sortBy === 'name' || sortBy === 'region') {
      return a[sortBy].localeCompare(b[sortBy], 'id') * dir;
    }
    return (a[sortBy] - b[sortBy]) * dir;
  });
}

export function renderProvinceSpotlight(provinceId) {
  const p = PROVINCES_2024.find((item) => item.id === provinceId) || PROVINCES_2024[0];
  const nat = MACRO_SERIES[2024];
  const hdiDiff = p.hdi - nat.hdi;
  const povDiff = p.povertyPct - nat.povertyPct;
  const tptDiff = p.tptPct - nat.unemploymentPct;

  return `
    <section class="spotlight-box" aria-label="Profil ringkas provinsi terpilih">
      <div class="spotlight-head">
        <h3>Sorotan Provinsi: ${esc(p.name)} <span class="region-tag">${esc(p.region)}</span></h3>
        <span style="font-size:0.78rem;color:#5a6977;">Perbandingan terhadap rata-rata Nasional 2024 (klik baris tabel untuk mengganti)</span>
      </div>
      <div class="spotlight-metrics">
        <div class="spotlight-item">
          <span>Penduduk (Proyeksi 2024)</span>
          <strong>${formatNum(p.populationM, 2)} jt</strong>
          <small>${formatNum((p.populationM / nat.populationM) * 100, 1)}% dari nasional</small>
        </div>
        <div class="spotlight-item">
          <span>IPM 2024</span>
          <strong>${formatNum(p.hdi, 2)}</strong>
          <small>${hdiDiff >= 0 ? '+' : ''}${formatNum(hdiDiff, 2)} poin vs Nasional (${formatNum(nat.hdi, 2)})</small>
        </div>
        <div class="spotlight-item">
          <span>Kemiskinan (Sept 2024)</span>
          <strong>${formatNum(p.povertyPct, 2)}%</strong>
          <small>${povDiff >= 0 ? '+' : ''}${formatNum(povDiff, 2)} pp vs Nasional (${formatNum(nat.povertyPct, 2)}%)</small>
        </div>
        <div class="spotlight-item">
          <span>TPT (Agustus 2024)</span>
          <strong>${formatNum(p.tptPct, 2)}%</strong>
          <small>${tptDiff >= 0 ? '+' : ''}${formatNum(tptDiff, 2)} pp vs Nasional (${formatNum(nat.unemploymentPct, 2)}%)</small>
        </div>
      </div>
    </section>
  `;
}

export function renderProvinceTable(rows, { sortBy, sortDir, selectedId }) {
  const cols = [
    { key: 'name', label: 'Provinsi', num: false },
    { key: 'region', label: 'Kepulauan', num: false },
    { key: 'populationM', label: 'Penduduk (Jt)', num: true },
    { key: 'hdi', label: 'IPM 2024', num: true },
    { key: 'povertyPct', label: 'Kemiskinan (%)', num: true },
    { key: 'tptPct', label: 'TPT (%)', num: true },
  ];

  const headerHtml = cols
    .map((c) => {
      const active = sortBy === c.key;
      const arrow = active ? (sortDir === 'asc' ? '▲' : '▼') : '⇅';
      return `<th class="${c.num ? 'num' : ''}">
        <button type="button" class="sort-btn ${active ? 'active' : ''}" data-sort="${c.key}">
          ${esc(c.label)} <span aria-hidden="true">${arrow}</span>
        </button>
      </th>`;
    })
    .join('');

  if (rows.length === 0) {
    return `<div class="panel" style="text-align:center;color:#5a6977;">Tidak ada provinsi yang cocok dengan kata kunci pencarian. Ubah filter atau kosongkan kolom pencarian.</div>`;
  }

  const maxPop = Math.max(...PROVINCES_2024.map((p) => p.populationM));
  const bodyHtml = rows
    .map((p) => {
      const popPct = (p.populationM / maxPop) * 100;
      const hdiPct = ((p.hdi - 60) / 30) * 100;
      const povPct = Math.min(100, (p.povertyPct / 22) * 100);
      const isSelected = p.id === selectedId;
      return `
        <tr data-province-id="${esc(p.id)}" class="${isSelected ? 'selected-row' : ''}">
          <td><strong>${esc(p.name)}</strong></td>
          <td><span class="region-tag">${esc(p.region)}</span></td>
          <td class="num">
            <span class="mini-bar-cell">
              <span class="mini-bar-track"><span class="mini-bar-fill" style="width:${popPct.toFixed(1)}%;background:#395570;"></span></span>
              <span>${formatNum(p.populationM, 2)}</span>
            </span>
          </td>
          <td class="num">
            <span class="mini-bar-cell">
              <span class="mini-bar-track"><span class="mini-bar-fill" style="width:${Math.max(8, hdiPct).toFixed(1)}%;background:#1a6b6a;"></span></span>
              <strong>${formatNum(p.hdi, 2)}</strong>
            </span>
          </td>
          <td class="num">
            <span class="mini-bar-cell">
              <span class="mini-bar-track"><span class="mini-bar-fill" style="width:${povPct.toFixed(1)}%;background:#b8332a;"></span></span>
              <span>${formatNum(p.povertyPct, 2)}%</span>
            </span>
          </td>
          <td class="num">${formatNum(p.tptPct, 2)}%</td>
        </tr>
      `;
    })
    .join('');

  const avgHdi = rows.reduce((s, r) => s + r.hdi, 0) / rows.length;
  const avgPov = rows.reduce((s, r) => s + r.povertyPct, 0) / rows.length;
  const sumPop = rows.reduce((s, r) => s + r.populationM, 0);

  return `
    <div class="summary-strip">
      <span>Menampilkan <strong>${rows.length}</strong> dari 20 provinsi</span>
      <span>Total penduduk terpilih: <strong>${formatNum(sumPop, 2)} juta</strong></span>
      <span>Rata-rata IPM: <strong>${formatNum(avgHdi, 2)}</strong></span>
      <span>Rata-rata Kemiskinan: <strong>${formatNum(avgPov, 2)}%</strong></span>
    </div>
    <div class="table-scroll">
      <table class="data-table">
        <thead><tr>${headerHtml}</tr></thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    </div>
  `;
}
