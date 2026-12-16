/* Data tempat + rencana default. Semua koordinat WGS84. */
window.PLACES = [
  { id: "canopea", name: "Canopea", cat: "kopi", area: "Kaliurang", lat: -7.6027114, lng: 110.4232709, dur: 45, hours: "08.00–22.00", note: "Kafe di Jl. Boyong, beberapa menit dari Museum Ullen Sentalu." },
  { id: "pasar-ngasem", name: "Pasar Ngasem", cat: "budaya", area: "Kraton", lat: -7.8084454, lng: 110.3601296, dur: 40, hours: "±05.00–17.00", note: "Pasar tradisional di samping Taman Sari; paling hidup pagi." },
  { id: "caffe-kotagede", name: "Caffe Kota Gede", cat: "kopi", area: "Kotagede", lat: -7.8275, lng: 110.3975, dur: 50, hours: "—", approx: true, note: "Lokasi perkiraan di jantung Kotagede. Konfirmasi lokasi sebelum berangkat." },
  { id: "rumah-yuni", name: "Rumah Yuni", cat: "budaya", area: "Kotagede", lat: -7.8305, lng: 110.3985, dur: 30, hours: "—", approx: true, note: "Kunjungan di Kotagede. Lokasi perkiraan; sesuaikan dengan alamat aslinya." },
  { id: "laguna-depok", name: "Laguna Pantai Depok", cat: "alam", area: "Bantul", lat: -8.0114381, lng: 110.2943019, dur: 120, hours: "±06.00–19.00", note: "Laguna dan deretan warung seafood Pantai Depok." },
  { id: "palka", name: "Palka Art Craft", cat: "belanja", area: "Prawirotaman", lat: -7.8193312, lng: 110.3723264, dur: 40, hours: "10.00–21.30", note: "Concept store kriya daur ulang di Jl. Prawirotaman No. 39." },
  { id: "makmur", name: "MAKMUR Chicken & Soda", cat: "kuliner", area: "Jetis", lat: -7.7807979, lng: 110.3646275, dur: 60, hours: "10.00–21.30", note: "Burger & soda di Pakuningratan. Cek status buka sebelum datang." },
  { id: "prana", name: "Prana Sanctuary", cat: "wellness", area: "Umbulharjo", lat: -7.7940863, lng: 110.3933107, dur: 75, hours: "Kelas sesuai jadwal", note: "Yoga & mat pilates; reservasi via WhatsApp, tidak walk-in." },
  { id: "vindotys", name: "Vindoty's Kitchen and Lab", cat: "kuliner", area: "Gamping", lat: -7.7640983, lng: 110.3411033, dur: 60, hours: "±07.00–22.00", note: "All-day dining di Nusupan, Trihanggo. Rekomendasi sarapan." },
  { id: "ugm", name: "UGM", cat: "olahraga", area: "Sleman", lat: -7.7713, lng: 110.3778, dur: 50, hours: "24 jam", note: "Morning run di kawasan kampus; parkir dekat Balairung." },
  { id: "hayati", name: "Hayati Specialty Coffee", cat: "kopi", area: "Demangan", lat: -7.7813383, lng: 110.3921918, dur: 45, hours: "±07.00–22.00", note: "Specialty coffee & roastery di Demangan Baru." },
  { id: "jagongan", name: "Jagongan Coffee Roasters", cat: "kopi", area: "Sewon", lat: -7.8499179, lng: 110.3497063, dur: 50, hours: "08.00–23.00", note: "Roastery favorit di Jl. Jogoripon, Sewon." },
  { id: "samasta", name: "Samasta Coffee", cat: "kopi", area: "Condongcatur", lat: -7.7422727, lng: 110.4048259, dur: 45, hours: "±09.00–22.00", note: "Kafe bernuansa sawah di Pondok, Condongcatur." },
  { id: "artomoro", name: "Ayam Pedas Artomoro", cat: "kuliner", area: "Palagan", lat: -7.7319609, lng: 110.3784064, dur: 60, hours: "±10.00–22.00", note: "Ayam bakar pedas di Jl. Palagan, KM 7,8. Rekomendasi makan siang/malam." },
  { id: "wangi-lab", name: "WANGI LAB Heritage", cat: "belanja", area: "Gowongan", lat: -7.7831444, lng: 110.3668194, dur: 40, hours: "±09.00–21.00", note: "Parfum custom & suvenir di Jl. Margo Utomo, dekat Tugu." },
  { id: "tekoff", name: "Tekoff Coffee & Roastery", cat: "kopi", area: "Sagan", lat: -7.7800274, lng: 110.3787585, dur: 45, hours: "±07.00–22.00", note: "Kopi & teh di Sagan Timur, dekat kampus." },
  { id: "bakmi-gandhok", name: "Bakmi Gandhok Kadipaten", cat: "kuliner", area: "Kotagede", lat: -7.8094672, lng: 110.3570753, dur: 60, hours: "16.00–22.00", note: "Makan malam; buka sore, bukan sarapan." },
  { id: "space-roastery", name: "Space Roastery ONE", cat: "kopi", area: "Mangkubumi", lat: -7.7852554, lng: 110.3665428, dur: 40, hours: "24 jam", note: "Kedai kopi 24 jam di Jl. P. Mangkubumi No. 77." },
  { id: "kopicham", name: "Kopicham Urban Kopitiam", cat: "kuliner", area: "Palagan", lat: -7.7317913, lng: 110.3787465, dur: 50, hours: "07.00–22.00", note: "Kopitiam Malaysia di Jl. Palagan." },
  { id: "gesing", name: "Gesing Wonderland", cat: "alam", area: "Gunungkidul", lat: -8.1087046, lng: 110.4681938, dur: 150, hours: "±06.00–18.00", note: "Pantai & bianglala di Gesing, Panggang. Perjalanan paling jauh.", famous: true },
  { id: "taman-sari", name: "Kampung Wisata Taman Sari", cat: "budaya", area: "Kraton", lat: -7.8100553, lng: 110.3593012, dur: 90, hours: "09.00–15.00", note: "Situs istana air Keraton; datang sebelum siang.", famous: true },
  { id: "pandansari", name: "Pantai Pandansari", cat: "alam", area: "Bantul", lat: -7.9884928, lng: 110.280243, dur: 100, hours: "24 jam", note: "Pantai dengan mercusuar. Diasumsikan sebagai 'pantai sari' di daftar." },
  { id: "gang-soka", name: "Gang Soka", cat: "belanja", area: "Kotagede", lat: -7.8296722, lng: 110.3963361, dur: 40, hours: "±09.00–17.00", note: "Gang perak Kotagede, deretan toko kriya dan perak." },
  { id: "kopi-klotok", name: "Warung Kopi Klotok", cat: "kuliner", area: "Kaliurang", lat: -7.6703429, lng: 110.4213061, dur: 50, hours: "06.30–22.00", note: "Sarapan tradisional di Jl. Kaliurang KM 16. Rekomendasi sarapan." },
  { id: "kopi-merapi", name: "Warung Kopi Merapi", cat: "kopi", area: "Kaliurang", lat: -7.6025943, lng: 110.4458789, dur: 40, hours: "07.00–24.00", note: "Kopi lereng Merapi di Jl. Kaliurang KM 20." },
  { id: "bunker", name: "Bunker Kaliadem", cat: "alam", area: "Merapi", lat: -7.5828014, lng: 110.4476823, dur: 40, hours: "24 jam", note: "Bunker vulkanik Kaliadem; area terbuka 24 jam." },
  { id: "buku-akik", name: "Buku Akik", cat: "belanja", area: "Kaliurang", lat: -7.6992964, lng: 110.4165455, dur: 40, hours: "10.00–18.30", note: "Toko buku independen di Jl. Kaliurang KM 13." },
  { id: "omore", name: "OMORE Coffee", cat: "kopi", area: "Palagan", lat: -7.7350407, lng: 110.3773223, dur: 40, hours: "08.00–23.00", note: "Matcha & kopi di Jl. Palagan No. 38A." },
  { id: "lega-legi", name: "Lega Legi Kopi & Resto", cat: "kuliner", area: "Palagan", lat: -7.7319105, lng: 110.3773621, dur: 50, hours: "±08.00–22.00", note: "Kopi & resto di Randugowang, jalur Palagan." },
  { id: "ullen", name: "Museum Ullen Sentalu", cat: "budaya", area: "Kaliurang", lat: -7.5976483, lng: 110.4233962, dur: 90, hours: "08.30–16.00", note: "Museum budaya Jawa di Jl. Boyong.", famous: true },

  /* Tempat terkenal & di sekitar rute — untuk opsi tambah destinasi */
  { id: "malioboro", name: "Malioboro", cat: "belanja", area: "Kota", lat: -7.7937525, lng: 110.3657077, dur: 60, hours: "24 jam", note: "Jalan legendaris untuk belanja dan jajan malam.", famous: true },
  { id: "keraton", name: "Keraton Yogyakarta", cat: "budaya", area: "Kraton", lat: -7.8054425, lng: 110.3642465, dur: 90, hours: "08.00–15.00", note: "Keraton Ngayogyakarta Hadiningrat; cek jadwal tutup.", famous: true },
  { id: "vredeburg", name: "Benteng Vredeburg", cat: "budaya", area: "Kota", lat: -7.800293, lng: 110.3661642, dur: 60, hours: "08.00–16.00", note: "Museum benteng di seberang Malioboro.", famous: true },
  { id: "sonobudoyo", name: "Museum Sonobudoyo", cat: "budaya", area: "Kota", lat: -7.8021367, lng: 110.3637812, dur: 60, hours: "08.00–16.00", note: "Museum budaya Jawa di sisi Alun-Alun Utara.", famous: true },
  { id: "taman-pintar", name: "Taman Pintar", cat: "budaya", area: "Kota", lat: -7.8007921, lng: 110.3673424, dur: 90, hours: "09.00–16.00", note: "Taman sains interaktif, cocok untuk keluarga.", famous: true },
  { id: "alun-alun-kidul", name: "Alun-Alun Kidul", cat: "kuliner", area: "Kraton", lat: -7.8118414, lng: 110.3632035, dur: 45, hours: "24 jam", note: "Alun-alun dengan lampu hias dan jajanan malam.", famous: true },
  { id: "gembira-loka", name: "Gembira Loka Zoo", cat: "alam", area: "Kota", lat: -7.8055165, lng: 110.3970178, dur: 120, hours: "08.00–16.00", note: "Kebun binatang keluarga di timur kota.", famous: true },
  { id: "prambanan", name: "Candi Prambanan", cat: "budaya", area: "Prambanan", lat: -7.7522269, lng: 110.4915331, dur: 120, hours: "06.30–17.00", note: "Candi Hindu terbesar di Indonesia.", famous: true },
  { id: "ratu-boko", name: "Ratu Boko", cat: "budaya", area: "Prambanan", lat: -7.7694111, lng: 110.488535, dur: 90, hours: "06.00–17.00", note: "Situs istana di bukit dengan panorama.", famous: true },
  { id: "parangtritis", name: "Pantai Parangtritis", cat: "alam", area: "Bantul", lat: -8.024608, lng: 110.3298045, dur: 90, hours: "24 jam", note: "Pantai ikonik selatan Yogyakarta.", famous: true },
  { id: "gumuk-pasir", name: "Gumuk Pasir Parangkusumo", cat: "alam", area: "Bantul", lat: -8.018355, lng: 110.3195234, dur: 45, hours: "24 jam", note: "Padang pasir vulkanik di tepi Parangtritis.", famous: true },
  { id: "heha-sky-view", name: "HeHa Sky View", cat: "alam", area: "Gunungkidul", lat: -7.8491296, lng: 110.4782259, dur: 60, hours: "10.00–22.00", note: "Spot pandang kota dari bukit Patuk.", famous: true },
  { id: "obelix-hills", name: "Obelix Hills", cat: "alam", area: "Prambanan", lat: -7.8068969, lng: 110.5214454, dur: 60, hours: "10.00–22.00", note: "Bukit dengan pemandangan kota dan sunset.", famous: true },
  { id: "kalibiru", name: "Kalibiru", cat: "alam", area: "Kulon Progo", lat: -7.8072986, lng: 110.1261135, dur: 90, hours: "07.00–17.00", note: "Spot foto di atas perbukitan Kulon Progo.", famous: true },
  { id: "merapi-park", name: "Merapi Park", cat: "alam", area: "Sleman", lat: -7.6209386, lng: 110.4219092, dur: 60, hours: "08.00–17.00", note: "Taman miniatur dunia di lereng Merapi.", famous: true },
  { id: "pasar-kotagede", name: "Pasar Kotagede", cat: "belanja", area: "Kotagede", lat: -7.8283312, lng: 110.3997949, dur: 30, hours: "05.00–17.00", note: "Pasar tradisional di jantung Kotagede.", famous: true },
  { id: "sate-klathak", name: "Sate Klathak Pak Pong", cat: "kuliner", area: "Bantul", lat: -7.8712496, lng: 110.3872742, dur: 45, hours: "10.00–21.00", note: "Sate kambing tusuk jeruji besi, khas Bantul.", famous: true },
  { id: "gudeg-yu-djum", name: "Gudeg Yu Djum", cat: "kuliner", area: "Kota", lat: -7.8044999, lng: 110.3667968, dur: 45, hours: "06.00–21.00", note: "Gudeg legendaris di kawasan Wijilan.", famous: true },
  { id: "raminten", name: "House of Raminten", cat: "kuliner", area: "Kota", lat: -7.7851643, lng: 110.3713574, dur: 60, hours: "10.00–23.00", note: "Restoran Jawa dengan suasana unik.", famous: true },
  { id: "bakpia-pathok", name: "Bakpia Pathok 25", cat: "belanja", area: "Kota", lat: -7.7968817, lng: 110.3609549, dur: 20, hours: "07.00–21.00", note: "Oleh-oleh bakpia khas Pathuk.", famous: true },
  { id: "hutan-pinus", name: "Hutan Pinus Mangunan", cat: "alam", area: "Bantul", lat: -7.9259164, lng: 110.43034, dur: 60, hours: "07.00–17.00", note: "Hutan pinus dengan deretan spot foto.", famous: true },
  { id: "jomblang", name: "Goa Jomblang", cat: "alam", area: "Gunungkidul", lat: -8.028688, lng: 110.6383381, dur: 120, hours: "08.00–14.00", note: "Gua vertikal dengan cahaya surga; reservasi.", famous: true },
  { id: "timang", name: "Pantai Timang", cat: "alam", area: "Gunungkidul", lat: -8.1760933, lng: 110.6624768, dur: 120, hours: "08.00–17.00", note: "Pantai karang dengan gondola tradisional.", famous: true },
  { id: "heha-ocean", name: "HeHa Ocean View", cat: "alam", area: "Gunungkidul", lat: -8.1060664, lng: 110.4615101, dur: 90, hours: "08.00–20.00", note: "Pemandangan laut dari tebing Gunungkidul.", famous: true },
  { id: "tugu", name: "Tugu Yogyakarta", cat: "budaya", area: "Kota", lat: -7.7828, lng: 110.3671, dur: 20, hours: "24 jam", note: "Tugu Pal Putih, ikon kota Yogyakarta.", famous: true },

  /* Viral TikTok/Threads, Sep–Des 2026 */
  { id: "kebun-amarilis", name: "Taman Bunga Amarilis", cat: "alam", area: "Patuk", lat: -7.8563245, lng: 110.4991167, dur: 60, hours: "±07.00–17.00", note: "Viral TikTok Nov 2026; mekar setahun sekali.", viral: true },
  { id: "teras-menoreh", name: "Teras Menoreh", cat: "alam", area: "Kulon Progo", lat: -7.7148918, lng: 110.2166556, dur: 75, hours: "±08.00–21.00", note: "Viral Threads & TikTok Nov 2026; kopi/resto view Menoreh.", viral: true },
  { id: "pantai-glagah", name: "Pantai Glagah", cat: "alam", area: "Kulon Progo", lat: -7.9119427, lng: 110.0647339, dur: 90, hours: "24 jam", note: "Viral Threads Nov 2026; ramai hingga malam.", viral: true },
  { id: "ibarbo-park", name: "Ibarbo Park", cat: "alam", area: "Sleman", lat: -7.6850212, lng: 110.3389997, dur: 120, hours: "09.00–21.00", note: "Viral TikTok 180K likes; taman kota bertema kartun.", viral: true },
  { id: "tumpeng-menoreh", name: "Tumpeng Menoreh", cat: "alam", area: "Kulon Progo", lat: -7.6473461, lng: 110.1439892, dur: 90, hours: "24 jam", note: "Viral TikTok Nov 2026; mountain coaster & kebun teh Nglinggo.", viral: true },
  { id: "wonderville", name: "Wonderville Kville", cat: "alam", area: "Kaliurang", lat: -7.6223125, lng: 110.4134375, dur: 90, hours: "±09.00–21.00", note: "Viral TikTok Nov 2026; playground baru di Kville Kaliurang.", viral: true },
  { id: "oase-malioboro", name: "OASE Malioboro", cat: "budaya", area: "Malioboro", lat: -7.7883752, lng: 110.3667647, dur: 75, hours: "±10.00–22.00", note: "Viral TikTok Nov 2026; atraksi seni-budaya-teknologi Malioboro.", viral: true },
  { id: "blue-butter", name: "Blue Butter Malioboro", cat: "kuliner", area: "Malioboro", lat: -7.7913149, lng: 110.3613635, dur: 45, hours: "±10.00–22.00", note: "Viral TikTok Okt 2026; pastry & kucing raksasa dekat Malioboro.", viral: true },
  { id: "stonehenge", name: "Stonehenge Yogyakarta", cat: "alam", area: "Sleman", lat: -7.6024184, lng: 110.4474119, dur: 45, hours: "07.30–17.00", note: "Viral TikTok Nov 2026; spot foto ala Stonehenge di Cangkringan.", viral: true },
  { id: "titik-tentram", name: "Titik Tentram", cat: "alam", area: "Bantul", lat: -7.849112, lng: 110.458176, dur: 60, hours: "15.00–22.00", note: "Viral TikTok Nov 2026; spot sunset di Piyungan.", viral: true },
  { id: "rolas-intimate", name: "Rolas Intimate Coffee", cat: "kopi", area: "Sleman", lat: -7.678958, lng: 110.4069131, dur: 60, hours: "08.00–22.00", note: "Viral TikTok Nov 2026; kafe sawah di Pakem.", viral: true },
  { id: "on-the-rock", name: "On The Rock Drini", cat: "alam", area: "Gunungkidul", lat: -8.1363125, lng: 110.5793125, dur: 90, hours: "07.00–22.00", note: "Viral TikTok Sep–Nov 2026; resto tebing Pantai Drini.", viral: true },
  { id: "pictniq", name: "PictNiq Land", cat: "alam", area: "Gunungkidul", lat: -7.8415631, lng: 110.4845991, dur: 90, hours: "08.00–17.00", note: "Viral TikTok Nov 2026; taman foto di Ngoro-oro.", viral: true },

  /* Rekomendasi kuliner liburan akhir tahun */
  { id: "pulen-ponti", name: "Pulen & Kopi Ponti", cat: "kuliner", area: "Sambisari", lat: -7.7717336, lng: 110.4454718, dur: 45, hours: "±07.00–21.00", note: "Rekomendasi sarapan; Jl. Sambisari." },
  { id: "warung-pojok-mbak-yuni", name: "Warung Pojok Mbak Yuni", cat: "kuliner", area: "Prawirotaman", lat: -7.787461, lng: 110.3702633, dur: 45, hours: "±06.00–15.00", note: "Rekomendasi sarapan; dekat Prawirotaman." },
  { id: "soto-kridosono", name: "Soto Kridosono", cat: "kuliner", area: "Kotabaru", lat: -7.7860546, lng: 110.3763164, dur: 45, hours: "±06.00–14.00", note: "Rekomendasi sarapan; Jl. Juadi No.29, Kotabaru." },
  { id: "soto-dalbe", name: "Soto Ayam Pak Dalbe", cat: "kuliner", area: "Kotabaru", lat: -7.7832387, lng: 110.3743403, dur: 45, hours: "±06.00–13.00", note: "Rekomendasi sarapan; Jl. Jend. Sudirman No.52." },
  { id: "soto-kadipiro", name: "Soto Kadipiro", cat: "kuliner", area: "Godean", lat: -7.8006662, lng: 110.3462144, dur: 45, hours: "±06.00–21.00", note: "Rekomendasi sarapan; legendaris sejak 1921, Jl. Godean." },
  { id: "gudeg-sagan", name: "Gudeg Sagan", cat: "kuliner", area: "Sagan", lat: -7.7778655, lng: 110.3796461, dur: 45, hours: "±06.00–22.00", note: "Rekomendasi sarapan; kawasan Sagan." },
  { id: "nasi-tempong-mas-rio", name: "Nasi Tempong Warung Mas Rio", cat: "kuliner", area: "Sambisari", lat: -7.7717448, lng: 110.4466775, dur: 45, hours: "±10.00–21.00", note: "Rekomendasi makan siang & malam; Jl. Sambisari." },
  { id: "legit-dapur-kebun", name: "Legit Dapur dan Kebun", cat: "kuliner", area: "Sleman", lat: -7.735519, lng: 110.3991977, dur: 60, hours: "±08.00–21.00", note: "Rekomendasi makan siang; konsep dapur & kebun." },
  { id: "racikan-resto", name: "Racikan Resto", cat: "kuliner", area: "Kota", lat: -7.791657, lng: 110.387183, dur: 60, hours: "±08.00–22.00", note: "Rekomendasi makan siang; Resto Racikan & Kopi Ponti." },
  { id: "dapur-manado", name: "Dapur Manado", cat: "kuliner", area: "Kota", lat: -7.7912846, lng: 110.3848276, dur: 60, hours: "±10.00–21.00", note: "Rekomendasi makan siang; masakan Manado." },
  { id: "roka-ramen", name: "Roka Ramen", cat: "kuliner", area: "Mergangsan", lat: -7.8173525, lng: 110.3812194, dur: 45, hours: "±10.00–22.00", note: "Rekomendasi makan siang; ramen." },
  { id: "los-ciken", name: "LOS CIKEN - Jakal", cat: "kuliner", area: "Jakal", lat: -7.7636024, lng: 110.3779786, dur: 45, hours: "±10.00–22.00", note: "Rekomendasi makan siang; tersedia GoFood (cabang Jakal)." },
  { id: "ayam-tojoyo", name: "Ayam Goreng Tojoyo 3", cat: "kuliner", area: "Gejayan", lat: -7.7829566, lng: 110.386623, dur: 45, hours: "±10.00–21.00", note: "Rekomendasi makan siang; cabang Gejayan." },
  { id: "yammie-patuk", name: "Yammie Pathuk", cat: "kuliner", area: "Pathuk", lat: -7.7932706, lng: 110.3582542, dur: 45, hours: "±08.00–20.00", note: "Rekomendasi makan siang; mie pipih khas Pathuk." },
  { id: "pawon-tempuran", name: "Pawon Tempuran by Toto Dahar", cat: "kuliner", area: "Sleman", lat: -7.7255205, lng: 110.401684, dur: 60, hours: "±10.00–22.00", note: "Rekomendasi makan malam; masakan Jawa." },
  { id: "gudeg-bu-tekluk", name: "Gudeg Bromo Bu Tekluk", cat: "kuliner", area: "Sagan", lat: -7.7737295, lng: 110.3895916, dur: 45, hours: "±06.00–21.00", note: "Rekomendasi makan malam; gudeg Bromo." },
  { id: "gudeg-mercon-yuyah", name: "Gudeg Mercon Yu Yah", cat: "kuliner", area: "Kota", lat: -7.7619542, lng: 110.3615875, dur: 60, hours: "±17.00–24.00", note: "Rekomendasi makan malam; gudeg pedas." },
  { id: "sate-klatak-mbah-joyo", name: "Sate Klatak Mbah Joyo Palagan", cat: "kuliner", area: "Palagan", lat: -7.708846, lng: 110.3858275, dur: 45, hours: "±11.00–22.00", note: "Rekomendasi makan siang/malam; Jl. Palagan KM 10, Ngaglik." }
];

