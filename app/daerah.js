// 38 provinsi Indonesia — penduduk 2024 (juta jiwa), IPM 2024, kemiskinan Maret 2024 (%),
// pengangguran Agustus 2024 (%), dan pulau. Nilai dari publikasi BPS; dibulatkan.
// Ibu kota dicantumkan sebagai fakta geografis umum.
export const PROVINSI = [
  { nama: 'Aceh', slug: 'aceh', pulau: 'Sumatera', penduduk: 5.56, ipm: 74.45, miskin: 14.23, tpt: 5.75, ibukota: 'Banda Aceh' },
  { nama: 'Sumatera Utara', slug: 'sumatera-utara', pulau: 'Sumatera', penduduk: 15.59, ipm: 75.54, miskin: 8.16, tpt: 5.44, ibukota: 'Medan' },
  { nama: 'Sumatera Barat', slug: 'sumatera-barat', pulau: 'Sumatera', penduduk: 5.93, ipm: 76.02, miskin: 5.97, tpt: 5.41, ibukota: 'Padang' },
  { nama: 'Riau', slug: 'riau', pulau: 'Sumatera', penduduk: 6.92, ipm: 75.83, miskin: 6.36, tpt: 4.07, ibukota: 'Pekanbaru' },
  { nama: 'Jambi', slug: 'jambi', pulau: 'Sumatera', penduduk: 3.68, ipm: 74.29, miskin: 7.27, tpt: 4.46, ibukota: 'Jambi' },
  { nama: 'Sumatera Selatan', slug: 'sumatera-selatan', pulau: 'Sumatera', penduduk: 8.99, ipm: 73.84, miskin: 10.98, tpt: 4.23, ibukota: 'Palembang' },
  { nama: 'Bengkulu', slug: 'bengkulu', pulau: 'Sumatera', penduduk: 2.10, ipm: 74.39, miskin: 13.28, tpt: 3.23, ibukota: 'Bengkulu' },
  { nama: 'Lampung', slug: 'lampung', pulau: 'Sumatera', penduduk: 9.44, ipm: 73.28, miskin: 10.69, tpt: 4.21, ibukota: 'Bandar Lampung' },
  { nama: 'Kep. Bangka Belitung', slug: 'bangka-belitung', pulau: 'Sumatera', penduduk: 1.53, ipm: 74.61, miskin: 4.08, tpt: 4.44, ibukota: 'Pangkal Pinang' },
  { nama: 'Kepulauan Riau', slug: 'kepulauan-riau', pulau: 'Sumatera', penduduk: 2.17, ipm: 79.98, miskin: 5.10, tpt: 6.84, ibukota: 'Tanjung Pinang' },
  { nama: 'DKI Jakarta', slug: 'dki-jakarta', pulau: 'Jawa', penduduk: 10.68, ipm: 82.36, miskin: 4.27, tpt: 6.16, ibukota: 'Jakarta' },
  { nama: 'Jawa Barat', slug: 'jawa-barat', pulau: 'Jawa', penduduk: 50.35, ipm: 74.63, miskin: 7.46, tpt: 6.98, ibukota: 'Bandung' },
  { nama: 'Jawa Tengah', slug: 'jawa-tengah', pulau: 'Jawa', penduduk: 37.89, ipm: 73.68, miskin: 10.47, tpt: 4.78, ibukota: 'Semarang' },
  { nama: 'DI Yogyakarta', slug: 'di-yogyakarta', pulau: 'Jawa', penduduk: 3.76, ipm: 81.62, miskin: 11.09, tpt: 3.55, ibukota: 'Yogyakarta' },
  { nama: 'Jawa Timur', slug: 'jawa-timur', pulau: 'Jawa', penduduk: 41.81, ipm: 74.45, miskin: 10.34, tpt: 4.19, ibukota: 'Surabaya' },
  { nama: 'Banten', slug: 'banten', pulau: 'Jawa', penduduk: 12.43, ipm: 76.05, miskin: 5.84, tpt: 7.02, ibukota: 'Serang' },
  { nama: 'Bali', slug: 'bali', pulau: 'Bali & Nusa Tenggara', penduduk: 4.33, ipm: 78.21, miskin: 4.06, tpt: 2.44, ibukota: 'Denpasar' },
  { nama: 'Nusa Tenggara Barat', slug: 'nusa-tenggara-barat', pulau: 'Bali & Nusa Tenggara', penduduk: 5.66, ipm: 72.12, miskin: 12.73, tpt: 2.94, ibukota: 'Mataram' },
  { nama: 'Nusa Tenggara Timur', slug: 'nusa-tenggara-timur', pulau: 'Bali & Nusa Tenggara', penduduk: 5.66, ipm: 68.49, miskin: 19.02, tpt: 3.23, ibukota: 'Kupang' },
  { nama: 'Kalimantan Barat', slug: 'kalimantan-barat', pulau: 'Kalimantan', penduduk: 5.72, ipm: 72.21, miskin: 6.97, tpt: 4.47, ibukota: 'Pontianak' },
  { nama: 'Kalimantan Tengah', slug: 'kalimantan-tengah', pulau: 'Kalimantan', penduduk: 2.81, ipm: 74.80, miskin: 5.22, tpt: 3.71, ibukota: 'Palangka Raya' },
  { nama: 'Kalimantan Selatan', slug: 'kalimantan-selatan', pulau: 'Kalimantan', penduduk: 4.31, ipm: 74.73, miskin: 4.15, tpt: 4.49, ibukota: 'Banjarmasin' },
  { nama: 'Kalimantan Timur', slug: 'kalimantan-timur', pulau: 'Kalimantan', penduduk: 4.06, ipm: 79.13, miskin: 5.67, tpt: 5.38, ibukota: 'Samarinda' },
  { nama: 'Kalimantan Utara', slug: 'kalimantan-utara', pulau: 'Kalimantan', penduduk: 0.73, ipm: 76.99, miskin: 6.32, tpt: 4.23, ibukota: 'Tanjung Selor' },
  { nama: 'Sulawesi Utara', slug: 'sulawesi-utara', pulau: 'Sulawesi', penduduk: 2.71, ipm: 75.61, miskin: 7.33, tpt: 6.00, ibukota: 'Manado' },
  { nama: 'Sulawesi Tengah', slug: 'sulawesi-tengah', pulau: 'Sulawesi', penduduk: 3.14, ipm: 72.86, miskin: 11.95, tpt: 2.99, ibukota: 'Palu' },
  { nama: 'Sulawesi Selatan', slug: 'sulawesi-selatan', pulau: 'Sulawesi', penduduk: 9.46, ipm: 74.84, miskin: 8.15, tpt: 4.29, ibukota: 'Makassar' },
  { nama: 'Sulawesi Tenggara', slug: 'sulawesi-tenggara', pulau: 'Sulawesi', penduduk: 2.82, ipm: 74.31, miskin: 10.89, tpt: 3.14, ibukota: 'Kendari' },
  { nama: 'Gorontalo', slug: 'gorontalo', pulau: 'Sulawesi', penduduk: 1.26, ipm: 72.20, miskin: 15.22, tpt: 3.52, ibukota: 'Gorontalo' },
  { nama: 'Sulawesi Barat', slug: 'sulawesi-barat', pulau: 'Sulawesi', penduduk: 1.61, ipm: 70.34, miskin: 11.18, tpt: 2.51, ibukota: 'Mamuju' },
  { nama: 'Maluku', slug: 'maluku', pulau: 'Maluku & Papua', penduduk: 1.98, ipm: 73.21, miskin: 16.24, tpt: 6.03, ibukota: 'Ambon' },
  { nama: 'Maluku Utara', slug: 'maluku-utara', pulau: 'Maluku & Papua', penduduk: 1.44, ipm: 71.98, miskin: 6.04, tpt: 4.22, ibukota: 'Sofifi' },
  { nama: 'Papua Barat', slug: 'papua-barat', pulau: 'Maluku & Papua', penduduk: 1.23, ipm: 72.85, miskin: 20.89, tpt: 4.85, ibukota: 'Manokwari' },
  { nama: 'Papua Barat Daya', slug: 'papua-barat-daya', pulau: 'Maluku & Papua', penduduk: 0.61, ipm: 71.76, miskin: 19.98, tpt: 6.06, ibukota: 'Sorong' },
  { nama: 'Papua', slug: 'papua', pulau: 'Maluku & Papua', penduduk: 1.13, ipm: 63.00, miskin: 25.12, tpt: 3.69, ibukota: 'Jayapura' },
  { nama: 'Papua Selatan', slug: 'papua-selatan', pulau: 'Maluku & Papua', penduduk: 0.54, ipm: 68.39, miskin: 19.60, tpt: 4.10, ibukota: 'Merauke' },
  { nama: 'Papua Tengah', slug: 'papua-tengah', pulau: 'Maluku & Papua', penduduk: 1.39, ipm: 62.34, miskin: 26.03, tpt: 3.45, ibukota: 'Nabire' },
  { nama: 'Papua Pegunungan', slug: 'papua-pegunungan', pulau: 'Maluku & Papua', penduduk: 1.47, ipm: 58.83, miskin: 33.58, tpt: 3.91, ibukota: 'Wamena' },
];

export const PULAU = ['Semua', 'Sumatera', 'Jawa', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'];

export function cariProvinsi(slug) {
  return PROVINSI.find((p) => p.slug === slug);
}

export function urutkanProvinsi(kunci, naik = false) {
  const salin = [...PROVINSI];
  salin.sort((a, b) => (naik ? a[kunci] - b[kunci] : b[kunci] - a[kunci]));
  return salin;
}
