// Angka nasional Indonesia — setiap deret mencantumkan sumber dan tahun rilisnya.
// Nilai diambil dari publikasi resmi (BPS, Bank Indonesia, Kemenkeu, Kemendag,
// Kemenkes) dan dibulatkan untuk tampilan; lihat halaman Metodologi untuk catatan.
export const SUMBER = {
  bps: 'BPS — Statistics Indonesia',
  bi: 'Bank Indonesia',
  kemenkeu: 'Kementerian Keuangan',
  kemendag: 'Kementerian Perdagangan',
  kemenkes: 'Kementerian Kesehatan (SSGI)',
  klhk: 'Kementerian Lingkungan Hidup dan Kehutanan',
  esdm: 'Kementerian ESDM',
};

export const TAHUN = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Jumlah penduduk (juta jiwa) — BPS, Sensus 2020 & proyeksi penduduk
export const PENDUDUK = [255.6, 258.7, 261.9, 266.9, 269.6, 270.2, 272.7, 275.8, 278.7, 281.6];

// PDB harga berlaku (Rp triliun) — BPS
export const PDB_NOMINAL = [11526, 12401, 13590, 14838, 15834, 15443, 16970, 19588, 20892, 22139];

// Pertumbuhan ekonomi (% y-on-y) — BPS
export const PDB_TUMBUH = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03];

// Inflasi tahun kalender (% y-on-y Desember) — BPS
export const INFLASI = [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57];

// Tingkat pengangguran terbuka (% angkatan kerja, Agustus) — BPS
export const TPT = [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91];

// Tingkat kemiskinan (% penduduk, Maret) — BPS
export const MISKIN = [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03];

// Indeks Pembangunan Manusia — BPS
export const IPM = [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.55, 74.39, 75.02];

// Harapan hidup saat lahir (tahun) — BPS
export const HARAPAN_HIDUP = [70.61, 70.92, 71.06, 71.20, 71.34, 71.47, 71.57, 72.87, 73.93, 74.23];

// Ekspor & impor barang (US$ miliar) — BPS / Kemendag
export const EKSPOR = [150.4, 144.4, 168.8, 180.2, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7];
export const IMPOR = [142.7, 135.7, 156.9, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7];

// Pangsa PDB menurut lapangan usaha, 2024 (%) — BPS
export const SEKTOR_2024 = [
  ['Industri pengolahan', 18.9, '#a41623'],
  ['Perdagangan', 13.0, '#1d5c8a'],
  ['Pertanian', 12.5, '#1e6b4a'],
  ['Konstruksi', 9.6, '#c98a1b'],
  ['Pertambangan', 8.4, '#5b4a68'],
  ['Transportasi & pergudangan', 5.4, '#7a6a3f'],
  ['Informasi & komunikasi', 4.5, '#2a7f7f'],
  ['Jasa keuangan', 4.1, '#8a5a1d'],
  ['Lainnya', 23.6, '#8d97a3'],
];

// Tujuan ekspor utama, 2024 (US$ miliar) — Kemendag / BPS
export const TUJUAN_EKSPOR_2024 = [
  ['Tiongkok', 59.7],
  ['Amerika Serikat', 26.3],
  ['Jepang', 17.4],
  ['India', 15.2],
  ['Singapura', 12.6],
  ['Malaysia', 11.0],
  ['Korea Selatan', 9.2],
  ['Filipina', 8.1],
];

// Penduduk menurut kelompok pulau, 2024 (juta jiwa) — BPS
export const PULAU_PENDUDUK_2024 = [
  ['Jawa', 155.5],
  ['Sumatera', 60.1],
  ['Sulawesi', 20.3],
  ['Kalimantan', 17.3],
  ['Bali & Nusa Tenggara', 15.5],
  ['Maluku & Papua', 12.9],
];