window.DEFAULT_STATE = {
  base: {
    name: "Kos putri Bu Tuti",
    lat: -7.7906912,
    lng: 110.3877051
  },
  transportMode: "motor",
  travelers: 2,
  motorRental: "beat",
  days: [
    {
      date: "2026-12-23",
      start: "09:30",
      returnToBase: true,
      stops: [
        { id: "wangi-lab", dur: 40 },
        { id: "space-roastery", dur: 40 },
        { id: "makmur", dur: 60 },
        { id: "taman-sari", dur: 90 },
        { id: "pasar-ngasem", dur: 40 }
      ]
    },
    {
      date: "2026-12-24",
      start: "09:00",
      returnToBase: true,
      stops: [
        { id: "gang-soka", dur: 40 },
        { id: "rumah-yuni", dur: 30 },
        { id: "caffe-kotagede", dur: 50 },
        { id: "prana", dur: 75 },
        { id: "palka", dur: 40 },
        { break: true, label: "Makan siang di Prawirotaman", dur: 90 },
        { id: "jagongan", dur: 50 },
        { id: "bakmi-gandhok", dur: 60 }
      ]
    },
    {
      date: "2026-12-25",
      start: "06:45",
      returnToBase: true,
      stops: [
        { id: "kopi-klotok", dur: 50 },
        { id: "bunker", dur: 40 },
        { id: "kopi-merapi", dur: 40 },
        { id: "ullen", dur: 90 },
        { id: "canopea", dur: 45 },
        { id: "buku-akik", dur: 40 },
        { id: "lega-legi", dur: 50 },
        { id: "omore", dur: 40 },
        { id: "kopicham", dur: 40, opt: true },
        { id: "artomoro", dur: 60 }
      ]
    },
    {
      date: "2026-12-26",
      start: "06:30",
      returnToBase: true,
      stops: [
        { id: "gesing", dur: 150 },
        { id: "samasta", dur: 45 }
      ]
    },
    {
      date: "2026-12-27",
      start: "08:30",
      returnToBase: true,
      stops: [
        { id: "pandansari", dur: 100 },
        { id: "laguna-depok", dur: 120 },
        { id: "vindotys", dur: 60 }
      ]
    },
    {
      date: "2026-12-28",
      start: "06:00",
      returnToBase: true,
      stops: [
        { id: "ugm", dur: 50 },
        { id: "hayati", dur: 45 },
        { id: "tekoff", dur: 45 },
        { id: "kopicham", dur: 60 }
      ]
    }
  ]
};