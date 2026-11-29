// Router hash + semua kontrol interaktif: tabel provinsi (cari, urut, filter pulau)
// dan penjelajah data (pilih indikator, rentang tahun, jenis grafik, banding provinsi).
import { TAHUN, INDIKATOR } from './angka.js';
import { PROVINSI, PULAU, cariProvinsi } from './daerah.js';
import { batangVertikal, garisTren, batangPeringkat } from './grafik.js';
import {
  halamanBeranda, halamanPenduduk, halamanEkonomi, halamanKesehatan, halamanPendidikan,
  halamanKerja, halamanLingkungan, halamanProvinsi, barisProvinsi, halamanDetailProvinsi,
  halamanJelajah, halamanMetodologi,
} from './halaman.js';

const layar = document.getElementById('layar');

// ---- keadaan tabel provinsi ----
const tabel = { cari: '', pulau: 'Semua', urut: 'penduduk', naik: false, kolom: null };

function daftarProvinsiTersaring() {
  let daftar = PROVINSI.filter((p) => (tabel.pulau === 'Semua' || p.pulau === tabel.pulau));
  if (tabel.cari) {
    const kata = tabel.cari.toLowerCase();
    daftar = daftar.filter((p) => p.nama.toLowerCase().includes(kata) || p.ibukota.toLowerCase().includes(kata));
  }
  const kunci = tabel.kolom ?? tabel.urut;
  if (kunci === 'nama') {
    daftar = [...daftar].sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
  } else if (kunci === 'pulau') {
    daftar = [...daftar].sort((a, b) => a.pulau.localeCompare(b.pulau, 'id'));
  } else {
    daftar = [...daftar].sort((a, b) => (tabel.naik ? a[kunci] - b[kunci] : b[kunci] - a[kunci]));
  }
  return daftar;
}

function gambarTabelProvinsi() {
  const badan = document.getElementById('badan-tabel-provinsi');
  const hasil = document.getElementById('hasil-cari');
  if (!badan) return;
  const daftar = daftarProvinsiTersaring();
  badan.innerHTML = barisProvinsi(daftar);
  if (hasil) {
    hasil.textContent = daftar.length === PROVINSI.length
      ? `Menampilkan ${daftar.length} provinsi.`
      : `Menampilkan ${daftar.length} dari ${PROVINSI.length} provinsi.`;
  }
}

function pasangTabelProvinsi() {
  const cari = document.getElementById('cari-provinsi');
  if (cari) cari.addEventListener('input', () => { tabel.cari = cari.value.trim(); gambarTabelProvinsi(); });
  const urut = document.getElementById('urut-provinsi');
  if (urut) urut.addEventListener('change', () => {
    tabel.urut = urut.value; tabel.kolom = null; tabel.naik = false; gambarTabelProvinsi();
  });
  document.querySelectorAll('[data-pulau]').forEach((tombol) => {
    tombol.addEventListener('click', () => {
      tabel.pulau = tombol.dataset.pulau;
      document.querySelectorAll('[data-pulau]').forEach((t) => t.setAttribute('aria-pressed', String(t === tombol)));
      gambarTabelProvinsi();
    });
  });
  document.querySelectorAll('#tabel-provinsi th[data-kolom]').forEach((th) => {
    th.addEventListener('click', () => {
      const kolom = th.dataset.kolom;
      if (tabel.kolom === kolom) { tabel.naik = !tabel.naik; } else { tabel.kolom = kolom; tabel.naik = false; }
      gambarTabelProvinsi();
    });
  });
  gambarTabelProvinsi();
}

// ---- keadaan penjelajah data ----
const jelajah = { indikator: 'penduduk', mulai: 2015, jenis: 'garis', a: 'jawa-barat', b: 'dki-jakarta', metrik: 'penduduk' };

function isiPilihan(select, daftar, terpilih) {
  select.innerHTML = daftar.map(([nilai, teks]) => `<option value="${nilai}"${nilai === terpilih ? ' selected' : ''}>${teks}</option>`).join('');
}

