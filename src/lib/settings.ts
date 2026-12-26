import {site,services} from '@/lib/site';
import {read,link} from '@/lib/data';
type List<T>=T[]|Record<string,T>;
type Raw={whatsappNumber?:string;contactName?:string;email?:string;address?:string;hours?:string;tiktok?:string;vision?:string;mapsUrl?:string;appleMapsUrl?:string;mission?:List<string>;services?:List<{title:string;description:string}>};
const mission=['Menyediakan pilihan kendaraan bekas sesuai kebutuhan pelanggan.','Mengutamakan keterbukaan informasi mengenai kondisi kendaraan.','Memberikan pelayanan profesional, ramah, dan responsif.','Membangun proses jual beli kendaraan yang jelas dan bertanggung jawab.','Menjalin hubungan jangka panjang dengan pelanggan dan mitra bisnis.'];
export async function getSettings(){
  let d:Raw={};
  try{d=(await read<Raw>('settings/public.json'))??{}}catch{}
  const wa=String(d.whatsappNumber??'62895611324747').replace(/\D/g,'').replace(/^0/,'62');
  const mapsUrl=link(d.mapsUrl)||'https://maps.app.goo.gl/ZJVc49HEt7aHos8dA';
  const appleMapsUrl=link(d.appleMapsUrl)||'https://maps.apple.com/place?place-id=IBF4D2FC9DA8BB6B9&address=Jalan+Kaliurang%2C+Kabupaten+Sleman%2C+Daerah+Istimewa+Yogyakarta%2C+Indonesia&coordinate=-7.715516%2C110.406684&name=Lapangan+Sepak+Bola+Gadingan&_provider=9902';
  return {mapsUrl,appleMapsUrl,wa,waText:wa.replace(/^62(\d{3})(\d{4})(\d+)$/,'+62 $1-$2-$3'),contactName:d.contactName??'Michael',
    email:d.email||site.email,address:d.address||site.address,hours:d.hours||site.hours,tiktok:link(d.tiktok)||site.tiktok,
    vision:d.vision||'Menjadi showroom jual beli mobil bekas yang dipercaya masyarakat melalui pelayanan profesional, informasi kendaraan yang transparan, serta pengalaman transaksi yang nyaman dan bertanggung jawab.',
    mission:d.mission?Object.values(d.mission):mission,
    services:d.services?Object.values(d.services).map(s=>[s.title,s.description]):services};
}
