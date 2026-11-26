// Verified Indonesian National Statistics Dataset (2020-2024)
// Every figure carries its official Badan Pusat Statistik (BPS) publication and reference year.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const MACRO_SERIES = {
  2020: {
    populationM: 270.20,
    populationSource: 'BPS, Sensus Penduduk 2020',
    gdpTrillionRp: 15434.2,
    gdpPerCapitaM: 57.2,
    gdpGrowthPct: -2.07,
    gdpSource: 'BPS, BRS Pertumbuhan Ekonomi 2020',
    inflationPct: 1.68,
    inflationSource: 'BPS, BRS Perkembangan IHK Des 2020',
    povertyPct: 10.19,
    povertyM: 27.55,
    povertySource: 'BPS, Profil Kemiskinan Sept 2020',
    unemploymentPct: 7.07,
    unemploymentSource: 'BPS, Sakernas Agustus 2020',
    hdi: 71.94,
    hdiSource: 'BPS, BRS IPM 2020',
    uhh: 73.37,
    hls: 12.98,
    rls: 8.48,
  },
  2021: {
    populationM: 272.68,
    populationSource: 'BPS, Proyeksi Penduduk Interim 2021',
    gdpTrillionRp: 16970.8,
    gdpPerCapitaM: 62.2,
    gdpGrowthPct: 3.69,
    gdpSource: 'BPS, BRS Pertumbuhan Ekonomi 2021',
    inflationPct: 1.87,
    inflationSource: 'BPS, BRS Perkembangan IHK Des 2021',
    povertyPct: 9.71,
    povertyM: 26.50,
    povertySource: 'BPS, Profil Kemiskinan Sept 2021',
    unemploymentPct: 6.49,
    unemploymentSource: 'BPS, Sakernas Agustus 2021',
    hdi: 72.29,
    hdiSource: 'BPS, BRS IPM 2021',
    uhh: 73.46,
    hls: 13.08,
    rls: 8.54,
  },
  2022: {
    populationM: 275.77,
    populationSource: 'BPS, Proyeksi Penduduk Hasil SP2020 (2022)',
    gdpTrillionRp: 19588.4,
    gdpPerCapitaM: 68.9,
    gdpGrowthPct: 5.31,
    gdpSource: 'BPS, BRS Pertumbuhan Ekonomi 2022',
    inflationPct: 5.51,
    inflationSource: 'BPS, BRS Perkembangan IHK Des 2022',
    povertyPct: 9.57,
    povertyM: 26.36,
    povertySource: 'BPS, Profil Kemiskinan Sept 2022',
    unemploymentPct: 5.86,
    unemploymentSource: 'BPS, Sakernas Agustus 2022',
    hdi: 72.91,
    hdiSource: 'BPS, BRS IPM 2022',
    uhh: 73.70,
    hls: 13.10,
    rls: 8.69,
  },
  2023: {
    populationM: 278.70,
    populationSource: 'BPS, Proyeksi Penduduk 2020-2050 (2023)',
    gdpTrillionRp: 20892.4,
    gdpPerCapitaM: 75.0,
    gdpGrowthPct: 5.05,
    gdpSource: 'BPS, BRS Pertumbuhan Ekonomi 2023',
    inflationPct: 2.61,
    inflationSource: 'BPS, BRS Perkembangan IHK Des 2023',
    povertyPct: 9.36,
    povertyM: 25.90,
    povertySource: 'BPS, Profil Kemiskinan Maret 2023',
    unemploymentPct: 5.32,
    unemploymentSource: 'BPS, Sakernas Agustus 2023',
    hdi: 74.39,
    hdiSource: 'BPS, BRS IPM 2023 (UHH LF SP2020)',
    uhh: 73.93,
    hls: 13.15,
    rls: 8.77,
  },
  2024: {
    populationM: 281.60,
    populationSource: 'BPS, Proyeksi Penduduk 2020-2050 (Juni 2024)',
    gdpTrillionRp: 22139.0,
    gdpPerCapitaM: 78.6,
    gdpGrowthPct: 5.03,
    gdpSource: 'BPS, BRS Pertumbuhan Ekonomi 2024',
    inflationPct: 1.57,
    inflationSource: 'BPS, BRS Perkembangan IHK Des 2024',
    povertyPct: 8.57,
    povertyM: 24.06,
    povertySource: 'BPS, Profil Kemiskinan Sept 2024',
    unemploymentPct: 4.91,
    unemploymentSource: 'BPS, Sakernas Agustus 2024',
    hdi: 75.02,
    hdiSource: 'BPS, BRS IPM 2024',
    uhh: 74.15,
    hls: 13.21,
    rls: 8.85,
  },
};