function gambarGrafikJelajah() {
  const wadah = document.getElementById('wadah-grafik-jelajah');
  const ket = document.getElementById('keterangan-jelajah');
  if (!wadah) return;
  const ind = INDIKATOR[jelajah.indikator];
  const awal = TAHUN.indexOf(jelajah.mulai);
  const label = TAHUN.slice(awal).map(String);
  const nilai = ind.deret.slice(awal);
  const arg = { label, nilai, format: (v) => Number(v).toLocaleString('id-ID', { maximumFractionDigits: 2 }) };
  wadah.innerHTML = jelajah.jenis === 'garis'
    ? garisTren({ ...arg, warna: '#a41623' })
    : batangVertikal({ ...arg, warna: '#1d5c8a' });
  if (ket) ket.textContent = `${ind.judul} (${ind.satuan}), ${jelajah.mulai}–2024 · Sumber: ${ind.sumber}. Nilai terakhir: ${arg.format(nilai[nilai.length - 1])} ${ind.satuan}.`;
}

function gambarBanding() {
  const wadah = document.getElementById('wadah-banding');
  if (!wadah) return;
  const a = cariProvinsi(jelajah.a);
  const b = cariProvinsi(jelajah.b);
  if (!a || !b) return;
  const labelMetrik = { penduduk: 'juta jiwa', ipm: 'poin', miskin: '%', tpt: '%' }[jelajah.metrik];
  wadah.innerHTML = batangPeringkat({
    item: [[`${a.nama} (A)`, a[jelajah.metrik]], [`${b.nama} (B)`, b[jelajah.metrik]]],
    satuan: labelMetrik, warna: '#1d5c8a',
    format: (v) => Number(v).toLocaleString('id-ID', { maximumFractionDigits: 2 }),
  });
}

function pasangJelajah() {
  const pilih = document.getElementById('pilih-indikator');
  if (pilih) {
    isiPilihan(pilih, Object.entries(INDIKATOR).map(([k, v]) => [k, `${v.judul} (${v.satuan})`]), jelajah.indikator);
    pilih.addEventListener('change', () => { jelajah.indikator = pilih.value; gambarGrafikJelajah(); });
  }
  const rentang = document.getElementById('pilih-rentang');
  if (rentang) rentang.addEventListener('change', () => { jelajah.mulai = Number(rentang.value); gambarGrafikJelajah(); });
  const garis = document.getElementById('grafik-garis');
  const batang = document.getElementById('grafik-batang');
  if (garis && batang) {
    const atur = (jenis) => {
      jelajah.jenis = jenis;
      garis.setAttribute('aria-pressed', String(jenis === 'garis'));
      batang.setAttribute('aria-pressed', String(jenis === 'batang'));
      gambarGrafikJelajah();
    };
    garis.addEventListener('click', () => atur('garis'));
    batang.addEventListener('click', () => atur('batang'));
  }
  const opsiProvinsi = PROVINSI.map((p) => [p.slug, p.nama]);
  const a = document.getElementById('banding-a');
  const b = document.getElementById('banding-b');
  if (a) { isiPilihan(a, opsiProvinsi, jelajah.a); a.addEventListener('change', () => { jelajah.a = a.value; gambarBanding(); }); }
  if (b) { isiPilihan(b, opsiProvinsi, jelajah.b); b.addEventListener('change', () => { jelajah.b = b.value; gambarBanding(); }); }
  const metrik = document.getElementById('banding-metrik');
  if (metrik) metrik.addEventListener('change', () => { jelajah.metrik = metrik.value; gambarBanding(); });
  gambarGrafikJelajah();
  gambarBanding();
}

// ---- router ----
const RUTE = {
  '': halamanBeranda,
  penduduk: halamanPenduduk,
  ekonomi: halamanEkonomi,
  kesehatan: halamanKesehatan,
  pendidikan: halamanPendidikan,
  kerja: halamanKerja,
  lingkungan: halamanLingkungan,
  provinsi: halamanProvinsi,
  jelajah: halamanJelajah,
  metodologi: halamanMetodologi,
};

function tandaiNav(rute) {
  document.querySelectorAll('.navigasi a').forEach((tautan) => {
    const cocok = rute === '' ? tautan.dataset.rute === '' : rute.startsWith(tautan.dataset.rute) && tautan.dataset.rute !== '';
    tautan.classList.toggle('aktif', cocok);
  });
}

function tampilkan() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const [rute, param] = hash.split('/');
  tandaiNav(rute);
  if (rute === 'provinsi' && param) {
    const p = cariProvinsi(param);
    layar.innerHTML = p ? halamanDetailProvinsi(p) : halamanProvinsi();
    if (!p) pasangTabelProvinsi();
  } else {
    const halaman = RUTE[rute] ?? halamanBeranda;
    layar.innerHTML = halaman();
    if (rute === 'provinsi') pasangTabelProvinsi();
    if (rute === 'jelajah') pasangJelajah();
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', tampilkan);
tampilkan();
