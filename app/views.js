// Page Renderers for All 7 Hash Routes of Statistik Indonesia

import {
  YEARS,
  MACRO_SERIES,
  ECONOMY_2024,
  DEMOGRAPHY_DATA,
  EDUCATION_DATA,
  HEALTH_DATA,
  PROVINCES_2024,
  REGIONS,
  METHODOLOGY_ITEMS,
  formatNum,
} from './data.js';
import {
  renderLineChart,
  renderBarChart,
  renderHorizontalBarChart,
  renderGroupedBarChart,
  renderDonutChart,
} from './charts.js';
import {
  filterAndSortProvinces,
  renderProvinceSpotlight,
  renderProvinceTable,
} from './tables.js';

function yearButtonsHtml(selectedYear, light = false) {
  return `<div class="segmented ${light ? 'light' : ''}" role="group" aria-label="Pilih tahun data">
    ${YEARS.map((y) => `<button type="button" data-action="set-year" data-value="${y}" class="${y === selectedYear ? 'active' : ''}">${y}</button>`).join('')}
  </div>`;
}

function chartTypeButtonsHtml(chartType) {
  return `<div class="segmented light" role="group" aria-label="Jenis grafik">
    <button type="button" data-action="set-chart-type" data-value="line" class="${chartType === 'line' ? 'active' : ''}">Garis</button>
    <button type="button" data-action="set-chart-type" data-value="bar" class="${chartType === 'bar' ? 'active' : ''}">Batang</button>
  </div>`;
}

function deltaBadge(current, previous, unit, decimals = 2, lowerIsBetter = false) {
  if (previous === undefined) return `<span class="delta-badge delta-neutral">Dasar 2020</span>`;
  const diff = current - previous;
  const sign = diff > 0 ? '+' : '';
  const good = lowerIsBetter ? diff <= 0 : diff >= 0;
  const cls = Math.abs(diff) < 0.005 ? 'delta-neutral' : good ? 'delta-up' : 'delta-warn';
  return `<span class="delta-badge ${cls}">${sign}${formatNum(diff, decimals)}${unit} YoY</span>`;
}