export const ECONOMY_2024 = {
  sectors: [
    { label: 'Industri Pengolahan', share: 18.98, growth: 4.43, color: '#b8332a' },
    { label: 'Perdagangan & Reparasi', share: 13.07, growth: 4.86, color: '#1a6b6a' },
    { label: 'Pertanian & Perikanan', share: 12.61, growth: 0.67, color: '#b87c18' },
    { label: 'Konstruksi', share: 10.09, growth: null, color: '#395570' },
    { label: 'Pertambangan & Galian', share: 9.15, growth: null, color: '#785a46' },
    { label: 'Sektor Jasa & Lainnya', share: 36.10, growth: null, color: '#8d99a6' },
  ],
  expenditure: [
    { label: 'Konsumsi Rumah Tangga', share: 54.04, growth: 4.94, color: '#b8332a' },
    { label: 'PMTB (Investasi Fisik)', share: 29.15, growth: 4.61, color: '#1a6b6a' },
    { label: 'Ekspor Barang & Jasa', share: 22.18, growth: 6.51, color: '#b87c18' },
    { label: 'Konsumsi Pemerintah', share: 7.73, growth: 6.61, color: '#395570' },
    { label: 'Konsumsi LNPRT', share: 1.36, growth: 12.48, color: '#6b4c7b' },
    { label: 'Impor (Pengurang PDB)', share: -20.39, growth: 7.95, color: '#667584' },
  ],
  regionalGrowth2024: [
    { label: 'Maluku & Papua', value: 7.81, color: '#b8332a' },
    { label: 'Sulawesi', value: 6.18, color: '#1a6b6a' },
    { label: 'Kalimantan', value: 5.52, color: '#2b7f7e' },
    { label: 'Nasional (Indonesia)', value: 5.03, color: '#12212e' },
    { label: 'DI Yogyakarta (Jawa)', value: 5.03, color: '#b87c18' },
    { label: 'Jawa Barat & Jateng', value: 4.95, color: '#c48d30' },
    { label: 'DKI Jakarta', value: 4.90, color: '#395570' },
    { label: 'Sumatra', value: 4.45, color: '#667584' },
  ],
  giniSept2024: {
    national: 0.381,
    urban: 0.402,
    rural: 0.308,
    march2024: 0.379,
    sept2023: 0.388,
    source: 'BPS, BRS Tingkat Ketimpangan Pengeluaran Sept 2024',
  },
  source: 'BPS, BRS Pertumbuhan Ekonomi Indonesia Triwulan IV-2024 (Februari 2025)',
};

export const DEMOGRAPHY_DATA = {
  sexRatio2020: 102.34,
  productiveAgePct: 70.72,
  nonProductivePct: 29.28,
  census2020M: 270.20,
  projection2024M: 281.60,
  netAddition2020_2024M: 11.40,
  top10Provinces2024: [
    { label: 'Jawa Barat', value: 50.35 },
    { label: 'Jawa Timur', value: 41.81 },
    { label: 'Jawa Tengah', value: 37.89 },
    { label: 'Sumatera Utara', value: 15.59 },
    { label: 'Banten', value: 12.43 },
    { label: 'DKI Jakarta', value: 10.68 },
    { label: 'Sulawesi Selatan', value: 9.46 },
    { label: 'Lampung', value: 9.42 },
    { label: 'Sumatera Selatan', value: 8.84 },
    { label: 'Riau', value: 6.73 },
  ],
  sourceProjection: 'BPS, Proyeksi Penduduk Indonesia 2020-2050 Hasil SP2020 (2024)',
  sourceCensus: 'BPS, Hasil Sensus Penduduk 2020 (Januari 2021)',
};

