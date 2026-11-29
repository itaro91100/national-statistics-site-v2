// Statistik Nusantara — penyerahan make.fun (Node 22, stdlib saja).
// Program ini menyerahkan situs statistik nasional Indonesia: menyalin app/
// (situs statis: index.html + gaya + data + grafik + halaman + router) dan
// screenshots/ (render peramban asli dari kode situs sendiri) ke /output,
// lalu menulis /output/dossier.json dengan pustaka make.fun yang divendor.
// Di luar grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const akar = fileURLToPath(new URL('.', import.meta.url));
const tujuan = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Grader mengumpulkan /output sebagai pengguna lain: setiap berkas di bawah
// /output harus bisa dibaca semua pengguna (0644) dan setiap foldernya (0755).
function buatTerbaca(jalur) {
  const info = statSync(jalur);
  if (info.isDirectory()) {
    chmodSync(jalur, 0o755);
    for (const nama of readdirSync(jalur)) buatTerbaca(join(jalur, nama));
  } else {
    chmodSync(jalur, 0o644);
  }
}

mkdirSync(tujuan, { recursive: true });
cpSync(join(akar, 'app'), join(tujuan, 'app'), { recursive: true });
mkdirSync(join(tujuan, 'screenshots'), { recursive: true });
if (existsSync(join(akar, 'screenshots'))) {
  cpSync(join(akar, 'screenshots'), join(tujuan, 'screenshots'), { recursive: true });
}

// Batas yang dipakai scorer (lihat reference/gate.json di kit): teks dossier
// dibatasi 160 KiB; paling banyak 4 tangkapan layar @ 256 KiB; app/ paling
// banyak 993 entri dan 16 MiB — semuanya sudah dipenuhi oleh isi repo ini.
writeFileSync(
  join(tujuan, 'dossier.json'),
  buildDossier(tujuan, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

buatTerbaca(tujuan);
console.log(`Statistik Nusantara diserahkan ke ${tujuan}: app/ + screenshots/ + dossier.json`);