export function renderHomeView(state) {
  const y = state.year;
  const cur = MACRO_SERIES[y];
  const prev = MACRO_SERIES[y - 1];
  const hiIdx = YEARS.indexOf(y);

  const metricDefs = {
    gdpGrowth: {
      title: 'Pertumbuhan Ekonomi Indonesia (2020–2024)',
      subtitle: 'Laju pertumbuhan PDB kumulatif tahunan (c-to-c, %), sumber BPS',
      values: YEARS.map((yr) => MACRO_SERIES[yr].gdpGrowthPct),
      unit: '%',
      decimals: 2,
      color: '#1a6b6a',
      source: 'Sumber: BPS, Berita Resmi Statistik Pertumbuhan Ekonomi Indonesia 2020–2024',
    },
    povertyTpt: {
      title: 'Penurunan Kemiskinan & Pengangguran Terbuka (2020–2024)',
      subtitle: 'Persentase penduduk miskin (Sept/Maret) dan TPT (Agustus), sumber BPS',
      series: [
        { name: 'Penduduk Miskin (%)', values: YEARS.map((yr) => MACRO_SERIES[yr].povertyPct), color: '#b8332a' },
        { name: 'TPT Agustus (%)', values: YEARS.map((yr) => MACRO_SERIES[yr].unemploymentPct), color: '#1a6b6a' },
      ],
      values: YEARS.map((yr) => MACRO_SERIES[yr].povertyPct),
      unit: '%',
      decimals: 2,
      color: '#b8332a',
      source: 'Sumber: BPS, Profil Kemiskinan & Sakernas Agustus 2020–2024',
    },
    inflation: {
      title: 'Inflasi Tahunan IHK Indonesia (2020–2024)',
      subtitle: 'Perubahan Indeks Harga Konsumen tahunan (YoY, %), sumber BPS',
      values: YEARS.map((yr) => MACRO_SERIES[yr].inflationPct),
      unit: '%',
      decimals: 2,
      color: '#b87c18',
      source: 'Sumber: BPS, Berita Resmi Statistik Perkembangan IHK 2020–2024',
    },
    hdi: {
      title: 'Indeks Pembangunan Manusia (IPM) Indonesia (2020–2024)',
      subtitle: 'Capaian komposit kesehatan, pendidikan, dan standar hidup layak, sumber BPS',
      values: YEARS.map((yr) => MACRO_SERIES[yr].hdi),
      unit: '',
      decimals: 2,
      color: '#395570',
      source: 'Sumber: BPS, Berita Resmi Statistik IPM 2020–2024 (2023–2024 basis UHH LF SP2020)',
    },
  };

  const activeMetric = metricDefs[state.homeMetric] || metricDefs.gdpGrowth;
  let mainChartHtml = '';
  if (state.chartType === 'bar') {
    mainChartHtml = renderBarChart({
      values: activeMetric.values,
      labels: YEARS,
      color: activeMetric.color,
      highlightIndex: hiIdx,
      unit: activeMetric.unit,
      decimals: activeMetric.decimals,
      ariaLabel: activeMetric.title,
    });
  } else {
    const series = activeMetric.series || [{ name: activeMetric.title, values: activeMetric.values, color: activeMetric.color }];
    mainChartHtml = renderLineChart({
      series,
      labels: YEARS,
      unit: activeMetric.unit,
      decimals: activeMetric.decimals,
      highlightIndex: hiIdx,
    });
  }

  const sectorDonut = renderDonutChart({
    slices: ECONOMY_2024.sectors.map((s) => ({ label: s.label, value: s.share, color: s.color })),
    centerValue: 'Rp22.139 T',
    centerLabel: 'PDB ADHB 2024',
    size: 176,
    ariaLabel: 'Struktur PDB Indonesia 2024 menurut lapangan usaha',
  });

  return `
    <section class="hero-band">
      <div>
        <span class="hero-kicker">Ikhtisar Statistik Nasional • Edisi ${y}</span>
        <h1>Potret Makro &amp; Sosial Indonesia</h1>
        <p class="hero-lead">Indikator resmi kependudukan, ekonomi, kesejahteraan, dan pembangunan manusia dari Badan Pusat Statistik (BPS) dalam satu dasbor interaktif.</p>
      </div>
      <div class="hero-controls">
        <span class="control-caption">Pilih Tahun Acuan</span>
        ${yearButtonsHtml(y, false)}
      </div>
    </section>

    <section class="kpi-grid" aria-label="Indikator utama nasional tahun ${y}">
      <article class="kpi-card accent-slate">
        <div class="kpi-label">Jumlah Penduduk</div>
        <div class="kpi-value">${formatNum(cur.populationM, 2)} jt</div>
        <div class="kpi-meta">${deltaBadge(cur.populationM, prev?.populationM, ' jt', 2)}</div>
        <div class="kpi-source">${cur.populationSource}</div>
      </article>
      <article class="kpi-card accent-crimson">
        <div class="kpi-label">PDB Nominal (ADHB)</div>
        <div class="kpi-value">Rp${formatNum(cur.gdpTrillionRp, 0)} T</div>
        <div class="kpi-meta">${deltaBadge(cur.gdpPerCapitaM, prev?.gdpPerCapitaM, ' jt/kap', 1)}</div>
        <div class="kpi-source">Per kapita Rp${formatNum(cur.gdpPerCapitaM, 1)} jt • ${cur.gdpSource}</div>
      </article>
      <article class="kpi-card accent-teal">
        <div class="kpi-label">Pertumbuhan Ekonomi</div>
        <div class="kpi-value">${formatNum(cur.gdpGrowthPct, 2)}%</div>
        <div class="kpi-meta">${deltaBadge(cur.gdpGrowthPct, prev?.gdpGrowthPct, ' pp', 2)}</div>
        <div class="kpi-source">${cur.gdpSource}</div>
      </article>
      <article class="kpi-card accent-ochre">
        <div class="kpi-label">Inflasi Tahunan</div>
        <div class="kpi-value">${formatNum(cur.inflationPct, 2)}%</div>
        <div class="kpi-meta">${deltaBadge(cur.inflationPct, prev?.inflationPct, ' pp', 2, true)}</div>
        <div class="kpi-source">${cur.inflationSource}</div>
      </article>
      <article class="kpi-card accent-crimson">
        <div class="kpi-label">Tingkat Kemiskinan</div>
        <div class="kpi-value">${formatNum(cur.povertyPct, 2)}%</div>
        <div class="kpi-meta">${deltaBadge(cur.povertyPct, prev?.povertyPct, ' pp', 2, true)}</div>
        <div class="kpi-source">${formatNum(cur.povertyM, 2)} jt jiwa • ${cur.povertySource}</div>
      </article>
      <article class="kpi-card accent-teal">
        <div class="kpi-label">Indeks IPM</div>
        <div class="kpi-value">${formatNum(cur.hdi, 2)}</div>
        <div class="kpi-meta">${deltaBadge(cur.hdi, prev?.hdi, ' poin', 2)}</div>
        <div class="kpi-source">TPT ${formatNum(cur.unemploymentPct, 2)}% • ${cur.hdiSource}</div>
      </article>
    </section>

    <section class="dashboard-grid">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>${activeMetric.title}</h2>
            <p class="panel-subtitle">${activeMetric.subtitle}</p>
          </div>
          <div class="panel-tools">
            ${chartTypeButtonsHtml(state.chartType)}
          </div>
        </div>
        <div class="pill-bar" style="margin-bottom:0.75rem;">
          <button type="button" class="pill-btn ${state.homeMetric === 'gdpGrowth' ? 'active' : ''}" data-action="set-home-metric" data-value="gdpGrowth">Pertumbuhan PDB</button>
          <button type="button" class="pill-btn ${state.homeMetric === 'povertyTpt' ? 'active' : ''}" data-action="set-home-metric" data-value="povertyTpt">Kemiskinan &amp; TPT</button>
          <button type="button" class="pill-btn ${state.homeMetric === 'inflation' ? 'active' : ''}" data-action="set-home-metric" data-value="inflation">Inflasi YoY</button>
          <button type="button" class="pill-btn ${state.homeMetric === 'hdi' ? 'active' : ''}" data-action="set-home-metric" data-value="hdi">Tren IPM</button>
        </div>
        ${mainChartHtml}
        <div class="panel-foot">
          <span>${activeMetric.source}</span>
          <span>Tahun sorotan: <strong>${y}</strong></span>
        </div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Struktur PDB 2024 (Lapangan Usaha)</h2>
            <p class="panel-subtitle">Kontribusi 5 sektor utama mencapai 63,90% dari PDB nasional</p>
          </div>
        </div>
        ${sectorDonut}
        <div class="panel-foot">
          <span>BPS, BRS Pertumbuhan Ekonomi 2024</span>
          <a href="#/ekonomi" style="color:#b8332a;font-weight:700;text-decoration:none;">Rincian Ekonomi &rarr;</a>
        </div>
      </article>
    </section>

    <section class="topic-grid" aria-label="Jelajahi bidang statistik">
      <a class="topic-card" href="#/penduduk">
        <div>
          <h3>Penduduk &amp; Demografi</h3>
          <p>281,60 juta jiwa (2024), 70,72% usia produktif, dan sebaran 10 provinsi terbesar.</p>
        </div>
        <span class="topic-cta">Buka Data Penduduk &rarr;</span>
      </a>
      <a class="topic-card" href="#/pendidikan">
        <div>
          <h3>Pendidikan Nasional</h3>
          <p>HLS 13,21 tahun, melek huruf 96,67%, serta disparitas akses perguruan tinggi.</p>
        </div>
        <span class="topic-cta">Buka Data Pendidikan &rarr;</span>
      </a>
      <a class="topic-card" href="#/kesehatan">
        <div>
          <h3>Kesehatan &amp; Sanitasi</h3>
          <p>UHH 74,15 tahun, cakupan JKN 75,48%, imunisasi balita, dan air minum layak 92,64%.</p>
        </div>
        <span class="topic-cta">Buka Data Kesehatan &rarr;</span>
      </a>
      <a class="topic-card" href="#/provinsi">
        <div>
          <h3>Perbandingan 20 Provinsi</h3>
          <p>Tabel interaktif IPM, kemiskinan, TPT, dan penduduk dengan filter kepulauan.</p>
        </div>
        <span class="topic-cta">Buka Tabel Provinsi &rarr;</span>
      </a>
    </section>
  `;
}

