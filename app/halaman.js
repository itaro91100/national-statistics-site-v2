// Perender halaman — setiap halaman mengembalikan HTML lengkap untuk #layar.
// Data dari angka.js & daerah.js; grafik dari grafik.js.
import {
  TAHUN, PENDUDUK, PDB_NOMINAL, PDB_TUMBUH, INFLASI, TPT, MISKIN, IPM, HARAPAN_HIDUP,
  EKSPOR, IMPOR, SEKTOR_2024, TUJUAN_EKSPOR_2024, PULAU_PENDUDUK_2024, PIRAMIDA_2024,
  SOROTAN, KESEHATAN, PENDIDIKAN, KERJA, LINGKUNGAN, formatID,
} from './angka.js';
import { PROVINSI, PULAU, urutkanProvinsi } from './daerah.js';
import { batangVertikal, garisTren, donat, batangPeringkat, piramida } from './grafik.js';

function kartuSorotan(k) {
  const kelas = k.arah === 'naik' ? 'naik' : k.arah === 'turun' ? 'turun' : 'netral';
  return `<article class="kartu-angka">
    <div class="label">${k.label}</div>
    <div class="nilai">${k.nilai} <small>${k.satuan}</small></div>
    <div class="delta ${kelas}">${k.delta}</div>
    <div class="sumber">Sumber: ${k.sumber}</div>
  </article>`;
}

function kartuFakta(d) {
  return `<div class="poin"><b>${d.nilai}</b><span>${d.label}</span><br><span>${d.cat} — ${d.sumber}</span></div>`;
}

function judulHalaman(judul, ringkas, sumber) {
  return `<div class="judul-halaman"><div><h1>${judul}</h1><p class="ringkas">${ringkas}</p></div>
    <span class="lencana-sumber">${sumber}</span></div>`;
}

function tahunTerakhir(n) {
  return TAHUN.slice(-n);
}

export function halamanBeranda() {
  const lima = urutkanProvinsi('penduduk').slice(0, 5);
  return `${judulHalaman('Indonesia dalam Angka',
    'Satu tempat untuk angka-angka yang menjelaskan Indonesia: 281,6 juta jiwa di 38 provinsi, ekonomi terbesar di Asia Tenggara, dan perubahan yang sedang berjalan.',
    'Data terbaru: 2024 · BPS')}
  <section class="pita-angka" aria-label="Indikator utama">${SOROTAN.map(kartuSorotan).join('')}</section>
  <div class="baris dua">
    <section class="panel"><h2>Pertumbuhan penduduk, 2015–2024</h2>
      <p class="sub">Juta jiwa · Sensus Penduduk 2020 &amp; proyeksi BPS</p>
      ${garisTren({ label: TAHUN.map(String), nilai: PENDUDUK, warna: '#a41623', format: (v) => formatID(v) })}
      <p class="keterangan">Penduduk bertambah ±2,9 juta jiwa per tahun; separuh lebih tinggal di Pulau Jawa.</p></section>
    <section class="panel"><h2>PDB menurut lapangan usaha</h2>
      <p class="sub">Pangsa PDB harga berlaku, 2024 · BPS</p>
      ${donat({ item: SEKTOR_2024 })}
      <p class="keterangan">Industri pengolahan tetap penyumbang terbesar: 18,9% dari PDB.</p></section>
  </div>
  <div class="baris dua">
    <section class="panel"><h2>Provinsi terpadat, 2024</h2>
      <p class="sub">Juta jiwa · BPS — klik nama provinsi untuk detailnya</p>
      ${batangPeringkat({ item: lima.map((p) => [p.nama, p.penduduk]), satuan: 'jt', warna: '#1d5c8a' })}
      <p class="keterangan">Jawa Barat, Jawa Timur, dan Jawa Tengah menampung 46% penduduk Indonesia.</p></section>
    <section class="panel"><h2>Penduduk menurut pulau, 2024</h2>
      <p class="sub">Juta jiwa · BPS</p>
      ${batangPeringkat({ item: PULAU_PENDUDUK_2024, satuan: 'jt', warna: '#1e6b4a' })}
      <p class="keterangan">Jawa menampung 155,5 juta jiwa — 55% dari seluruh penduduk.</p></section>
  </div>
  <div class="baris dua-sama">
    <section class="kartu-fakta"><h2>Sorotan 2024</h2>
      <ul>
        <li><b>Inflasi 1,57%</b> — terendah sejak 2020, di bawah sasaran Bank Indonesia 2,5% ±1%.</li>
        <li><b>Ekspor US$264,7 miliar</b> dengan surplus dagang US$31,0 miliar.</li>
        <li><b>IPM 75,02</b> — kategori tinggi, naik 0,63 poin dari 2023.</li>
        <li><b>Stunting turun ke 19,8%</b> dari 21,5% setahun sebelumnya.</li>
      </ul></section>
    <section class="panel"><h2>Pertumbuhan ekonomi, 2015–2024</h2>
      <p class="sub">% per tahun · BPS</p>
      ${batangVertikal({ label: TAHUN.map(String), nilai: PDB_TUMBUH, warna: '#1e6b4a', tinggi: 180, format: (v) => formatID(v, 2) + '%' })}
      <p class="keterangan">Ekonomi tumbuh di atas 5% tiga tahun berturut-turut (2022–2024).</p></section>
  </div>`;
}

