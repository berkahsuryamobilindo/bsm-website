# Website Berkah Surya Mobilindo
Next.js 16, TypeScript, Tailwind 4, Firebase Realtime Database, Vercel.

## Lokal
`npm ci`, salin `.env.example` ke `.env.local`, lalu `npm run dev`.
Periksa: `npm run typecheck && npm run lint && npm run build`.

## Firebase
1. Buat Realtime Database di asia-southeast1, locked mode. Salin URL-nya ke `NEXT_PUBLIC_FIREBASE_DATABASE_URL`.
2. `npx firebase-tools login`, lalu `npx firebase-tools deploy --only database --project <ID>`.

## Mengisi unit (sementara, lewat Console)
`publicVehicles/<id>`: slug, brand, model, variant, year, sellingPrice (angka), publicStatus (`available`/`reserved`), publishedAt (milidetik, wajib), mainImage (link), gallery (daftar link), spin360 (daftar link berurutan, minimal 8), mileage, transmission (`manual`/`automatic`/`cvt`), fuelType (`bensin`/`diesel`/`hybrid`/`listrik`). Hapus saat terjual. Jangan isi data internal di sini.
Kontak dan info usaha: `settings/public` (lihat `docs/SERAH-TERIMA-ADMIN.md`).

## GitHub dan Vercel
Push ke repository privat `bsm-website`, impor di Vercel (paket Pro), isi kedua environment variable, deploy. `main` = produksi. Domain kustom: Settings > Domains, lalu ubah `NEXT_PUBLIC_SITE_URL`.

## Uji PWA
Buka deployment di Chrome, pilih "Install app", lalu matikan jaringan untuk melihat halaman offline.