export function renderPendudukView(state) {
  const y = state.year;
  const cur = MACRO_SERIES[y];
  const hiIdx = YEARS.indexOf(y);
  const popVals = YEARS.map((yr) => MACRO_SERIES[yr].populationM);

  const trendChart = state.chartType === 'bar'
    ? renderBarChart({ values: popVals, labels: YEARS, color: '#395570', highlightIndex: hiIdx, unit: ' jt', decimals: 2, ariaLabel: 'Tren jumlah penduduk Indonesia 2020-2024' })
    : renderLineChart({ series: [{ name: 'Penduduk (juta jiwa)', values: popVals, color: '#395570' }], labels: YEARS, unit: ' jt', decimals: 2, highlightIndex: hiIdx });

  const ageDonut = renderDonutChart({
    slices: [
      { label: 'Usia Produktif (15–64 thn)', value: DEMOGRAPHY_DATA.productiveAgePct, color: '#1a6b6a' },
      { label: 'Usia Non-Produktif (0–14 & 65+)', value: DEMOGRAPHY_DATA.nonProductivePct, color: '#d49a3a' },
    ],
    centerValue: '70,72%',
    centerLabel: 'Usia Produktif',
    ariaLabel: 'Proporsi penduduk usia produktif Indonesia',
  });

  const top10Chart = renderHorizontalBarChart({
    items: DEMOGRAPHY_DATA.top10Provinces2024.map((d, i) => ({
      label: d.label,
      value: d.value,
      color: i < 3 ? '#b8332a' : '#395570',
      bold: i < 3,
    })),
    unit: ' jt',
    decimals: 2,
    labelWidth: 148,
    ariaLabel: '10 provinsi dengan jumlah penduduk terbesar 2024',
  });

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Bidang Kependudukan</span>
        <h1>Demografi &amp; Persebaran Penduduk Indonesia</h1>
        <p>Perkembangan jumlah penduduk dari Sensus Penduduk 2020 hingga Proyeksi Penduduk pertengahan tahun 2024 serta struktur bonus demografi.</p>
      </div>
      ${yearButtonsHtml(y, true)}
    </div>

    <section class="kpi-grid cols-4">
      <article class="kpi-card accent-slate">
        <div class="kpi-label">Penduduk Tahun ${y}</div>
        <div class="kpi-value">${formatNum(cur.populationM, 2)} jt</div>
        <div class="kpi-source">${cur.populationSource}</div>
      </article>
      <article class="kpi-card accent-teal">
        <div class="kpi-label">Sensus Penduduk 2020</div>
        <div class="kpi-value">${formatNum(DEMOGRAPHY_DATA.census2020M, 2)} jt</div>
        <div class="kpi-source">${DEMOGRAPHY_DATA.sourceCensus}</div>
      </article>
      <article class="kpi-card accent-crimson">
        <div class="kpi-label">Usia Produktif (15–64)</div>
        <div class="kpi-value">${formatNum(DEMOGRAPHY_DATA.productiveAgePct, 2)}%</div>
        <div class="kpi-source">Era bonus demografi • SP2020 BPS</div>
      </article>
      <article class="kpi-card accent-ochre">
        <div class="kpi-label">Rasio Jenis Kelamin</div>
        <div class="kpi-value">${formatNum(DEMOGRAPHY_DATA.sexRatio2020, 2)}</div>
        <div class="kpi-source">102 laki-laki per 100 perempuan • SP2020</div>
      </article>
    </section>

    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Pertumbuhan Populasi 2020–2024 (Juta Jiwa)</h2>
            <p class="panel-subtitle">Bertambah ${formatNum(DEMOGRAPHY_DATA.netAddition2020_2024M, 2)} juta jiwa (+4,21%) dalam empat tahun</p>
          </div>
          ${chartTypeButtonsHtml(state.chartType)}
        </div>
        ${trendChart}
        <div class="panel-foot"><span>${DEMOGRAPHY_DATA.sourceProjection}</span></div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Struktur Usia &amp; Bonus Demografi</h2>
            <p class="panel-subtitle">Dominasi kelompok usia kerja menopang angkatan kerja nasional</p>
          </div>
        </div>
        ${ageDonut}
        <ul class="insight-list" style="margin-top:0.85rem;">
          <li><strong>Konsentrasi Pulau Jawa:</strong> Tiga provinsi teratas (Jawa Barat, Jawa Timur, Jawa Tengah) dihuni 130,05 juta jiwa atau 46,2% penduduk nasional (2024).</li>
          <li><strong>TPT Menurun di Era Bonus Demografi:</strong> Tingkat Pengangguran Terbuka turun dari 7,07% (2020) menjadi 4,91% pada Agustus 2024 (BPS Sakernas).</li>
        </ul>
      </article>
    </section>

    <article class="panel">
      <div class="panel-head">
        <div>
          <h2>10 Provinsi dengan Penduduk Terbesar (Proyeksi Juni 2024)</h2>
          <p class="panel-subtitle">Satuan dalam juta jiwa berdasarkan proyeksi penduduk hasil SP2020</p>
        </div>
        <a href="#/provinsi" style="color:#b8332a;font-weight:700;font-size:0.84rem;text-decoration:none;">Bandingkan 20 Provinsi &rarr;</a>
      </div>
      ${top10Chart}
      <div class="panel-foot"><span>${DEMOGRAPHY_DATA.sourceProjection}</span></div>
    </article>
  `;
}

export function renderEkonomiView(state) {
  const y = state.year;
  const cur = MACRO_SERIES[y];
  const prev = MACRO_SERIES[y - 1];
  const hiIdx = YEARS.indexOf(y);

  const macroMap = {
    growth: {
      title: 'Pertumbuhan Ekonomi c-to-c (2020–2024)',
      values: YEARS.map((yr) => MACRO_SERIES[yr].gdpGrowthPct),
      unit: '%',
      decimals: 2,
      color: '#1a6b6a',
    },
    nominal: {
      title: 'PDB Atas Dasar Harga Berlaku (Rp Triliun, 2020–2024)',
      values: YEARS.map((yr) => MACRO_SERIES[yr].gdpTrillionRp),
      unit: ' T',
      decimals: 0,
      color: '#395570',
    },
    inflation: {
      title: 'Inflasi Tahunan IHK YoY (%, 2020–2024)',
      values: YEARS.map((yr) => MACRO_SERIES[yr].inflationPct),
      unit: '%',
      decimals: 2,
      color: '#b87c18',
    },
  };
  const chosen = macroMap[state.econSeries] || macroMap.growth;

  const macroChart = state.chartType === 'bar'
    ? renderBarChart({ values: chosen.values, labels: YEARS, color: chosen.color, highlightIndex: hiIdx, unit: chosen.unit, decimals: chosen.decimals, ariaLabel: chosen.title })
    : renderLineChart({ series: [{ name: chosen.title, values: chosen.values, color: chosen.color }], labels: YEARS, unit: chosen.unit, decimals: chosen.decimals, highlightIndex: hiIdx });

  const breakdownItems = state.econBreakdown === 'expenditure'
    ? ECONOMY_2024.expenditure.map((e) => ({ label: e.label, value: e.share, color: e.color, bold: e.share > 25 }))
    : ECONOMY_2024.sectors.map((s) => ({ label: s.label, value: s.share, color: s.color, bold: s.share > 15 }));

  const breakdownChart = renderHorizontalBarChart({
    items: breakdownItems,
    unit: '%',
    decimals: 2,
    labelWidth: 176,
    ariaLabel: 'Distribusi PDB Indonesia 2024',
  });

  const regionalChart = renderHorizontalBarChart({
    items: ECONOMY_2024.regionalGrowth2024.map((r) => ({ ...r, bold: r.label.includes('Nasional') })),
    unit: '%',
    decimals: 2,
    labelWidth: 164,
    referenceValue: 5.03,
    referenceLabel: 'Nasional',
    ariaLabel: 'Pertumbuhan ekonomi regional Indonesia 2024',
  });

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Bidang Makroekonomi</span>
        <h1>Perekonomian, Struktur PDB &amp; Inflasi Nasional</h1>
        <p>Kinerja Produk Domestik Bruto (PDB), inflasi IHK, struktur sektoral dan pengeluaran, serta ketimpangan pengeluaran (Rasio Gini) dari BPS.</p>
      </div>
      ${yearButtonsHtml(y, true)}
    </div>

    <section class="kpi-grid cols-4">
      <article class="kpi-card accent-crimson">
        <div class="kpi-label">PDB ADHB (${y})</div>
        <div class="kpi-value">Rp${formatNum(cur.gdpTrillionRp, 1)} T</div>
        <div class="kpi-meta">${deltaBadge(cur.gdpTrillionRp, prev?.gdpTrillionRp, ' T', 1)}</div>
        <div class="kpi-source">${cur.gdpSource}</div>
      </article>
      <article class="kpi-card accent-teal">
        <div class="kpi-label">Pertumbuhan PDB (${y})</div>
        <div class="kpi-value">${formatNum(cur.gdpGrowthPct, 2)}%</div>
        <div class="kpi-meta">${deltaBadge(cur.gdpGrowthPct, prev?.gdpGrowthPct, ' pp', 2)}</div>
        <div class="kpi-source">Kumulatif c-to-c • ${cur.gdpSource}</div>
      </article>
      <article class="kpi-card accent-slate">
        <div class="kpi-label">PDB per Kapita (${y})</div>
        <div class="kpi-value">Rp${formatNum(cur.gdpPerCapitaM, 1)} jt</div>
        <div class="kpi-meta">${deltaBadge(cur.gdpPerCapitaM, prev?.gdpPerCapitaM, ' jt', 1)}</div>
        <div class="kpi-source">ADHB • ${cur.gdpSource}</div>
      </article>
      <article class="kpi-card accent-ochre">
        <div class="kpi-label">Inflasi YoY (${y})</div>
        <div class="kpi-value">${formatNum(cur.inflationPct, 2)}%</div>
        <div class="kpi-meta">${deltaBadge(cur.inflationPct, prev?.inflationPct, ' pp', 2, true)}</div>
        <div class="kpi-source">Rasio Gini Sept 2024: ${formatNum(ECONOMY_2024.giniSept2024.national, 3)} • BPS</div>
      </article>
    </section>

    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>${chosen.title}</h2>
            <p class="panel-subtitle">Pilih seri indikator makro dan ganti tampilan garis atau batang</p>
          </div>
          ${chartTypeButtonsHtml(state.chartType)}
        </div>
        <div class="pill-bar" style="margin-bottom:0.75rem;">
          <button type="button" class="pill-btn ${state.econSeries === 'growth' ? 'active' : ''}" data-action="set-econ-series" data-value="growth">Pertumbuhan (%)</button>
          <button type="button" class="pill-btn ${state.econSeries === 'nominal' ? 'active' : ''}" data-action="set-econ-series" data-value="nominal">PDB Nominal (Rp T)</button>
          <button type="button" class="pill-btn ${state.econSeries === 'inflation' ? 'active' : ''}" data-action="set-econ-series" data-value="inflation">Inflasi YoY (%)</button>
        </div>
        ${macroChart}
        <div class="panel-foot"><span>${ECONOMY_2024.source}</span></div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Struktur PDB 2024 (${state.econBreakdown === 'expenditure' ? 'Pengeluaran' : 'Lapangan Usaha'})</h2>
            <p class="panel-subtitle">Distribusi persentase PDB Atas Dasar Harga Berlaku 2024</p>
          </div>
          <div class="segmented light">
            <button type="button" data-action="set-econ-breakdown" data-value="sectors" class="${state.econBreakdown === 'sectors' ? 'active' : ''}">Lapangan Usaha</button>
            <button type="button" data-action="set-econ-breakdown" data-value="expenditure" class="${state.econBreakdown === 'expenditure' ? 'active' : ''}">Pengeluaran</button>
          </div>
        </div>
        ${breakdownChart}
        <div class="panel-foot">
          <span>${state.econBreakdown === 'expenditure' ? 'Konsumsi RT tumbuh 4,94%; PMTB 4,61%; Ekspor 6,51%' : 'Industri Pengolahan tumbuh 4,43%; Perdagangan 4,86%'}</span>
          <span>BPS, 2024</span>
        </div>
      </article>
    </section>

    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Pertumbuhan Ekonomi Regional &amp; Provinsi Utama 2024</h2>
            <p class="panel-subtitle">Pertumbuhan PDRB c-to-c (%) dibandingkan rata-rata nasional 5,03%</p>
          </div>
        </div>
        ${regionalChart}
        <div class="panel-foot"><span>${ECONOMY_2024.source}</span></div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Ketimpangan Pengeluaran (Rasio Gini Sept 2024)</h2>
            <p class="panel-subtitle">Perbandingan perkotaan, perdesaan, dan tren 2023–2024</p>
          </div>
        </div>
        ${renderHorizontalBarChart({
          items: [
            { label: 'Perkotaan (Sept 2024)', value: ECONOMY_2024.giniSept2024.urban, color: '#b8332a', bold: true },
            { label: 'Nasional (Sept 2023)', value: ECONOMY_2024.giniSept2024.sept2023, color: '#8d99a6' },
            { label: 'Nasional (Sept 2024)', value: ECONOMY_2024.giniSept2024.national, color: '#12212e', bold: true },
            { label: 'Nasional (Maret 2024)', value: ECONOMY_2024.giniSept2024.march2024, color: '#395570' },
            { label: 'Perdesaan (Sept 2024)', value: ECONOMY_2024.giniSept2024.rural, color: '#1a6b6a', bold: true },
          ],
          unit: '',
          decimals: 3,
          labelWidth: 168,
          ariaLabel: 'Rasio Gini Indonesia September 2024',
        })}
        <div class="panel-foot"><span>${ECONOMY_2024.giniSept2024.source}</span></div>
      </article>
    </section>
  `;
}