export function halamanPenduduk() {
  return `${judulHalaman('Penduduk & Demografi',
    'Siapa kita, berapa banyak, di mana tinggal, dan bagaimana struktur umur bangsa yang sedang menikmati bonus demografi.',
    'Sumber: BPS, 2024')}
  <section class="pita-angka" aria-label="Indikator penduduk">
    ${kartuSorotan(SOROTAN[0])}
    ${kartuSorotan({ label: 'Laju tumbuh', nilai: '1,00', satuan: '% per tahun', delta: 'turun dari 1,49% (2010–2020)', arah: 'turun', sumber: 'BPS, 2024' })}
    ${kartuSorotan({ label: 'Usia median', nilai: '30,9', satuan: 'tahun', delta: 'setengah penduduk di bawah 31 tahun', arah: 'netral', sumber: 'BPS, 2024' })}
    ${kartuSorotan({ label: 'Rasio ketergantungan', nilai: '41,3', satuan: 'per 100 usia kerja', delta: 'bonus demografi masih berjalan', arah: 'netral', sumber: 'BPS, 2024' })}
  </section>
  <div class="baris dua">
    <section class="panel"><h2>Piramida penduduk, 2024</h2>
      <p class="sub">Juta jiwa per kelompok umur · BPS</p>
      ${piramida({ kelompok: PIRAMIDA_2024 })}
      <p class="keterangan">Piramida masih lebar di bawah: kelompok 10–19 tahun adalah yang terbesar.</p></section>
    <section class="panel"><h2>Pertumbuhan penduduk, 2015–2024</h2>
      <p class="sub">Juta jiwa · BPS</p>
      ${garisTren({ label: TAHUN.map(String), nilai: PENDUDUK, warna: '#a41623', format: (v) => formatID(v) })}
      <p class="keterangan">Dari 255,6 juta (2015) menjadi 281,6 juta (2024).</p>
      <h3>Di mana orang tinggal?</h3>
      ${batangPeringkat({ item: PULAU_PENDUDUK_2024, satuan: 'jt', warna: '#1e6b4a' })}
      <p class="keterangan">Kepadatan tertinggi: DKI Jakarta ±14.400 jiwa/km²; terendah: Papua Pegunungan ±49 jiwa/km².</p></section>
  </div>
  <div class="baris dua-sama">
    <section class="panel"><h2>IPM naik sepuluh tahun terakhir</h2>
      <p class="sub">Indeks Pembangunan Manusia · BPS</p>
      ${garisTren({ label: TAHUN.map(String), nilai: IPM, warna: '#1d5c8a', format: (v) => formatID(v, 2) })}
      <p class="keterangan">IPM naik dari 69,55 (2015) ke 75,02 (2024) — naik 5,47 poin dalam satu dekade.</p></section>
    <section class="panel"><h2>Harapan hidup makin panjang</h2>
      <p class="sub">Tahun · BPS</p>
      ${garisTren({ label: TAHUN.map(String), nilai: HARAPAN_HIDUP, warna: '#1e6b4a', format: (v) => formatID(v, 2) })}
      <p class="keterangan">Bayi lahir 2024 diperkirakan hidup 74,23 tahun — naik hampir 4 tahun dari 2015.</p></section>
  </div>`;
}