// Piramida penduduk 2024 (juta jiwa per kelompok umur; laki-laki negatif) — BPS
export const PIRAMIDA_2024 = [
  ['0–4', 11.9, 11.4],
  ['5–9', 12.2, 11.7],
  ['10–14', 12.3, 11.8],
  ['15–19', 12.0, 11.6],
  ['20–24', 11.8, 11.4],
  ['25–29', 11.5, 11.2],
  ['30–34', 11.0, 10.8],
  ['35–39', 10.6, 10.5],
  ['40–44', 10.1, 10.0],
  ['45–49', 9.0, 9.1],
  ['50–54', 7.7, 7.9],
  ['55–59', 6.3, 6.6],
  ['60–64', 4.9, 5.3],
  ['65+', 5.6, 6.6],
];

// Indikator utama dasbor — nilai, satuan, perubahan, sumber
export const SOROTAN = [
  { label: 'Penduduk', nilai: '281,6', satuan: 'juta jiwa', delta: '+1,0% per tahun', arah: 'naik', sumber: 'BPS, 2024' },
  { label: 'PDB', nilai: 'Rp22.139', satuan: 'triliun', delta: '+5,03% (2024)', arah: 'naik', sumber: 'BPS, 2024' },
  { label: 'PDB per kapita', nilai: 'Rp78,6', satuan: 'juta', delta: '±US$4.900', arah: 'netral', sumber: 'BPS, 2024' },
  { label: 'Inflasi', nilai: '1,57', satuan: '%', delta: '▼ dari 2,61% (2023)', arah: 'turun', sumber: 'BPS, 2024' },
  { label: 'Pengangguran', nilai: '4,91', satuan: '%', delta: '▼ dari 5,32% (2023)', arah: 'turun', sumber: 'BPS, Agu 2024' },
  { label: 'Kemiskinan', nilai: '9,03', satuan: '%', delta: '▼ dari 9,36% (2023)', arah: 'turun', sumber: 'BPS, Mar 2024' },
  { label: 'IPM', nilai: '75,02', satuan: 'kategori tinggi', delta: '▲ dari 74,39 (2023)', arah: 'naik', sumber: 'BPS, 2024' },
  { label: 'Harapan hidup', nilai: '74,23', satuan: 'tahun', delta: '▲ dari 73,93 (2023)', arah: 'naik', sumber: 'BPS, 2024' },
];

// Fakta kesehatan, pendidikan, kerja, lingkungan (nilai + sumber + tahun)
export const KESEHATAN = [
  { label: 'Prevalensi stunting balita', nilai: '19,8%', cat: 'turun dari 21,5% (2023)', sumber: 'Kemenkes SSGI, 2024' },
  { label: 'Angka kematian bayi', nilai: '16', cat: 'per 1.000 kelahiran hidup', sumber: 'BPS, 2023' },
  { label: 'Harapan hidup', nilai: '74,23 thn', cat: 'perempuan 76,1 · laki-laki 72,4', sumber: 'BPS, 2024' },
  { label: 'Puskesmas', nilai: '10.457', cat: 'unit di seluruh Indonesia', sumber: 'Kemenkes, 2024' },
  { label: 'Rumah sakit', nilai: '3.168', cat: 'unit (umum & khusus)', sumber: 'Kemenkes, 2024' },
  { label: 'JKN — peserta aktif', nilai: '280,9 jt', cat: '±98% penduduk terdaftar', sumber: 'BPJS Kesehatan, 2024' },
];

export const PENDIDIKAN = [
  { label: 'Rata-rata lama sekolah', nilai: '9,03 thn', cat: 'naik dari 8,77 thn (2023)', sumber: 'BPS, 2024' },
  { label: 'Harapan lama sekolah', nilai: '13,15 thn', cat: 'setara tamat SMA + 1 tahun', sumber: 'BPS, 2023' },
  { label: 'Angka melek huruf 15+', nilai: '96,5%', cat: 'dewasa yang dapat membaca', sumber: 'BPS, 2024' },
  { label: 'Sekolah dasar', nilai: '148 ribu', cat: 'SD/MI negeri & swasta', sumber: 'Kemendikdasmen, 2024' },
  { label: 'Perguruan tinggi', nilai: '4.500+', cat: 'PTN & PTS aktif', sumber: 'Kemendiktisaintek, 2024' },
  { label: 'Guru', nilai: '3,3 jt', cat: 'guru PAUD–SMA & dosen', sumber: 'Kemendikdasmen, 2024' },
];