export function renderPendidikanView(state) {
  const hlsVals = YEARS.map((yr) => MACRO_SERIES[yr].hls);
  const rlsVals = YEARS.map((yr) => MACRO_SERIES[yr].rls);
  const hiIdx = YEARS.indexOf(state.year);

  const eduTrend = state.chartType === 'bar'
    ? renderBarChart({ values: hlsVals, labels: YEARS, color: '#1a6b6a', highlightIndex: hiIdx, unit: ' thn', decimals: 2, ariaLabel: 'Harapan Lama Sekolah 2020-2024' })
    : renderLineChart({
        series: [
          { name: 'Harapan Lama Sekolah (HLS, tahun)', values: hlsVals, color: '#1a6b6a' },
          { name: 'Rata-rata Lama Sekolah IPM 25+ (RLS, tahun)', values: rlsVals, color: '#b8332a' },
        ],
        labels: YEARS,
        unit: '',
        decimals: 2,
        highlightIndex: hiIdx,
      });

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Bidang Pendidikan</span>
        <h1>Capaian Pendidikan, Literasi &amp; Pemerataan Akses</h1>
        <p>Indikator lama sekolah, angka melek huruf, partisipasi murni dan kasar lintas jenjang berdasarkan Susenas Maret 2024 dan BRS IPM 2024.</p>
      </div>
      ${chartTypeButtonsHtml(state.chartType)}
    </div>

    <section class="kpi-grid cols-4">
      <article class="kpi-card accent-teal">
        <div class="kpi-label">Harapan Lama Sekolah (2024)</div>
        <div class="kpi-value">${formatNum(EDUCATION_DATA.hls2024, 2)} thn</div>
        <div class="kpi-source">Tertinggi: ${EDUCATION_DATA.hlsTopProvince.name} (${formatNum(EDUCATION_DATA.hlsTopProvince.value, 2)} thn) • BPS 2024</div>
      </article>
      <article class="kpi-card accent-crimson">
        <div class="kpi-label">Rata-rata Lama Sekolah</div>
        <div class="kpi-value">${formatNum(EDUCATION_DATA.rlsIpm2024, 2)} thn</div>
        <div class="kpi-source">Komponen IPM (25+); Susenas 15+: ${formatNum(EDUCATION_DATA.rlsSusenas15Plus2024, 2)} thn • BPS 2024</div>
      </article>
      <article class="kpi-card accent-slate">
        <div class="kpi-label">Angka Melek Huruf (15+)</div>
        <div class="kpi-value">${formatNum(EDUCATION_DATA.literacy2024.total, 2)}%</div>
        <div class="kpi-source">Laki-laki ${formatNum(EDUCATION_DATA.literacy2024.male, 2)}% • Perempuan ${formatNum(EDUCATION_DATA.literacy2024.female, 2)}%</div>
      </article>
      <article class="kpi-card accent-ochre">
        <div class="kpi-label">APK Perguruan Tinggi</div>
        <div class="kpi-value">${formatNum(32.0, 2)}%</div>
        <div class="kpi-source">Kelompok usia 19–23 tahun • Susenas Maret 2024</div>
      </article>
    </section>

    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Tren Harapan &amp; Rata-rata Lama Sekolah (2020–2024)</h2>
            <p class="panel-subtitle">Peningkatan berkelanjutan komponen pengetahuan dalam IPM Indonesia</p>
          </div>
        </div>
        ${eduTrend}
        <div class="panel-foot"><span>${EDUCATION_DATA.source}</span></div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Partisipasi Sekolah Menurut Jenjang (2024)</h2>
            <p class="panel-subtitle">Angka Partisipasi Murni (APM) dan Kasar (APK) nasional (%)</p>
          </div>
        </div>
        ${renderHorizontalBarChart({
          items: EDUCATION_DATA.participation2024,
          unit: '%',
          decimals: 2,
          labelWidth: 204,
          ariaLabel: 'Partisipasi sekolah menurut jenjang 2024',
        })}
        <div class="panel-foot"><span>Sumber: BPS, Statistik Pendidikan 2024 (Susenas Maret 2024)</span></div>
      </article>
    </section>

    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Disparitas Akses Perguruan Tinggi (Kuintil Ekonomi 2024)</h2>
            <p class="panel-subtitle">APK Perguruan Tinggi rumah tangga 20% teratas hampir 3 kali lipat 20% terbawah</p>
          </div>
        </div>
        ${renderHorizontalBarChart({
          items: EDUCATION_DATA.higherEdEquity2024,
          unit: '%',
          decimals: 2,
          labelWidth: 185,
          ariaLabel: 'Disparitas APK Perguruan Tinggi 2024',
        })}
        <div class="panel-foot"><span>Sumber: BPS, Statistik Pendidikan 2024</span></div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Tren Angka Melek Huruf Usia 15+ (2021–2024)</h2>
            <p class="panel-subtitle">Persentase penduduk usia 15 tahun ke atas yang dapat membaca dan menulis</p>
          </div>
        </div>
        ${renderLineChart({
          series: [{ name: 'Melek Huruf 15+ (%)', values: EDUCATION_DATA.literacy2024.series.map((d) => d.value), color: '#395570' }],
          labels: EDUCATION_DATA.literacy2024.series.map((d) => d.year),
          unit: '%',
          decimals: 2,
          minVal: 95.5,
          maxVal: 97.2,
        })}
        <div class="panel-foot"><span>Sumber: BPS, Susenas 2021–2024</span></div>
      </article>
    </section>
  `;
}

export function renderKesehatanView(state) {
  const uhhVals = YEARS.map((yr) => MACRO_SERIES[yr].uhh);
  const hiIdx = YEARS.indexOf(state.year);

  const uhhChart = state.chartType === 'bar'
    ? renderBarChart({ values: uhhVals, labels: YEARS, color: '#1a6b6a', highlightIndex: hiIdx, unit: ' thn', decimals: 2, ariaLabel: 'Umur Harapan Hidup Indonesia 2020-2024' })
    : renderLineChart({
        series: [{ name: 'Umur Harapan Hidup (tahun)', values: uhhVals, color: '#1a6b6a' }],
        labels: YEARS,
        unit: ' thn',
        decimals: 2,
        highlightIndex: hiIdx,
        minVal: 73.0,
        maxVal: 74.6,
      });

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Bidang Kesehatan &amp; Lingkungan</span>
        <h1>Umur Harapan Hidup, JKN, Imunisasi &amp; Sanitasi</h1>
        <p>Indikator kesehatan masyarakat dan akses infrastruktur dasar rumah tangga bersumber dari Indikator Kesejahteraan Rakyat BPS 2024.</p>
      </div>
      ${chartTypeButtonsHtml(state.chartType)}
    </div>

    <section class="kpi-grid cols-4">
      <article class="kpi-card accent-teal">
        <div class="kpi-label">Umur Harapan Hidup (2024)</div>
        <div class="kpi-value">${formatNum(HEALTH_DATA.uhh2024, 2)} thn</div>
        <div class="kpi-source">Naik dari 73,37 thn (2020) • BPS IPM 2024</div>
      </article>
      <article class="kpi-card accent-slate">
        <div class="kpi-label">Kepemilikan Jaminan Kesehatan</div>
        <div class="kpi-value">${formatNum(75.48, 2)}%</div>
        <div class="kpi-source">Naik dari 68,36% (2021) • BPS Kesra 2024</div>
      </article>
      <article class="kpi-card accent-ochre">
        <div class="kpi-label">Akses Air Minum Layak</div>
        <div class="kpi-value">${formatNum(HEALTH_DATA.waterAccess.national2024, 2)}%</div>
        <div class="kpi-source">Kota ${formatNum(HEALTH_DATA.waterAccess.urban2024, 2)}% • Desa ${formatNum(HEALTH_DATA.waterAccess.rural2024, 2)}%</div>
      </article>
      <article class="kpi-card accent-crimson">
        <div class="kpi-label">Akses Sanitasi Layak</div>
        <div class="kpi-value">${formatNum(HEALTH_DATA.sanitationAccess.national2024, 2)}%</div>
        <div class="kpi-source">Persalinan nakes ${formatNum(HEALTH_DATA.skilledBirth2024, 2)}% • BPS 2024</div>
      </article>
    </section>

    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Umur Harapan Hidup Saat Lahir (2020–2024)</h2>
            <p class="panel-subtitle">Rata-rata perkiraan lama hidup bayi yang lahir pada tahun tertentu (tahun)</p>
          </div>
        </div>
        ${uhhChart}
        <div class="panel-foot"><span>Sumber: BPS, Berita Resmi Statistik IPM 2020–2024</span></div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Capaian Imunisasi Dasar Balita (2023 vs 2024)</h2>
            <p class="panel-subtitle">Persentase balita penerima imunisasi BCG, Polio, DPT, dan Campak (%)</p>
          </div>
        </div>
        ${renderGroupedBarChart({
          groups: HEALTH_DATA.immunization.map((im) => ({ label: im.label, values: [im.y2023, im.y2024] })),
          seriesNames: ['Tahun 2023 (%)', 'Tahun 2024 (%)'],
          colors: ['#95a3b0', '#1a6b6a'],
          ariaLabel: 'Perbandingan imunisasi balita 2023 dan 2024',
        })}
        <div class="panel-foot"><span>${HEALTH_DATA.source}</span></div>
      </article>
    </section>

    <section class="two-col">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Cakupan Jaminan Kesehatan Nasional / Asuransi (2021–2024)</h2>
            <p class="panel-subtitle">Persentase penduduk yang memiliki perlindungan jaminan kesehatan (%)</p>
          </div>
        </div>
        ${renderLineChart({
          series: [{ name: 'Kepemilikan Jaminan Kesehatan (%)', values: HEALTH_DATA.jknSeries.map((d) => d.value), color: '#b8332a' }],
          labels: HEALTH_DATA.jknSeries.map((d) => d.year),
          unit: '%',
          decimals: 2,
          minVal: 66,
          maxVal: 78,
        })}
        <div class="panel-foot"><span>Sumber: BPS, Indikator Kesejahteraan Rakyat 2024</span></div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2>Akses Air Minum &amp; Sanitasi Layak (2022–2024)</h2>
            <p class="panel-subtitle">Persentase rumah tangga nasional dengan fasilitas layak (%)</p>
          </div>
        </div>
        ${renderLineChart({
          series: [
            { name: 'Air Minum Layak (%)', values: HEALTH_DATA.waterAccess.series.map((d) => d.value), color: '#1a6b6a' },
            { name: 'Sanitasi Layak (%)', values: HEALTH_DATA.sanitationAccess.series.map((d) => d.value), color: '#b87c18' },
          ],
          labels: HEALTH_DATA.waterAccess.series.map((d) => d.year),
          unit: '%',
          decimals: 2,
          minVal: 78,
          maxVal: 96,
        })}
        <div class="panel-foot"><span>Sumber: BPS, Indikator Kesejahteraan Rakyat 2022–2024</span></div>
      </article>
    </section>
  `;
}