export function halamanEkonomi() {
  return `${judulHalaman('Ekonomi & Perdagangan',
    'Seberapa besar ekonomi Indonesia, dari mana ia tumbuh, dan ke mana barang-barang kita pergi.',
    'Sumber: BPS · Bank Indonesia · Kemendag, 2024')}
  <section class="pita-angka" aria-label="Indikator ekonomi">
    ${kartuSorotan(SOROTAN[1])}
    ${kartuSorotan(SOROTAN[2])}
    ${kartuSorotan(SOROTAN[3])}
    ${kartuSorotan({ label: 'Surplus dagang', nilai: 'US$31,0', satuan: 'miliar', delta: 'ekspor US$264,7 M − impor US$233,7 M', arah: 'naik', sumber: 'BPS, 2024' })}
  </section>
  <div class="baris dua">
    <section class="panel"><h2>Pertumbuhan ekonomi, 2015–2024</h2>
      <p class="sub">% per tahun · BPS — 2020: kontraksi pandemi −2,07%</p>
      ${batangVertikal({ label: TAHUN.map(String), nilai: PDB_TUMBUH, warna: '#1e6b4a', format: (v) => formatID(v, 2) + '%' })}
      <p class="keterangan">Konsumsi rumah tangga menyumbang ±54% PDB dari sisi pengeluaran.</p></section>
    <section class="panel"><h2>PDB menurut lapangan usaha</h2>
      <p class="sub">Pangsa PDB harga berlaku, 2024 · BPS</p>
      ${donat({ item: SEKTOR_2024 })}
      <p class="keterangan">Lima sektor teratas menyumbang 62,4% dari seluruh PDB.</p></section>
  </div>
  <div class="baris dua">
    <section class="panel"><h2>Ekspor vs impor barang, 2015–2024</h2>
      <p class="sub">US$ miliar · BPS / Kemendag</p>
      ${garisTren({ label: TAHUN.map(String), nilai: EKSPOR, warna: '#a41623', format: (v) => 'US$' + formatID(v, 0) + ' M' })}
      ${garisTren({ label: TAHUN.map(String), nilai: IMPOR, warna: '#1d5c8a', format: (v) => 'US$' + formatID(v, 0) + ' M' })}
      <p class="keterangan"><span class="legenda"><span><i style="background:#a41623"></i>Ekspor</span><span><i style="background:#1d5c8a"></i>Impor</span></span></p>
      <p class="keterangan">Neraca dagang surplus lima tahun berturut-turut (2020–2024).</p></section>
    <section class="panel"><h2>Tujuan ekspor utama, 2024</h2>
      <p class="sub">US$ miliar · Kemendag / BPS</p>
      ${batangPeringkat({ item: TUJUAN_EKSPOR_2024, satuan: 'M US$', warna: '#a41623', format: (v) => formatID(v, 1) })}
      <p class="keterangan">Tiongkok menyerap 22,5% ekspor Indonesia; AS kedua dengan 9,9%.</p>
      <h3>Inflasi, 2015–2024</h3>
      ${garisTren({ label: TAHUN.map(String), nilai: INFLASI, warna: '#c98a1b', tinggi: 150, format: (v) => formatID(v, 2) + '%' })}
      <p class="keterangan">Inflasi 2024 (1,57%) adalah yang terendah dalam satu dekade.</p></section>
  </div>`;
}