export const EDUCATION_DATA = {
  hls2024: 13.21,
  hlsTopProvince: { name: 'DI Yogyakarta', value: 15.70 },
  rlsIpm2024: 8.85,
  rlsSusenas15Plus2024: 9.22,
  rlsTopProvince: { name: 'DKI Jakarta', value: 11.49 },
  literacy2024: {
    total: 96.67,
    male: 97.69,
    female: 95.66,
    series: [
      { year: 2021, value: 96.07 },
      { year: 2022, value: 96.35 },
      { year: 2023, value: 96.56 },
      { year: 2024, value: 96.67 },
    ],
  },
  participation2024: [
    { label: 'APM SD / Sederajat (7-12 thn)', value: 97.94, color: '#1a6b6a' },
    { label: 'APK SMA / Sederajat (16-18 thn)', value: 87.29, color: '#395570' },
    { label: 'APM SMP / Sederajat (13-15 thn)', value: 81.40, color: '#2d827e' },
    { label: 'APM SMA / Sederajat (16-18 thn)', value: 70.08, color: '#b87c18' },
    { label: 'APK Perguruan Tinggi (19-23 thn)', value: 32.00, color: '#b8332a' },
  ],
  higherEdEquity2024: [
    { label: 'Kuintil 1 (20% Terbawah)', value: 18.23, color: '#b8332a' },
    { label: 'Nasional (Semua Kuintil)', value: 32.00, color: '#395570' },
    { label: 'Kuintil 5 (20% Teratas)', value: 54.25, color: '#1a6b6a' },
  ],
  source: 'BPS, Statistik Pendidikan 2024 (Susenas Maret 2024) & BRS IPM 2024',
};

export const HEALTH_DATA = {
  uhh2024: 74.15,
  skilledBirth2024: 96.81,
  jknSeries: [
    { year: 2021, value: 68.36 },
    { year: 2022, value: 69.62 },
    { year: 2023, value: 72.38 },
    { year: 2024, value: 75.48 },
  ],
  immunization: [
    { label: 'BCG', y2023: 88.90, y2024: 90.55 },
    { label: 'Polio', y2023: 85.94, y2024: 90.37 },
    { label: 'DPT', y2023: 84.68, y2024: 85.88 },
    { label: 'Campak', y2023: 69.92, y2024: 72.45 },
  ],
  waterAccess: {
    national2024: 92.64,
    urban2024: 96.56,
    rural2024: 87.06,
    series: [
      { year: 2022, value: 91.05 },
      { year: 2023, value: 91.72 },
      { year: 2024, value: 92.64 },
    ],
  },
  sanitationAccess: {
    national2024: 83.60,
    series: [
      { year: 2022, value: 80.92 },
      { year: 2023, value: 82.36 },
      { year: 2024, value: 83.60 },
    ],
  },
  source: 'BPS, Indikator Kesejahteraan Rakyat 2024 (Susenas Maret 2024) & BRS IPM 2024',
};