export function renderProvinsiView(state) {
  const rows = filterAndSortProvinces({
    query: state.provinceQuery,
    region: state.provinceRegion,
    sortBy: state.provinceSortBy,
    sortDir: state.provinceSortDir,
  });

  const metricMeta = {
    hdi: { label: 'Indeks Pembangunan Manusia (IPM 2024)', unit: '', ref: MACRO_SERIES[2024].hdi, color: '#1a6b6a' },
    povertyPct: { label: 'Persentase Penduduk Miskin (Sept 2024)', unit: '%', ref: MACRO_SERIES[2024].povertyPct, color: '#b8332a' },
    tptPct: { label: 'Tingkat Pengangguran Terbuka (Agustus 2024)', unit: '%', ref: MACRO_SERIES[2024].unemploymentPct, color: '#b87c18' },
    populationM: { label: 'Jumlah Penduduk Proyeksi 2024 (Juta)', unit: ' jt', ref: null, color: '#395570' },
  };
  const activeMeta = metricMeta[state.provinceChartMetric] || metricMeta.hdi;
  const chartRows = rows.slice(0, 10);

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Eksplorasi Wilayah</span>
        <h1>Perbandingan Statistik Antarprovinsi (2024)</h1>
        <p>20 provinsi utama mewakili 6 kepulauan Indonesia: cari nama provinsi, saring berdasarkan kepulauan, urutkan setiap kolom, dan klik baris untuk membandingkan dengan angka nasional.</p>
      </div>
    </div>

    ${renderProvinceSpotlight(state.selectedProvinceId)}

    <article class="panel" style="margin-bottom:1.15rem;">
      <div class="table-toolbar">
        <div class="pill-bar" role="group" aria-label="Filter kepulauan">
          ${REGIONS.map((r) => `<button type="button" class="pill-btn ${state.provinceRegion === r ? 'active' : ''}" data-action="set-region" data-value="${r}">${r}</button>`).join('')}
        </div>
        <input
          type="search"
          id="province-search"
          class="search-input"
          placeholder="Cari provinsi atau kepulauan..."
          value="${state.provinceQuery.replace(/"/g, '&quot;')}"
          aria-label="Cari provinsi"
        >
      </div>

      ${renderProvinceTable(rows, {
        sortBy: state.provinceSortBy,
        sortDir: state.provinceSortDir,
        selectedId: state.selectedProvinceId,
      })}

      <div class="panel-foot">
        <span>Sumber: BPS — Proyeksi Penduduk 2024, BRS IPM 2024, Profil Kemiskinan Sept 2024, dan Sakernas Agustus 2024</span>
        <span>Nasional 2024: IPM 75,02 • Kemiskinan 8,57% • TPT 4,91%</span>
      </div>
    </article>

    <article class="panel">
      <div class="panel-head">
        <div>
          <h2>Grafik Perbandingan: ${activeMeta.label}</h2>
          <p class="panel-subtitle">Menampilkan hingga 10 provinsi teratas sesuai filter &amp; urutan aktif (${state.provinceRegion})</p>
        </div>
        <select class="select-input" id="province-chart-metric" aria-label="Pilih indikator grafik provinsi">
          <option value="hdi" ${state.provinceChartMetric === 'hdi' ? 'selected' : ''}>IPM 2024</option>
          <option value="povertyPct" ${state.provinceChartMetric === 'povertyPct' ? 'selected' : ''}>Kemiskinan Sept 2024 (%)</option>
          <option value="tptPct" ${state.provinceChartMetric === 'tptPct' ? 'selected' : ''}>TPT Agustus 2024 (%)</option>
          <option value="populationM" ${state.provinceChartMetric === 'populationM' ? 'selected' : ''}>Penduduk 2024 (Juta)</option>
        </select>
      </div>
      ${
        chartRows.length > 0
          ? renderHorizontalBarChart({
              items: chartRows.map((p) => ({
                label: p.name,
                value: p[state.provinceChartMetric],
                color: p.id === state.selectedProvinceId ? '#12212e' : activeMeta.color,
                bold: p.id === state.selectedProvinceId,
              })),
              unit: activeMeta.unit,
              decimals: 2,
              labelWidth: 162,
              referenceValue: activeMeta.ref,
              referenceLabel: 'Nasional',
              ariaLabel: activeMeta.label,
            })
          : '<p style="color:#5a6977;">Tidak ada data untuk divisualisasikan pada filter saat ini.</p>'
      }
      <div class="panel-foot"><span>Garis putus-putus menandakan capaian rata-rata nasional Indonesia 2024 (BPS).</span></div>
    </article>
  `;
}

export function renderMetodologiView(state) {
  const categories = ['Semua', ...new Set(METHODOLOGY_ITEMS.map((m) => m.category))];
  const visible = state.methodCategory === 'Semua'
    ? METHODOLOGY_ITEMS
    : METHODOLOGY_ITEMS.filter((m) => m.category === state.methodCategory);

  return `
    <div class="page-header">
      <div>
        <span class="eyebrow">Transparansi &amp; Dokumentasi</span>
        <h1>Metodologi, Definisi Indikator &amp; Sumber Data</h1>
        <p>Seluruh angka pada portal Statistik Indonesia bersumber dari publikasi resmi Badan Pusat Statistik (BPS) dan dicantumkan lengkap dengan tahun referensi.</p>
      </div>
    </div>

    <article class="panel" style="margin-bottom:1.15rem;">
      <div class="panel-head">
        <div>
          <h2>Ringkasan Prinsip Pengolahan Data</h2>
          <p class="panel-subtitle">Independensi presentasi, keutuhan angka, dan ketertelusuran sumber</p>
        </div>
      </div>
      <ul class="insight-list">
        <li><strong>Atribusi Penuh:</strong> Setiap kartu indikator, grafik, dan tabel menyertakan nama rilis BPS serta periode pencacahan (misalnya Susenas Maret/September, Sakernas Agustus, atau c-to-c tahunan).</li>
        <li><strong>Konsistensi Seri Waktu:</strong> Seri 2020–2024 disajikan secara utuh termasuk catatan penyesuaian metodologi (seperti pemutakhiran UHH berbasis Long Form SP2020 pada IPM mulai 2023).</li>
        <li><strong>Akses Luring &amp; Ringan:</strong> Seluruh data, grafik vektor SVG, dan antarmuka berjalan langsung dari berkas statis lokal tanpa permintaan jaringan eksternal.</li>
      </ul>
    </article>

    <div class="pill-bar" style="margin-bottom:0.9rem;" role="group" aria-label="Filter kategori metodologi">
      ${categories.map((cat) => `<button type="button" class="pill-btn ${state.methodCategory === cat ? 'active' : ''}" data-action="set-method-cat" data-value="${cat}">${cat}</button>`).join('')}
    </div>

    <section class="glossary-grid">
      ${visible
        .map(
          (item) => `
          <article class="glossary-card">
            <span class="region-tag" style="margin-bottom:0.45rem;">${item.category}</span>
            <h3>${item.term}</h3>
            <p>${item.desc}</p>
            <div class="kpi-source">${item.source}</div>
          </article>`,
        )
        .join('')}
    </section>
  `;
}