export function halamanKesehatan() {
  return `${judulHalaman('Kesehatan',
    'Seberapa sehat bangsa ini: dari stunting balita sampai cakupan jaminan kesehatan nasional.',
    'Sumber: Kemenkes (SSGI) · BPS · BPJS Kesehatan, 2024')}
  <section class="pita-angka" aria-label="Indikator kesehatan">
    ${kartuSorotan(SOROTAN[6])}
    ${kartuSorotan(SOROTAN[7])}
    ${kartuSorotan({ label: 'Stunting balita', nilai: '19,8', satuan: '%', delta: '▼ dari 21,5% (2023)', arah: 'turun', sumber: 'Kemenkes SSGI, 2024' })}
    ${kartuSorotan({ label: 'Kematian bayi', nilai: '16', satuan: 'per 1.000 lahir hidup', delta: 'turun dari 21 (2015)', arah: 'turun', sumber: 'BPS, 2023' })}
  </section>
  <div class="baris dua">
    <section class="panel"><h2>Harapan hidup, 2015–2024</h2>
      <p class="sub">Tahun · BPS</p>
      ${garisTren({ label: TAHUN.map(String), nilai: HARAPAN_HIDUP, warna: '#1e6b4a', format: (v) => formatID(v, 2) })}
      <p class="keterangan">Harapan hidup naik 3,6 tahun dalam satu dekade; perempuan hidup ±3,7 tahun lebih lama dari laki-laki.</p>
      <h3>IPM menurut provinsi — 5 tertinggi, 2024</h3>
      ${batangPeringkat({ item: urutkanProvinsi('ipm').slice(0, 5).map((p) => [p.nama, p.ipm]), warna: '#1d5c8a', format: (v) => formatID(v, 2) })}
      <p class="keterangan">IPM tertinggi DKI Jakarta (82,36); terendah Papua Pegunungan (58,83). Selisih 23,5 poin.</p></section>
    <section class="panel"><h2>Fakta kesehatan 2024</h2>
      <p class="sub">Setiap angka mencantumkan sumbernya</p>
      <div class="poin-penting">${KESEHATAN.map(kartuFakta).join('')}</div>
      <p class="keterangan">JKN kini menjangkau hampir seluruh penduduk — salah satu program jaminan kesehatan terbesar di dunia.</p></section>
  </div>`;
}

export function halamanPendidikan() {
  return `${judulHalaman('Pendidikan',
    'Berapa lama anak Indonesia bersekolah, dan seberapa jauh mereka sampai.',
    'Sumber: BPS · Kemendikdasmen · Kemendiktisaintek, 2024')}
  <section class="pita-angka" aria-label="Indikator pendidikan">
    ${kartuSorotan({ label: 'Rata-rata lama sekolah', nilai: '9,03', satuan: 'tahun', delta: '▲ dari 8,77 (2023)', arah: 'naik', sumber: 'BPS, 2024' })}
    ${kartuSorotan({ label: 'Harapan lama sekolah', nilai: '13,15', satuan: 'tahun', delta: 'setara SMA + 1 tahun kuliah', arah: 'netral', sumber: 'BPS, 2023' })}
    ${kartuSorotan({ label: 'Melek huruf 15+', nilai: '96,5', satuan: '%', delta: 'naik dari 94,9% (2015)', arah: 'naik', sumber: 'BPS, 2024' })}
    ${kartuSorotan({ label: 'Perguruan tinggi', nilai: '4.500+', satuan: 'PTN & PTS aktif', delta: 'di 38 provinsi', arah: 'netral', sumber: 'Kemendiktisaintek, 2024' })}
  </section>
  <div class="baris dua">
    <section class="panel"><h2>Harapan hidup &amp; sekolah berjalan seiring</h2>
      <p class="sub">IPM naik karena pendidikan dan kesehatan membaik bersama · BPS</p>
      ${garisTren({ label: TAHUN.map(String), nilai: IPM, warna: '#1d5c8a', format: (v) => formatID(v, 2) })}
      <p class="keterangan">Setiap kenaikan 1 tahun rata-rata lama sekolah berkorelasi dengan IPM yang lebih tinggi di tingkat provinsi.</p>
      <h3>IPM terendah — pekerjaan rumah pendidikan</h3>
      ${batangPeringkat({ item: urutkanProvinsi('ipm', true).slice(0, 5).map((p) => [p.nama, p.ipm]), warna: '#a41623', format: (v) => formatID(v, 2) })}
      <p class="keterangan">Lima provinsi dengan IPM terendah semuanya berada di Papua.</p></section>
    <section class="panel"><h2>Fakta pendidikan 2024</h2>
      <p class="sub">Setiap angka mencantumkan sumbernya</p>
      <div class="poin-penting">${PENDIDIKAN.map(kartuFakta).join('')}</div>
      <p class="keterangan">Wajib belajar 12 tahun: partisipasi murni SMA terus naik, tetapi kesenjangan antarprovinsi masih lebar.</p></section>
  </div>`;
}