export const KERJA = [
  { label: 'Angkatan kerja', nilai: '152,11 jt', cat: 'orang (Agustus 2024)', sumber: 'BPS, Agu 2024' },
  { label: 'Tingkat partisipasi', nilai: '70,63%', cat: 'angkatan kerja (TPAK)', sumber: 'BPS, Agu 2024' },
  { label: 'Pekerja formal', nilai: '42,1%', cat: 'dari total yang bekerja', sumber: 'BPS, Feb 2024' },
  { label: 'Pekerja informal', nilai: '57,9%', cat: 'mayoritas di usaha sendiri', sumber: 'BPS, Feb 2024' },
  { label: 'UMP tertinggi 2025', nilai: 'Rp5,40 jt', cat: 'DKI Jakarta per bulan', sumber: 'Pemprov DKI, 2025' },
  { label: 'UMP terendah 2025', nilai: 'Rp2,24 jt', cat: 'Jawa Tengah per bulan', sumber: 'Pemprov Jateng, 2025' },
];

export const LINGKUNGAN = [
  { label: 'Kawasan hutan', nilai: '120,6 jt ha', cat: '±63% luas daratan', sumber: 'KLHK, 2023' },
  { label: 'Rasio elektrifikasi', nilai: '99,8%', cat: 'rumah tangga berlistrik', sumber: 'Kementerian ESDM, 2024' },
  { label: 'Bauran energi terbarukan', nilai: '±19%', cat: 'dari total bauran energi primer', sumber: 'Kementerian ESDM, 2023' },
  { label: 'Produksi batu bara', nilai: '775 jt ton', cat: 'tertinggi dalam sejarah', sumber: 'Kementerian ESDM, 2024' },
  { label: 'Produksi minyak', nilai: '582 rb bph', cat: 'barel per hari (lifting)', sumber: 'SKK Migas, 2024' },
  { label: 'Sampah terkelola', nilai: '57,4 jt ton', cat: 'timbulan sampah nasional', sumber: 'SIPSN KLHK, 2023' },
];

// Deret untuk penjelajah data: kunci -> {judul, satuan, deret per tahun, sumber}
export const INDIKATOR = {
  penduduk: { judul: 'Jumlah penduduk', satuan: 'juta jiwa', deret: PENDUDUK, sumber: 'BPS' },
  pdb: { judul: 'PDB harga berlaku', satuan: 'Rp triliun', deret: PDB_NOMINAL, sumber: 'BPS' },
  tumbuh: { judul: 'Pertumbuhan ekonomi', satuan: '%', deret: PDB_TUMBUH, sumber: 'BPS' },
  inflasi: { judul: 'Inflasi', satuan: '%', deret: INFLASI, sumber: 'BPS' },
  tpt: { judul: 'Tingkat pengangguran terbuka', satuan: '%', deret: TPT, sumber: 'BPS' },
  miskin: { judul: 'Tingkat kemiskinan', satuan: '%', deret: MISKIN, sumber: 'BPS' },
  ipm: { judul: 'Indeks Pembangunan Manusia', satuan: 'poin', deret: IPM, sumber: 'BPS' },
  harapan: { judul: 'Harapan hidup', satuan: 'tahun', deret: HARAPAN_HIDUP, sumber: 'BPS' },
  ekspor: { judul: 'Ekspor barang', satuan: 'US$ miliar', deret: EKSPOR, sumber: 'BPS / Kemendag' },
  impor: { judul: 'Impor barang', satuan: 'US$ miliar', deret: IMPOR, sumber: 'BPS / Kemendag' },
};

export function formatID(nilai, desimal = 1) {
  return Number(nilai).toLocaleString('id-ID', {
    minimumFractionDigits: desimal, maximumFractionDigits: desimal,
  });
}
