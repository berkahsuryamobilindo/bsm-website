export const site={name:'Berkah Surya Mobilindo',slogan:'Drive with Confidence.',email:'berkahsuryamobilindo@gmail.com',tiktok:'https://www.tiktok.com/@berkahsuryamobilindo',
address:'Jl. Kaliurang No.KM 10,9, Gadingan, Sinduharjo, Kec. Ngaglik, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55581',hours:'Senin–Jumat, 08.00–16.00 WIB',
url:process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`:'http://localhost:3000')};
export const nav=[['/','Beranda'],['/tentang','Tentang Kami'],['/layanan','Layanan'],['/katalog','Katalog'],['/artikel','Artikel'],['/kontak','Kontak']] as const;
export const services=[['Jual mobil bekas','Kami menawarkan unit yang tersedia. Anda memeriksa kondisinya, lalu kedua pihak menyepakati transaksi.'],['Beli mobil Anda','Ajukan mobil Anda kepada BSM untuk diperiksa dan dievaluasi lebih lanjut.'],['Tukar tambah','Tukar kendaraan berdasarkan hasil pemeriksaan dan kesepakatan kedua pihak.']];
export const mapsDir=`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address)}`;