export function halamanKerja() {
  return `${judulHalaman('Ketenagakerjaan',
    'Siapa yang bekerja, di mana, dan berapa banyak yang masih mencari kerja.',
    'Sumber: BPS (Sakernas), 2024')}
  <section class="pita-angka" aria-label="Indikator ketenagakerjaan">
    ${kartuSorotan(SOROTAN[4])}
    ${kartuSorotan({ label: 'Angkatan kerja', nilai: '152,11', satuan: 'juta orang', delta: 'TPAK 70,63%', arah: 'netral', sumber: 'BPS, Agu 2024' })}
    ${kartuSorotan({ label: 'Pekerja informal', nilai: '57,9', satuan: '%', delta: 'dari total yang bekerja', arah: 'netral', sumber: 'BPS, Feb 2024' })}
    ${kartuSorotan({ label: 'UMP tertinggi 2025', nilai: 'Rp5,40', satuan: 'juta / bulan', delta: 'DKI Jakarta', arah: 'netral', sumber: 'Pemprov DKI, 2025' })}
  </section>
  <div class="baris dua">
    <section class="panel"><h2>Pengangguran turun sepuluh tahun terakhir</h2>
      <p class="sub">Tingkat pengangguran terbuka, % · BPS (Agustus)</p>
      ${garisTren({ label: TAHUN.map(String), nilai: TPT, warna: '#a41623', format: (v) => formatID(v, 2) + '%' })}
      <p class="keterangan">Puncak pandemi 7,07% (2020); Agustus 2024 kembali ke 4,91% — terendah dalam satu dekade.</p>
      <h3>Pengangguran tertinggi menurut provinsi, Agu 2024</h3>
      ${batangPeringkat({ item: urutkanProvinsi('tpt').slice(0, 5).map((p) => [p.nama, p.tpt]), satuan: '%', warna: '#a41623', format: (v) => formatID(v, 2) })}
      <p class="keterangan">Banten tertinggi (7,02%); Bali terendah (2,44%).</p></section>
    <section class="panel"><h2>Fakta ketenagakerjaan 2024</h2>
      <p class="sub">Setiap angka mencantumkan sumbernya</p>
      <div class="poin-penting">${KERJA.map(kartuFakta).join('')}</div>
      <p class="keterangan">Selisih UMP tertinggi dan terendah 2025 mencapai Rp3,16 juta per bulan.</p></section>
  </div>`;
}

export function halamanLingkungan() {
  return `${judulHalaman('Lingkungan & Energi',
    'Hutan, listrik, energi, dan jejak yang ditinggalkan ekonomi terhadap alam.',
    'Sumber: KLHK · Kementerian ESDM · SKK Migas, 2023–2024')}
  <section class="pita-angka" aria-label="Indikator lingkungan">
    ${kartuSorotan({ label: 'Kawasan hutan', nilai: '120,6', satuan: 'juta ha', delta: '±63% luas daratan', arah: 'netral', sumber: 'KLHK, 2023' })}
    ${kartuSorotan({ label: 'Rasio elektrifikasi', nilai: '99,8', satuan: '%', delta: 'hampir semua rumah tangga', arah: 'naik', sumber: 'ESDM, 2024' })}
    ${kartuSorotan({ label: 'Energi terbarukan', nilai: '±19', satuan: '% bauran primer', delta: 'target 23% pada 2025', arah: 'netral', sumber: 'ESDM, 2023' })}
    ${kartuSorotan({ label: 'Produksi batu bara', nilai: '775', satuan: 'juta ton', delta: 'tertinggi dalam sejarah', arah: 'naik', sumber: 'ESDM, 2024' })}
  </section>
  <div class="baris dua">
    <section class="panel"><h2>Fakta lingkungan &amp; energi</h2>
      <p class="sub">Setiap angka mencantumkan sumbernya</p>
      <div class="poin-penting">${LINGKUNGAN.map(kartuFakta).join('')}</div>
      <p class="keterangan">Indonesia adalah produsen batu bara terbesar ketiga dunia sekaligus pemilik hutan hujan tropis terluas ketiga.</p></section>
    <section class="panel"><h2>Kemiskinan menurut pulau, 2024</h2>
      <p class="sub">% penduduk miskin · BPS, Maret 2024 — lingkungan dan kesejahteraan saling terkait</p>
      ${batangPeringkat({ item: [
        ['Papua Pegunungan', 33.58], ['Papua Tengah', 26.03], ['Papua', 25.12],
        ['Papua Barat', 20.89], ['NTT', 19.02], ['Maluku', 16.24], ['Gorontalo', 15.22],
      ], satuan: '%', warna: '#a41623', format: (v) => formatID(v, 2) })}
      <p class="keterangan">Kemiskinan tertinggi terkonsentrasi di Papua; terendah di Bali (4,06%).</p></section>
  </div>`;
}

