import Link from 'next/link';import {getVehicles,price} from '@/lib/data';import {Cars,Empty} from '@/components/ui';
export const metadata={title:'Katalog Mobil Bekas',alternates:{canonical:'/katalog'}};
export default async function P({searchParams}:{searchParams:Promise<Record<string,string|undefined>>}){
const q=await searchParams;const all=await getVehicles();
const items=all.filter(v=>`${v.brand} ${v.model} ${v.variant??''}`.toLowerCase().includes((q.cari??'').toLowerCase())&&(!q.merek||v.brand===q.merek)&&(!q.tahun||v.year===+q.tahun)&&(!q.transmisi||v.transmission===q.transmisi)&&(!q.bbm||v.fuelType===q.bbm)&&(!q.min||price(v)>=+q.min)&&(!q.max||price(v)<=+q.max));
if(q.urut==='murah')items.sort((a,b)=>price(a)-price(b));if(q.urut==='mahal')items.sort((a,b)=>price(b)-price(a));
const n=Math.max(12,+(q.tampil??12)||12);
const sel=(name:string,label:string,opts:(string|number)[])=><label>{label}<select name={name} defaultValue={q[name]??''}><option value="">Semua</option>{opts.map(o=><option key={o}>{o}</option>)}</select></label>;
const brands=[...new Set(all.map(v=>v.brand))];const years=[...new Set(all.map(v=>v.year))].sort((a,b)=>b-a);
return <div className="wrap sec"><h1 className="mb-6">Katalog</h1>
<details key={JSON.stringify(q)} open={Object.keys(q).some(k=>k!=='tampil'&&!!q[k])} className="card mb-6"><summary className="cursor-pointer text-lg font-bold">Filter &amp; urutkan</summary><form className="mt-4 grid gap-3 sm:grid-cols-4"><label>Cari<input name="cari" defaultValue={q.cari} placeholder="Merek, model, tipe"/></label>{sel('merek','Merek',brands)}{sel('tahun','Tahun',years)}{sel('transmisi','Transmisi',['manual','automatic','cvt'])}{sel('bbm','Bahan bakar',['bensin','diesel','hybrid','listrik'])}<label>Harga minimum<input type="number" name="min" min="0" defaultValue={q.min}/></label><label>Harga maksimum<input type="number" name="max" min="0" defaultValue={q.max}/></label>
<label>Urutkan<select name="urut" defaultValue={q.urut}><option value="">Terbaru</option><option value="murah">Harga terendah</option><option value="mahal">Harga tertinggi</option></select></label><button className="btn">Terapkan</button><Link href="/katalog" className="btn alt text-center">Hapus filter</Link></form></details>
{items.length?<Cars items={items.slice(0,n)}/>:<Empty>{all.length?'Tidak ada unit yang cocok. Ubah atau hapus filter.':'Belum ada unit yang dipublikasikan.'}</Empty>}
{items.length>n&&<Link className="btn alt mt-6" scroll={false} href={{query:{...q,tampil:n+12}}}>Muat lebih banyak</Link>}</div>}
