# BSM: Informasi Website Publik untuk Menyusun Prompt Website Admin

Tugas pembuat prompt: audit dokumen ini, lalu susun prompt Website Admin yang cocok dengan data dan alur di bawah.

## 1. Kondisi saat ini
- Bisnis: Berkah Surya Mobilindo (BSM), jual, beli, dan tukar tambah mobil bekas, Sleman, berdiri 2026.
- Website publik: kode selesai (Next.js 16 App Router, TypeScript, Tailwind 4, hosting Vercel). Hanya membaca data. Belum diuji dengan Firebase asli.
- Database: Firebase Realtime Database SAJA (asia-southeast1). Tanpa Firestore dan tanpa Firebase Storage.
- Foto: hanya link gambar https, jumlah bebas. Tidak ada upload file.
- Website Admin: belum dibuat. Aplikasi dan proyek Vercel terpisah, project Firebase yang sama.
- Pemilik bekerja dari HP (Android/iOS), push lewat Termux. Admin harus nyaman dipakai di HP.

## 2. Struktur data
- `publicVehicles/{id}`: dibaca website publik. Hanya unit available/reserved.
- `adminVehicles/{id}`: (usulan, privat) master semua unit dan status, plus data internal.
- `publicArticles/{id}`: hanya artikel terbit.
- `settings/public`: semua opsional; jika tidak diisi, website memakai nilai bawaan.
  - whatsappNumber (string, format 62...; bawaan 62895611324747; string kosong menyembunyikan tombol)
  - contactName (bawaan Michael), email, address, hours, tiktok (link https), vision (string)
  - mapsUrl dan appleMapsUrl (link https; Apple dipakai di iOS), punya nilai bawaan
  - mission (array string), services (array {title, description}, judul unik)
- `admins/{uid}`: (usulan) true untuk akun admin.

### publicVehicles
| Field | Tipe | Wajib | Catatan |
|---|---|---|---|
| slug | string | ya | unik, mis. merek-model-tahun-kodestok |
| stockCode | string | disarankan | mis. BSM001, tampil di Spesifikasi |
| specifications | object | tidak | label: nilai bebas |
| videoUrl | string | tidak | link video https |
| brand, model | string | ya | dipakai cari dan filter |
| variant, color | string | tidak | |
| year | number | ya | |
| sellingPrice | number | ya | rupiah bulat |
| promotionalPrice | number | tidak | menggantikan harga tampil; hanya promo nyata |
| publicStatus | string | ya | available atau reserved |
| publishedAt | number | ya | milidetik; unit tanpa field ini tidak tampil |
| transmission | string | tidak | manual, automatic, cvt |
| fuelType | string | tidak | bensin, diesel, hybrid, listrik |
| mileage | number | tidak | km |
| engineCapacity | number | tidak | cc |
| description | string | tidak | teks biasa |
| condition | object | tidak | label: keterangan, semua tampil |
| mainImage | string | disarankan | link foto sampul |
| gallery | array string | tidak | link, urutan = urutan geser |
| spin360 | array string | tidak | link berurutan mengelilingi mobil, tanpa batas jumlah |
| isFeatured | boolean | tidak | 3 unit tampil di beranda |

Contoh bentuk (bukan data asli):
```json
{"slug":"merek-model-2022-bsm001","brand":"Merek","model":"Model","year":2022,"sellingPrice":100000000,"publicStatus":"available","publishedAt":1798000000000,"mainImage":"https://contoh/1.jpg","gallery":["https://contoh/2.jpg"]}
```

### publicArticles
slug, title, body (teks biasa), publishedAt (wajib); excerpt, category, coverImage (link), gallery (array link, tanpa batas, tampil sebagai galeri geser) (opsional).
Kategori persis: Tips membeli mobil bekas; Tips menjual mobil; Perawatan kendaraan; Informasi otomotif; Berita dan aktivitas BSM.