export function halamanProvinsi() {
  const tab = PULAU.map((p) => `<button class="tombol ringan" data-pulau="${p}" aria-pressed="${p === 'Semua'}">${p}</button>`).join('');
  return `${judulHalaman('38 Provinsi',
    'Bandingkan seluruh provinsi: penduduk, IPM, kemiskinan, dan pengangguran. Klik judul kolom untuk mengurutkan, ketik untuk mencari, pilih pulau untuk memfilter.',
    'Sumber: BPS, 2024')}
  <section class="panel">
    <div class="kontrol">
      <div><label for="cari-provinsi">Cari provinsi</label>
        <input type="search" id="cari-provinsi" placeholder="cth: Jawa Barat" autocomplete="off"></div>
      <div><label>Urutkan</label>
        <select id="urut-provinsi">
          <option value="penduduk">Penduduk terbanyak</option>
          <option value="ipm">IPM tertinggi</option>
          <option value="miskin">Kemiskinan tertinggi</option>
          <option value="tpt">Pengangguran tertinggi</option>
          <option value="nama">Nama A–Z</option>
        </select></div>
    </div>
    <div class="tab-pulau" role="group" aria-label="Filter pulau">${tab}</div>
    <div class="bungkus-tabel"><table id="tabel-provinsi">
      <thead><tr>
        <th data-kolom="nama">Provinsi</th><th data-kolom="pulau">Pulau</th>
        <th data-kolom="penduduk">Penduduk (jt)</th><th data-kolom="ipm">IPM</th>
        <th data-kolom="miskin">Miskin (%)</th><th data-kolom="tpt">TPT (%)</th>
      </tr></thead>
      <tbody id="badan-tabel-provinsi"></tbody>
    </table></div>
    <p class="hasil-cari" id="hasil-cari"></p>
    <p class="keterangan">Penduduk 2024 (BPS) · IPM 2024 (BPS) · Kemiskinan Maret 2024 (BPS) · TPT Agustus 2024 (BPS). Klik nama provinsi untuk halaman detailnya.</p>
  </section>`;
}

export function barisProvinsi(daftar) {
  return daftar.map((p) => `<tr>
    <td><a href="#/provinsi/${p.slug}">${p.nama}</a></td>
    <td>${p.pulau}</td>
    <td>${formatID(p.penduduk)}</td>
    <td>${formatID(p.ipm, 2)}</td>
    <td>${formatID(p.miskin, 2)}</td>
    <td>${formatID(p.tpt, 2)}</td>
  </tr>`).join('');
}