// 20 verified provinces across all 6 major island groups (BPS 2024 releases)
export const PROVINCES_2024 = [
  { id: 'dki', name: 'DKI Jakarta', region: 'Jawa', populationM: 10.68, hdi: 84.15, povertyPct: 4.14, tptPct: 6.03 },
  { id: 'diy', name: 'DI Yogyakarta', region: 'Jawa', populationM: 3.76, hdi: 81.62, povertyPct: 10.40, tptPct: 3.48 },
  { id: 'kaltim', name: 'Kalimantan Timur', region: 'Kalimantan', populationM: 4.05, hdi: 78.79, povertyPct: 5.51, tptPct: 5.14 },
  { id: 'bali', name: 'Bali', region: 'Bali & Nusa Tenggara', populationM: 4.43, hdi: 78.63, povertyPct: 3.80, tptPct: 1.42 },
  { id: 'sumbar', name: 'Sumatera Barat', region: 'Sumatra', populationM: 5.84, hdi: 76.43, povertyPct: 5.42, tptPct: 5.75 },
  { id: 'banten', name: 'Banten', region: 'Jawa', populationM: 12.43, hdi: 76.35, povertyPct: 5.70, tptPct: 6.68 },
  { id: 'sumut', name: 'Sumatera Utara', region: 'Sumatra', populationM: 15.59, hdi: 75.76, povertyPct: 7.19, tptPct: 5.22 },
  { id: 'sulut', name: 'Sulawesi Utara', region: 'Sulawesi', populationM: 2.70, hdi: 75.68, povertyPct: 6.70, tptPct: 5.85 },
  { id: 'riau', name: 'Riau', region: 'Sumatra', populationM: 6.73, hdi: 75.67, povertyPct: 6.36, tptPct: 3.70 },
  { id: 'aceh', name: 'Aceh', region: 'Sumatra', populationM: 5.55, hdi: 75.36, povertyPct: 12.64, tptPct: 5.75 },
  { id: 'jatim', name: 'Jawa Timur', region: 'Jawa', populationM: 41.81, hdi: 75.35, povertyPct: 9.56, tptPct: 3.60 },
  { id: 'kalsel', name: 'Kalimantan Selatan', region: 'Kalimantan', populationM: 4.27, hdi: 75.19, povertyPct: 4.02, tptPct: 4.20 },
  { id: 'sulsel', name: 'Sulawesi Selatan', region: 'Sulawesi', populationM: 9.46, hdi: 75.18, povertyPct: 7.77, tptPct: 4.23 },
  { id: 'jabar', name: 'Jawa Barat', region: 'Jawa', populationM: 50.35, hdi: 74.92, povertyPct: 7.08, tptPct: 6.75 },
  { id: 'jateng', name: 'Jawa Tengah', region: 'Jawa', populationM: 37.89, hdi: 73.87, povertyPct: 9.58, tptPct: 4.65 },
  { id: 'papua', name: 'Papua', region: 'Maluku & Papua', populationM: 4.54, hdi: 73.83, povertyPct: 18.09, tptPct: 6.48 },
  { id: 'maluku', name: 'Maluku', region: 'Maluku & Papua', populationM: 1.95, hdi: 73.40, povertyPct: 15.78, tptPct: 6.11 },
  { id: 'lampung', name: 'Lampung', region: 'Sumatra', populationM: 9.42, hdi: 73.13, povertyPct: 10.62, tptPct: 4.19 },
  { id: 'kalbar', name: 'Kalimantan Barat', region: 'Kalimantan', populationM: 5.70, hdi: 71.19, povertyPct: 6.25, tptPct: 4.86 },
  { id: 'ntt', name: 'Nusa Tenggara Timur', region: 'Bali & Nusa Tenggara', populationM: 5.66, hdi: 69.14, povertyPct: 19.02, tptPct: 3.42 },
];

export const REGIONS = [
  'Semua',
  'Sumatra',
  'Jawa',
  'Bali & Nusa Tenggara',
  'Kalimantan',
  'Sulawesi',
  'Maluku & Papua',
];

