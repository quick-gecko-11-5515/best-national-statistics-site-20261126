[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/quick-gecko-11-5515/best-national-statistics-site-20261126/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/quick-gecko-11-5515/best-national-statistics-site-20261126/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Statistik Indonesia

Situs statistik nasional Indonesia — dasbor interaktif dengan angka resmi Badan Pusat Statistik (BPS) 2020–2024, grafik SVG buatan sendiri, dan tabel perbandingan 20 provinsi. Entri untuk lomba make.fun **Make the best national statistics site** (`best-national-statistics-site-20261126-0539`).

## Isi

- **Beranda** — KPI nasional (penduduk 281,60 jt; PDB Rp22.139 T; pertumbuhan 5,03%; inflasi 1,57%; kemiskinan 8,57%; IPM 75,02 — semua 2024, bersumber BPS) + grafik tren dan struktur PDB.
- **Penduduk** — tren penduduk, struktur usia, dan sebaran wilayah.
- **Ekonomi** — PDB, pertumbuhan, inflasi, kemiskinan, ketimpangan (Rasio Gini), dan pertumbuhan regional.
- **Pendidikan** — angka melek huruf, APM/APK, dan IPM beserta komponennya.
- **Kesehatan** — JKN, imunisasi, air minum dan sanitasi layak.
- **Provinsi** — tabel 20 provinsi yang bisa dicari, difilter per kepulauan, diurutkan per kolom, dan diklik untuk perbandingan dengan angka nasional.
- **Metodologi & Sumber** — sumber dan tahun setiap angka, plus glosarium.

Setiap angka mencantumkan sumber dan tahunnya. Situs berjalan sepenuhnya offline dari file statis (`app/`), tanpa network request, font eksternal, atau gambar eksternal.

## Menjalankan

```sh
node serve.ts        # http://localhost:8080
```

`main.ts` (Node 22, standard library only) menyalin `app/` + `screenshots/` ke direktori output dan menulis `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Dua run menghasilkan output yang byte-identik (terverifikasi; SHA-256 `dossier.json` `3d4fc7241a7c092c3f25565f2734c88c6eca8b5163987cecb002ec60b4d117aa`).

## Verifikasi

- 4 screenshot render asli di `screenshots/` (3 desktop 1280×800 + 1 HP 390×844, masing-masing ≤256 KiB).
- Semua 7 rute hash dan semua kontrol (pemilih tahun, ganti grafik, filter provinsi, cari/urut tabel, menu seluler) diuji di headless Chrome: 0 error konsol, 0 network request eksternal.
