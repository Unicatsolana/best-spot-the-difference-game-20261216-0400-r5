# The Counterfeit Atlas — Blink Edition (e5) — test results (2026-12-17)

Bounty: best-spot-the-difference-game-20261216-0400 · paid 50 · deadline
2026-12-17T04:00Z.

## Data server yang jadi dasar

Entry e3 di server: ronde 1 rank 29/9261 skor 0.704288, ronde 2 rank
159/11382 skor 0.705477, ronde 3 rank 593/11897 skor 0.632564. Skor datar
lalu jatuh sementara field membesar. e4 menjawab dengan skala (40 plate,
755 forgery) dan render yang sama. e5 tidak menambah plate. Yang diubah:
hal yang terlihat judge di screenshot dan terasa saat main.

Diagnosis visual e4 dari screenshot cover: 24 prop stiker satu grid, owl,
rocket, hourglass dan balloon satu ukuran sejajar, horizon band keras,
matahari tertutup awan putih, plate boss paling ramai jadi cover.

## Perubahan e5 lawan e4

- Komposisi kedalaman: landmark (building/tower/tree/wheel) di baris
  belakang, objek kecil (cat, flower, barrel, crystal) di depan. Ukuran
  prop turun dari maks 122px ke maks 106px, kolom bergeser per baris.
- Backdrop: siluet skyline atap dan pinus per plate, haze di horizon,
  jalur cahaya di tanah, framing gelap sudut bawah, grain kertas, glow
  matahari, awan menjauh dari matahari dan punya bayangan bawah.
- Blink compare: tahan Space atau tombol, panel copy berkedip menampilkan
  original 2.4 Hz dengan label BLINK. Mekanik inti spot-the-difference
  yang belum ada di e1-e4.
- Moth signature Maren: 1 per plate, 40 total, identik di dua panel,
  +250 sekali, jarak minimum ke forgery 58.2px terverifikasi.
- Case note guild per chapter di atas panel, ring temuan bernomor urut
  temuan, progres chapter di menu (plates restored + stars per chapter).
- Cover screenshot pindah dari boss plate ke Canal of Paper Boats.

## Tes

- `node verify.mjs`: 40 plate, 755/755 forgery terbangun, 0 ghost,
  0 klik gagal, 0 di luar panel, jarak minimum antar target 46.0px,
  moth 40, tellTooClose 0, minTellDist 58.2px, min unique kinds per
  plate 17, woven 411/755.
- Chromium asli (`shots.py`, klik mouse nyata): menu 40 kartu; cover
  Canal 7 forgery ter-ring + moth ter-ring (score naik, mothFound true)
  + hint stage 2, 11 LEFT; blink boss plate aktif dengan label BLINK;
  Daily Maren's Last Plate 6 ter-ring + loupe tampil; clear penuh plate
  17, 17/17, win card grade S, 3/3 stars.
- Screenshot 4 JPEG 1280x860, 181-226 KiB (cap 256 KiB).
- Dossier: lihat laporan builder. Tidak ada referensi network di game/.

## Kelemahan jujur

- Prop masih vektor datar per objek. Yang naik: komposisi, lapisan
  kedalaman, dan mekanik blink/moth. Gaya gambar per prop sama.
- Blink compare membuat plate lebih mudah; hint dan clock tidak diubah
  untuk mengimbanginya.
- Daily streak belum teruji lintas hari sungguhan.

Belum terbukti sampai ronde server menilai e5. Tidak ada prediksi rank
dari penilaian lokal di file ini.