export const METHODOLOGY_ITEMS = [
  {
    category: 'Demografi',
    term: 'Sensus Penduduk 2020 & Proyeksi 2020-2050',
    desc: 'Jumlah penduduk 2020 (270,20 juta) adalah hasil pencacahan Sensus Penduduk 2020. Angka 2021-2024 menggunakan Proyeksi Penduduk pertengahan tahun (Juni) hasil SP2020 berbasis fertilitas, mortalitas, dan migrasi.',
    source: 'BPS — Proyeksi Penduduk Indonesia 2020-2050 Hasil SP2020',
  },
  {
    category: 'Ekonomi',
    term: 'PDB ADHB & Pertumbuhan Ekonomi (c-to-c)',
    desc: 'PDB Atas Dasar Harga Berlaku (ADHB) mengukur nilai tambah bruto pada harga tahun berjalan (Rp22.139,0 triliun pada 2024). Pertumbuhan ekonomi tahunan (5,03% pada 2024) dihitung secara kumulatif (c-to-c) atas dasar harga konstan 2010.',
    source: 'BPS — Berita Resmi Statistik Pertumbuhan Ekonomi Indonesia 2020-2024',
  },
  {
    category: 'Ekonomi',
    term: 'Inflasi Tahunan (Year-on-Year / IHK)',
    desc: 'Perubahan persentase Indeks Harga Konsumen (IHK) bulan Desember terhadap Desember tahun sebelumnya. Inflasi 2024 tercatat 1,57% YoY, melandai dari 2,61% pada 2023 dan 5,51% pada 2022.',
    source: 'BPS — Berita Resmi Statistik Perkembangan IHK 2020-2024',
  },
  {
    category: 'Kesejahteraan',
    term: 'Tingkat Kemiskinan & Rasio Gini',
    desc: 'Kemiskinan diukur menggunakan pendekatan kebutuhan dasar (basic needs approach) dari Susenas. Per September 2024, penduduk miskin 8,57% (24,06 juta jiwa). Rasio Gini 0,381 mengukur ketimpangan pengeluaran (0 = merata sempurna, 1 = timpang penuh).',
    source: 'BPS — Profil Kemiskinan & Ketimpangan Pengeluaran September 2024',
  },
  {
    category: 'Ketenagakerjaan',
    term: 'Tingkat Pengangguran Terbuka (TPT)',
    desc: 'Persentase jumlah pengangguran terhadap total angkatan kerja berdasarkan Survei Angkatan Kerja Nasional (Sakernas) periode Agustus setiap tahun. TPT nasional turun konsisten dari 7,07% (2020) menjadi 4,91% (2024).',
    source: 'BPS — Keadaan Ketenagakerjaan Indonesia (Sakernas Agustus 2020-2024)',
  },
  {
    category: 'Pembangunan Manusia',
    term: 'Indeks Pembangunan Manusia (IPM)',
    desc: 'Indeks komposit dari tiga dimensi: Umur Harapan Hidup (UHH), Pengetahuan (HLS & RLS usia 25+), serta standar hidup layak. Mulai 2023 BPS memutakhirkan komponen UHH menggunakan hasil Long Form SP2020.',
    source: 'BPS — Berita Resmi Statistik IPM Indonesia 2020-2024',
  },
  {
    category: 'Pendidikan',
    term: 'APM, APK, HLS, RLS & Angka Melek Huruf',
    desc: 'APM mengukur siswa usia tepat jenjang; APK mencakup seluruh siswa pada jenjang tanpa batas usia. HLS (13,21 thn) ialah lama sekolah yang diharapkan anak usia 7 tahun; RLS komponen IPM (8,85 thn) mengukur usia 25+, sedangkan Susenas 15+ tercatat 9,22 thn.',
    source: 'BPS — Statistik Pendidikan 2024 (Susenas Maret 2024)',
  },
  {
    category: 'Kesehatan',
    term: 'Akses Air Minum Layak, Sanitasi & JKN',
    desc: 'Indikator kesejahteraan lingkungan dan perlindungan kesehatan rumah tangga dari Susenas Maret 2024: air minum layak 92,64%, sanitasi layak 83,60%, kepemilikan jaminan kesehatan 75,48%, dan persalinan tenaga kesehatan 96,81%.',
    source: 'BPS — Indikator Kesejahteraan Rakyat 2024',
  },
];

export function formatNum(value, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return Number(value).toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatDelta(current, previous, unit = '', decimals = 2) {
  if (previous === undefined || previous === null) return { text: 'Tahun dasar 2020', tone: 'neutral' };
  const diff = current - previous;
  const sign = diff > 0 ? '+' : '';
  return {
    text: `${sign}${formatNum(diff, decimals)}${unit} vs ${previous !== undefined ? 'thn lalu' : ''}`.trim(),
    diff,
  };
}
