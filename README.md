# Jogja · 23–28 Desember 2026

Web app itinerary statis untuk liburan Yogyakarta: rencana per hari, jarak rute jalan, jam kunjungan, dan kalkulasi ulang saat urutan atau titik awal diubah.

## Menjalankan

```bash
python3 -m http.server 8765
```

Buka `http://127.0.0.1:8765`. Bisa juga dibuka langsung dari `index.html`, tetapi server lokal lebih aman untuk `localStorage` dan request jarak.

## Fitur

- **Rencana** — 6 hari, tiap hari punya urutan tempat, jam datang/pulang, jarak antar-tempat, total jarak, dan waktu berkendara.
- **Tambah / kurangi destinasi** — tombol `+ Tambah` di header hari dan kartu “Tambah destinasi” di bawah timeline membuka pencarian tempat; daftar diurutkan dari yang terdekat dengan rute hari ini, dengan filter **Terkenal** dan **Viral** (TikTok/Threads Sep–Des 2026). Tombol `×` menghapus destinasi dengan opsi **Urungkan**.
- **Ubah urutan** — tombol naik/turun, hapus, atur durasi kunjungan, ubah jam mulai, ubah jam selesai, dan opsi pulang ke titik awal.
- **Jam selesai** — bisa diatur per hari. Aplikasi menggeser jam mulai agar target selesai tercapai; jika terhalang jam buka/durasi, muncul peringatan.
- **Optimalkan urutan** — nearest-neighbour + 2-opt dengan objektif waktu selesai, memperhitungkan jam buka.
- **Jelajahi** — 86 tempat: 30 tempat dari daftar awal + 25 tempat terkenal + 13 tempat viral (TikTok/Threads Sep–Des 2026) + 18 rekomendasi kuliner (sarapan, makan siang, makan malam). Filter kategori/**Viral**, pencarian, jarak dari titik awal, dan tambah ke hari mana pun.
- **Ubah titik awal** — cari alamat, klik peta, atau isi koordinat. Semua jarak dan jam langsung dihitung ulang.
- **Ekspor PDF** — unduh A4 berisi semua hari, jam mulai–selesai tiap tempat, jarak, dan catatan. Ada juga opsi cetak langsung sebagai fallback.
- **Link Google pendek** — `share.google` dan `maps.app.goo.gl` dibaca lewat serverless function `/api/resolve` di Vercel (aman dari CORS), lalu dicocokkan ke tempat/koordinat. Nama, koordinat, dan alamat ikut terbaca.
- **Peta** — rute jalan per hari (MapLibre GL JS + OpenFreeMap + OSRM), peta semua tempat, dan tombol “Semua titik”. Klik kartu tempat untuk membuka rute ke lokasi itu di Google Maps.
- **Persisten** — rencana dan titik awal disimpan di `localStorage`.

## Sumber jarak

- Jarak/waktu tempuh: OSRM demo (`router.project-osrm.org`), dengan buffer 10% dan cache lokal.
- Jika OSRM tidak tersedia: estimasi garis lurus × 1,32 pada 32 km/jam, ditandai “Perkiraan jarak”.
- Pencarian alamat: Photon (`photon.komoot.io`).
- PDF: jsPDF + AutoTable dari CDN. Jika gagal dimuat, aplikasi membuka dialog cetak browser sebagai fallback.

## Sinkronisasi Supabase

Rencana disinkronkan lewat Supabase (project `tvbcglsaiapbzowyjxqa`), bukan hanya `localStorage`.

- Tabel: `public.trip_state` (`id`, `state` JSONB, `updated_at`).
- Schema + RLS: `supabase/schema.sql` (sudah dijalankan di project).
- Client memakai **publishable key** (aman untuk browser), bukan service role.
- App menarik state saat dibuka, lalu polling tiap 5 detik; perubahan dari perangkat lain masuk tanpa reload.
- Perubahan lokal di-push dengan debounce 400 ms. Konflik memakai **last-write-wins**.
- RLS membatasi akses ke satu `tripId`: `jogja-2026-40edd33b`.
- Kalau tabel/schema belum ada, badge berubah menjadi **Sync gagal** dan app tetap jalan dengan data lokal.

Konfigurasi ada di `config.js` (`supabaseUrl`, `supabaseAnonKey`, `tripId`). Jangan pernah memakai `service_role` key di file ini.

## Estimasi biaya

Setiap tempat punya estimasi **tiket masuk** dan **makan/ngopi per orang**; setiap kali tempat ditambah/dihapus, biaya dihitung ulang otomatis.

- Ringkasan biaya per orang: tiket + F&B + transport.
- Moda transport: motor pribadi, mobil pribadi, sewa mobil lepas kunci, sewa mobil + driver, ojek online, mobil online.
- Transport dihitung dari total jarak rute, jumlah orang, kapasitas kendaraan, BBM, parkir, dan tarif sewa/online. Setiap tempat juga menampilkan estimasi transport leg-nya sendiri.
- Harga acuan Desember 2026: Pertalite Rp10.000/L; sewa mobil lepas kunci mulai ±Rp350 rb/hari; driver ±Rp600 rb/hari; ojek online ±Rp2.500/km; mobil online ±Rp4.500/km.
- Tiket acuan: Prambanan Rp50–75 rb, Taman Sari Rp15–25 rb, Ullen Sentalu Rp50–100 rb, Gembira Loka Rp70–85 rb, Ibarbo Park Rp30–85 rb, On The Rock Rp40 rb, Tumpeng Menoreh Rp49–100 rb, PictNiq Rp30–50 rb.
- Tempat custom dari Google Maps otomatis memakai estimasi kategori; tiket/F&B bisa diisi manual di dialog.
- Semua angka adalah estimasi, bukan harga real-time; belum termasuk penginapan, belanja, dan biaya tak terduga.

## Performa

- Tanpa framework; hanya `app.js`, `data.js`, dan CSS lokal.
- **MapLibre GL JS** dipakai dengan tile vector OpenFreeMap (tanpa API key, atribusi otomatis). Bundle lebih besar dari Leaflet, tetapi label tetap tajam di semua zoom dan tampilan peta lebih rapi.
- **jsPDF + AutoTable** (~450 KB) tidak lagi dimuat saat halaman dibuka — baru diunduh saat tombol **Unduh PDF** ditekan. Jika gagal, otomatis memakai dialog cetak.
- Matriks jarak OSRM ditunda sampai browser idle; UI langsung tampil dengan estimasi, lalu diperbarui.
- Backdrop blur dihapus, tile vector OpenFreeMap dimuat sesuai viewport, dan preconnect dipasang untuk CDN/tile/OSRM.
- Cache-busting: script lokal dimuat dengan `?v=<timestamp>` unik tiap load; `styles.css` tetap berupa `<link>` statis di `<head>` agar render-blocking (tidak FOUC), dan `vercel.json` mengirim `Cache-Control: no-store`; request Supabase/OSRM/Photon memakai `cache: "no-store"`.

## Deploy ke Vercel

Aplikasi ini 100% statis, jadi bisa langsung dideploy tanpa server/function:

1. Import folder ini ke Vercel.
2. Framework preset: **Other**.
3. Build command: kosong. Output directory: `.` (root).
4. Deploy. Semua data rencana/custom place tersimpan di `localStorage` browser.

MapLibre GL JS dimuat dari CDN; jsPDF + AutoTable baru dimuat saat tombol **Unduh PDF** ditekan. OSRM/Photon tetap dipanggil dari browser dan punya fallback estimasi, jadi tidak butuh backend.

## Catatan

- **Titik awal** mengikuti tautan Google Maps yang diberikan: Kos putri Bu Tuti, `-7.7906912, 110.3877051`.
- **25 tempat tambahan** (Malioboro, Prambanan, Ratu Boko, Parangtritis, HeHa, Kalibiru, kuliner legendaris, dll.) memakai koordinat Google Maps/Photon; jam buka dan catatan bersifat ringkas dan bisa berubah.
- **13 tempat viral** diseleksi langsung dari pencarian TikTok dan post Threads Sep–Des 2026: Ibarbo Park (TikTok), Tumpeng Menoreh (TikTok Nov), Wonderville Kville (TikTok Nov), OASE Malioboro (TikTok Nov), Blue Butter Malioboro (TikTok Okt), Stonehenge (TikTok Nov), Titik Tentram (TikTok Nov), Rolas Intimate (TikTok Nov), On The Rock Drini (TikTok Sep–Nov), PictNiq (TikTok Nov), Taman Bunga Amarilis (TikTok Nov), Teras Menoreh (Threads/TikTok Nov), Pantai Glagah (Threads Nov).
- **“Pantai Sari”** tidak ditemukan sebagai nama pantai di DIY; dipetakan ke **Pantai Pandansari** (Bantul). Ganti jika maksudnya pantai lain.
- **Caffe Kota Gede** dan **Rumah Yuni (Kotagede)** tidak punya listing yang cocok; lokasinya perkiraan di Kotagede dan ditandai `Lokasi perkiraan`. Sesuaikan koordinat di `data.js`.
- Jam buka diverifikasi dari Google Maps/Instagram pada Desember 2026; jam yang belum pasti ditandai `±` di kartu tempat.
- **MAKMUR Chicken & Soda** pernah mengumumkan tutup sementara; cek status sebelum datang.
- `Museum Ullen Sentalu` tutup Senin; jadwal berada di hari Jumat.
- Semua data ada di `data.js`; logika di `app.js`.