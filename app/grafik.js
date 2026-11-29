// Pembangun grafik SVG — digambar dari angka di angka.js / daerah.js, tanpa pustaka luar.
// Semua grafik mengembalikan string SVG yang bisa disisipkan ke halaman.
function lolos(teks) {
  return String(teks).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function angkaID(nilai, desimal = 1) {
  return Number(nilai).toLocaleString('id-ID', {
    minimumFractionDigits: desimal, maximumFractionDigits: desimal,
  });
}

// Grafik batang vertikal dengan label tahun di bawah dan nilai di atas batang.
// Menangani nilai negatif (mis. kontraksi −2,07% pada 2020) dengan garis nol.
export function batangVertikal({ label, nilai, warna = '#a41623', tinggi = 210, format = (v) => angkaID(v) }) {
  const lebar = Math.max(360, label.length * 62);
  const padAtas = 26, padBawah = 24, padKiri = 8, padKanan = 8;
  const vMin = Math.min(0, ...nilai), vMaks = Math.max(...nilai);
  const rentang = (vMaks - vMin) * 1.12 || 1;
  const badan = tinggi - padAtas - padBawah;
  const yNol = padAtas + badan - ((0 - vMin) / rentang) * badan;
  const celah = (lebar - padKiri - padKanan) / nilai.length;
  const batangLebar = Math.min(42, celah * 0.62);
  let isi = `<line x1="${padKiri}" y1="${yNol.toFixed(1)}" x2="${(lebar - padKanan).toFixed(1)}" y2="${yNol.toFixed(1)}" stroke="#b9ad8d" stroke-width="1"/>`;
  nilai.forEach((v, i) => {
    const t = (badan * Math.abs(v)) / rentang;
    const x = padKiri + celah * i + (celah - batangLebar) / 2;
    const y = v >= 0 ? yNol - t : yNol;
    isi += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${batangLebar.toFixed(1)}" height="${t.toFixed(1)}" rx="3" fill="${warna}"/>`;
    const yLabel = v >= 0 ? y - 6 : y + t + 15;
    isi += `<text x="${(x + batangLebar / 2).toFixed(1)}" y="${yLabel.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14263b">${format(v)}</text>`;
    isi += `<text x="${(x + batangLebar / 2).toFixed(1)}" y="${(tinggi - 7).toFixed(1)}" text-anchor="middle" font-size="11" fill="#4c5d72">${label[i]}</text>`;
  });
  return `<svg class="grafik" viewBox="0 0 ${lebar} ${tinggi}" role="img" aria-label="Grafik batang">${isi}</svg>`;
}

// Grafik garis dengan titik dan label nilai.
export function garisTren({ label, nilai, warna = '#1d5c8a', tinggi = 210, format = (v) => angkaID(v) }) {
  const lebar = Math.max(360, label.length * 62);
  const padAtas = 28, padBawah = 24, padKiri = 38, padKanan = 38;
  const min = Math.min(...nilai), maks = Math.max(...nilai);
  const rentang = (maks - min) * 1.25 || 1;
  const bawah = min - rentang * 0.12;
  const badan = tinggi - padAtas - padBawah;
  const titik = nilai.map((v, i) => {
    const x = padKiri + ((lebar - padKiri - padKanan) * i) / (nilai.length - 1);
    const y = padAtas + badan - ((v - bawah) / rentang) * badan;
    return [x, y];
  });
  const garis = titik.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  let isi = `<path d="${garis}" fill="none" stroke="${warna}" stroke-width="2.5" stroke-linejoin="round"/>`;
  titik.forEach(([x, y], i) => {
    isi += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fffdf7" stroke="${warna}" stroke-width="2"/>`;
    isi += `<text x="${x.toFixed(1)}" y="${(y - 10).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14263b">${format(nilai[i])}</text>`;
    isi += `<text x="${x.toFixed(1)}" y="${(tinggi - 7).toFixed(1)}" text-anchor="middle" font-size="11" fill="#4c5d72">${label[i]}</text>`;
  });
  return `<svg class="grafik" viewBox="0 0 ${lebar} ${tinggi}" role="img" aria-label="Grafik garis">${isi}</svg>`;
}

// Donat dengan legenda di kanan; dipakai untuk pangsa sektor.
export function donat({ item, tinggi = 220 }) {
  const total = item.reduce((s, [, v]) => s + v, 0);
  const r = 82, cx = 105, cy = tinggi / 2;
  const lingkar = 2 * Math.PI * r;
  let mulai = 0, isi = '';
  item.forEach(([, v, warna]) => {
    const bagian = (v / total) * lingkar;
    isi += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${warna}" stroke-width="30" stroke-dasharray="${bagian.toFixed(1)} ${(lingkar - bagian).toFixed(1)}" stroke-dashoffset="${(-mulai).toFixed(1)}"/>`;
    mulai += bagian;
  });
  isi += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="21" font-weight="800" fill="#14263b">100%</text>`;
  isi += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11.5" fill="#4c5d72">PDB 2024</text>`;
  let legenda = '';
  item.forEach(([nama, v, warna], i) => {
    const y = 22 + i * 22;
    legenda += `<rect x="215" y="${y - 11}" width="11" height="11" rx="2" fill="${warna}"/>`;
    legenda += `<text x="232" y="${y}" font-size="12.5" fill="#14263b">${lolos(nama)}</text>`;
    legenda += `<text x="470" y="${y}" text-anchor="end" font-size="12.5" font-weight="700" fill="#14263b">${angkaID(v)}%</text>`;
  });
  return `<svg class="grafik" viewBox="0 0 480 ${tinggi}" role="img" aria-label="Grafik donat">${isi}${legenda}</svg>`;
}

// Batang horizontal berperingkat — dipakai untuk provinsi & tujuan ekspor.
export function batangPeringkat({ item, satuan = '', tinggi = 230, warna = '#1d5c8a', format = (v) => angkaID(v) }) {
  const maks = Math.max(...item.map(([, v]) => v));
  const barisTinggi = Math.min(34, tinggi / item.length);
  let isi = '';
  item.forEach(([nama, v], i) => {
    const y = i * barisTinggi + 4;
    const lebarBatang = ((v / maks) * 235).toFixed(1);
    isi += `<text x="0" y="${(y + 15).toFixed(1)}" font-size="12.5" fill="#14263b">${lolos(nama)}</text>`;
    isi += `<rect x="150" y="${y.toFixed(1)}" width="${lebarBatang}" height="17" rx="3" fill="${warna}"/>`;
    isi += `<text x="${(158 + Number(lebarBatang)).toFixed(1)}" y="${(y + 13).toFixed(1)}" font-size="12.5" font-weight="700" fill="#14263b">${format(v)}${satuan ? ' ' + satuan : ''}</text>`;
  });
  return `<svg class="grafik" viewBox="0 0 480 ${Math.max(60, item.length * barisTinggi + 8)}" role="img" aria-label="Grafik batang peringkat">${isi}</svg>`;
}

// Piramida penduduk: laki-laki ke kiri, perempuan ke kanan.
export function piramida({ kelompok }) {
  const lebar = 480, tengah = 240, barisTinggi = 15;
  const maks = Math.max(...kelompok.map(([, l, p]) => Math.max(l, p)));
  let isi = '';
  kelompok.forEach(([umur, laki, perempuan], i) => {
    const y = i * barisTinggi + 2;
    const lebarL = (laki / maks) * 190;
    const lebarP = (perempuan / maks) * 190;
    isi += `<rect x="${(tengah - lebarL).toFixed(1)}" y="${y}" width="${lebarL.toFixed(1)}" height="11" fill="#1d5c8a"/>`;
    isi += `<rect x="${tengah}" y="${y}" width="${lebarP.toFixed(1)}" height="11" fill="#a41623"/>`;
    isi += `<text x="${(tengah - 6).toFixed(1)}" y="${(y + 9).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#4c5d72">${angkaID(laki)} jt</text>`;
    isi += `<text x="${(tengah + 6).toFixed(1)}" y="${(y + 9).toFixed(1)}" font-size="9.5" fill="#4c5d72">${angkaID(perempuan)} jt</text>`;
    isi += `<text x="${(tengah - 200).toFixed(1)}" y="${(y + 9).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#14263b">${umur}</text>`;
  });
  const tinggi = kelompok.length * barisTinggi + 8;
  isi += `<text x="60" y="${tinggi - 2}" font-size="11" font-weight="700" fill="#1d5c8a">Laki-laki</text>`;
  isi += `<text x="420" y="${tinggi - 2}" text-anchor="end" font-size="11" font-weight="700" fill="#a41623">Perempuan</text>`;
  return `<svg class="grafik" viewBox="0 0 ${lebar} ${tinggi}" role="img" aria-label="Piramida penduduk">${isi}</svg>`;
}

// Sparkline kecil untuk kartu indikator.
export function percik({ nilai, warna = '#1e6b4a', lebar = 120, tinggi = 34 }) {
  const min = Math.min(...nilai), maks = Math.max(...nilai);
  const rentang = maks - min || 1;
  const titik = nilai.map((v, i) => [
    (lebar * i) / (nilai.length - 1),
    4 + (tinggi - 8) * (1 - (v - min) / rentang),
  ]);
  const garis = titik.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${lebar} ${tinggi}" width="${lebar}" height="${tinggi}" aria-hidden="true"><path d="${garis}" fill="none" stroke="${warna}" stroke-width="2"/></svg>`;
}