export function halamanDetailProvinsi(p) {
  const peringkatPenduduk = urutkanProvinsi('penduduk').findIndex((x) => x.slug === p.slug) + 1;
  const peringkatIpm = urutkanProvinsi('ipm').findIndex((x) => x.slug === p.slug) + 1;
  const peringkatMiskin = urutkanProvinsi('miskin').findIndex((x) => x.slug === p.slug) + 1;
  return `<div class="kop-provinsi">
    <span class="pulau-tag">Pulau ${p.pulau}</span>
    <h1>${p.nama}</h1>
    <p>Ibu kota: ${p.ibukota} · Peringkat penduduk #${peringkatPenduduk} dari 38 · Peringkat IPM #${peringkatIpm} dari 38</p>
  </div>
  <section class="pita-angka" aria-label="Indikator provinsi">
    ${kartuSorotan({ label: 'Penduduk', nilai: formatID(p.penduduk), satuan: 'juta jiwa', delta: `peringkat #${peringkatPenduduk} dari 38`, arah: 'netral', sumber: 'BPS, 2024' })}
    ${kartuSorotan({ label: 'IPM', nilai: formatID(p.ipm, 2), satuan: p.ipm >= 75 ? 'kategori tinggi' : 'kategori sedang', delta: `peringkat #${peringkatIpm} dari 38`, arah: 'netral', sumber: 'BPS, 2024' })}
    ${kartuSorotan({ label: 'Kemiskinan', nilai: formatID(p.miskin, 2), satuan: '%', delta: peringkatMiskin <= 10 ? 'termasuk 10 tertinggi' : 'di bawah rata-rata nasional 9,03%', arah: 'netral', sumber: 'BPS, Mar 2024' })}
    ${kartuSorotan({ label: 'Pengangguran', nilai: formatID(p.tpt, 2), satuan: '%', delta: p.tpt > 4.91 ? 'di atas rata-rata nasional 4,91%' : 'di bawah rata-rata nasional 4,91%', arah: 'netral', sumber: 'BPS, Agu 2024' })}
  </section>
  <div class="baris dua">
    <section class="panel"><h2>${p.nama} dibanding provinsi lain</h2>
      <p class="sub">IPM 2024 · BPS — lima provinsi di sekitar ${p.nama}</p>
      ${batangPeringkat({ item: (() => {
        const urut = urutkanProvinsi('ipm');
        const idx = urut.findIndex((x) => x.slug === p.slug);
        const awal = Math.max(0, Math.min(idx - 2, 33));
        return urut.slice(awal, awal + 5).map((x) => [x.nama + (x.slug === p.slug ? ' ★' : ''), x.ipm]);
      })(), warna: '#1d5c8a', format: (v) => formatID(v, 2) })}
      <p class="keterangan">★ menandai ${p.nama}. IPM nasional 2024: 75,02.</p></section>
    <section class="panel"><h2>Kemiskinan di sekitar ${p.nama}</h2>
      <p class="sub">% penduduk miskin, Maret 2024 · BPS</p>
      ${batangPeringkat({ item: (() => {
        const urut = urutkanProvinsi('miskin');
        const idx = urut.findIndex((x) => x.slug === p.slug);
        const awal = Math.max(0, Math.min(idx - 2, 33));
        return urut.slice(awal, awal + 5).map((x) => [x.nama + (x.slug === p.slug ? ' ★' : ''), x.miskin]);
      })(), satuan: '%', warna: '#a41623', format: (v) => formatID(v, 2) })}
      <p class="keterangan">Kemiskinan nasional Maret 2024: 9,03%.</p>
      <p><a href="#/provinsi">← Kembali ke semua provinsi</a> · <a href="#/jelajah">Bandingkan di Jelajah Data →</a></p></section>
  </div>`;
}

export function halamanJelajah() {
  return `${judulHalaman('Jelajah Data',
    'Pilih indikator dan rentang tahun, ganti jenis grafik, lalu bandingkan dua provinsi mana pun pada indikator yang sama.',
    'Sumber: BPS, 2015–2024')}
  <section class="panel">
    <div class="kontrol">
      <div><label for="pilih-indikator">Indikator nasional</label>
        <select id="pilih-indikator"></select></div>
      <div><label for="pilih-rentang">Rentang tahun</label>
        <select id="pilih-rentang">
          <option value="2015">2015–2024 (10 tahun)</option>
          <option value="2020">2020–2024 (5 tahun)</option>
          <option value="2022">2022–2024 (3 tahun)</option>
        </select></div>
      <div><label>Jenis grafik</label>
        <div class="grup-tombol">
          <button class="tombol ringan" id="grafik-garis" aria-pressed="true">Garis</button>
          <button class="tombol ringan" id="grafik-batang" aria-pressed="false">Batang</button>
        </div></div>
    </div>
    <div id="wadah-grafik-jelajah"></div>
    <p class="keterangan" id="keterangan-jelajah"></p>
  </section>
  <section class="panel">
    <h2>Bandingkan dua provinsi</h2>
    <p class="sub">Pilih dua provinsi dan satu indikator — grafik batang berpasangan akan muncul di bawah.</p>
    <div class="kontrol">
      <div><label for="banding-a">Provinsi A</label><select id="banding-a"></select></div>
      <div><label for="banding-b">Provinsi B</label><select id="banding-b"></select></div>
      <div><label for="banding-metrik">Indikator</label>
        <select id="banding-metrik">
          <option value="penduduk">Penduduk (juta jiwa)</option>
          <option value="ipm">IPM</option>
          <option value="miskin">Kemiskinan (%)</option>
          <option value="tpt">Pengangguran (%)</option>
        </select></div>
    </div>
    <div id="wadah-banding"></div>
    <p class="keterangan">Sumber: BPS, 2024. Bandingkan misalnya DKI Jakarta dengan Papua Pegunungan untuk melihat kesenjangan IPM 23,5 poin.</p>
  </section>`;
}

export function halamanMetodologi() {
  return `${judulHalaman('Sumber & Metode',
    'Dari mana angka-angka situs ini berasal, bagaimana mereka dihitung, dan apa batasnya.',
    'Terakhir diperbarui: November 2026')}
  <div class="baris dua">
    <section class="panel"><h2>Sumber data</h2>
      <ul class="daftar-sumber">
        <li><b>BPS — Statistics Indonesia</b>: penduduk, PDB, inflasi, pengangguran, kemiskinan, IPM, harapan hidup, ekspor-impor, dan seluruh angka provinsi.</li>
        <li><b>Bank Indonesia</b>: sasaran inflasi dan konteks kebijakan moneter.</li>
        <li><b>Kementerian Keuangan</b>: konteks APBN dan belanja negara.</li>
        <li><b>Kementerian Perdagangan</b>: tujuan ekspor utama.</li>
        <li><b>Kementerian Kesehatan (SSGI)</b>: prevalensi stunting balita.</li>
        <li><b>Kementerian ESDM &amp; KLHK</b>: elektrifikasi, bauran energi, batu bara, kawasan hutan, dan sampah.</li>
        <li><b>BPJS Kesehatan</b>: cakupan peserta JKN.</li>
      </ul>
      <p class="keterangan">Situs ini proyek independen dan tidak berafiliasi dengan BPS atau instansi pemerintah mana pun.</p></section>
    <section class="panel"><h2>Catatan metode</h2>
      <div class="catatan"><p><b>Pembulatan.</b> Angka ditampilkan dengan satu atau dua desimal; total persentase dapat berbeda ±0,1 poin dari 100% karena pembulatan.</p>
      <p><b>Estimasi vs sensus.</b> Jumlah penduduk 2020 berasal dari Sensus Penduduk; tahun lain dari proyeksi penduduk BPS.</p>
      <p><b>Kemiskinan &amp; pengangguran.</b> Kemiskinan diukur Maret setiap tahun (Susenas); pengangguran diukur Februari dan Agustus (Sakernas).</p>
      <p><b>IPM.</b> Komposit dari harapan hidup, harapan &amp; rata-rata lama sekolah, dan pengeluaran per kapita yang disesuaikan.</p>
      <p><b>Provinsi baru.</b> Empat provinsi di Papua (Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya) terbentuk 2022; angka 2024 memakai batas wilayah terbaru.</p></div></section>
  </div>
  <section class="panel"><h2>Cara memakai situs ini</h2>
    <p><b>Beranda</b> merangkum delapan indikator utama. <b>Penduduk, Ekonomi, Kesehatan, Pendidikan, Ketenagakerjaan,</b> dan <b>Lingkungan</b> mendalami satu tema dengan grafik deret waktu. <b>Provinsi</b> membandingkan 38 provinsi dalam satu tabel yang bisa dicari, diurutkan, dan difilter per pulau — klik nama provinsi untuk halaman detailnya. <b>Jelajah Data</b> membiarkan Anda memilih indikator, rentang tahun, dan jenis grafik, serta membandingkan dua provinsi mana pun.</p>
    <p class="keterangan">Seluruh situs berjalan dari file statis tanpa jaringan: semua grafik digambar di peramban dari angka yang tersimpan di situs ini sendiri.</p></section>`;
}