## 3. Alur yang harus dipenuhi Admin
1. Login Firebase Authentication (email/password), tanpa pendaftaran publik.
2. Status draft, available, reserved, sold, archived disimpan di adminVehicles.
3. available/reserved: salin HANYA field publik ke publicVehicles dengan id sama. Status lain: hapus dari publicVehicles. Gunakan satu update atomik (multi-path).
4. Data internal (harga beli, margin, pemilik asal, dokumen, nomor polisi, catatan) hanya di adminVehicles.
5. Form foto (tanpa minimum dan maksimum, semua bisa diedit): tambah link sebanyak apa pun, preview, ubah urutan, hapus, pilih sampul, tandai gambar yang gagal dimuat.
6. Link Google Drive berbagi publik dikonversi otomatis oleh website publik, tetapi tidak dijamin; utamakan link gambar langsung.
7. Field kosong tidak disimpan. Tahun dan harga bertipe number.
8. Kelola artikel dan nomor WhatsApp.

## 4. Security Rules
Rules saat ini menutup semua penulisan. Usulan untuk Admin (belum diuji); simpan di satu repository saja agar tidak saling menimpa:
```json
{"rules":{".read":false,".write":false,
"admins":{"$uid":{".read":"auth.uid === $uid"}},
"adminVehicles":{".read":"root.child('admins').child(auth.uid).val() === true",".write":"root.child('admins').child(auth.uid).val() === true"},
"publicVehicles":{".read":true,".write":"root.child('admins').child(auth.uid).val() === true",".indexOn":["slug","publishedAt"]},
"publicArticles":{".read":true,".write":"root.child('admins').child(auth.uid).val() === true",".indexOn":["slug","publishedAt","category"]},
"settings":{"public":{".read":true,".write":"root.child('admins').child(auth.uid).val() === true"}}}}
```
UID admin pertama ditambahkan manual lewat Firebase Console.

## 5. Desain
Liquid glass ala iOS, latar gelap (#08080a), emas #C9A45C, silver #BFC3C9, teks #F5F5F5. Font sistem Apple dengan cadangan Inter, tebal dan halus. Navigasi bawah di HP. Logo resmi tidak boleh diubah.

## 6. Batasan
Jangan mengarang data, nomor, testimoni, garansi, atau klaim. Jangan menaruh service account atau secret di frontend. Lakukan TypeScript, ESLint, dan build, lalu laporkan hasil sebenarnya.

## 7. Hal yang perlu diputuskan
Jumlah akun admin dan peran; tempat menyimpan file foto (penyedia link); domain.

## 8. Daftar yang perlu dibuat di Website Admin
- [ ] Login dan logout, hanya akun di `admins/{uid}`
- [ ] Dashboard: jumlah unit per status
- [ ] Daftar unit: cari, filter status, tambah, edit, hapus dengan konfirmasi
- [ ] Form identitas: stockCode, slug otomatis (unik), brand, model, variant, year, color
- [ ] Form teknis: transmission, fuelType (pilihan tetap), engineCapacity, mileage
- [ ] Form harga: sellingPrice, promotionalPrice
- [ ] Form isi: description, condition (baris label-nilai), specifications (baris label-nilai), videoUrl
- [ ] Foto: mainImage, gallery, spin360 (link bebas; tambah, ubah, urutkan, hapus, preview)
- [ ] Status dan isFeatured; publishedAt diisi otomatis saat pertama terbit
- [ ] Sinkron atomik adminVehicles ke publicVehicles
- [ ] Data internal: harga beli, margin, pemilik asal, dokumen, nomor polisi, catatan (hanya adminVehicles)
- [ ] Artikel: title, slug, excerpt, category, coverImage, body, terbit atau tarik
- [ ] Pengaturan: nomor WhatsApp, nama kontak, email, alamat, link Google Maps dan Apple Maps, jam, TikTok, visi, misi, layanan; isi form awal dengan nilai bawaan
- [ ] Artikel: foto sampul dan galeri via link, tanpa batas
- [ ] Uji Rules, tampilan HP, dan cocokkan tiap field dengan halaman publik

Aturan: Admin tidak membuat input publik di luar field pada bagian 2, karena tidak akan tampil. Data internal sengaja tidak tampil.
Kontak, visi, misi, dan layanan bisa diedit dari Admin. Judul beranda, teks komitmen, proses jual beli, dan logo masih tertulis di kode.
Unit tampil di website publik dibatasi 200 terbaru.
