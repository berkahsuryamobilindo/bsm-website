/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import {Vehicle,price,rupiah,title,link,links} from '@/lib/data';
export const Empty=({children}:{children:React.ReactNode})=><div className="card text-silver">{children}</div>;
export const Status=({s}:{s:string})=><span className="text-gold2 text-sm">{s==='reserved'?'Sedang dipesan':'Tersedia'}</span>;
export function Cars({items}:{items:Vehicle[]}){return <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{items.map(v=>{const photo=link(v.mainImage)||links(v.gallery)[0];return <Link key={v.id} href={`/mobil/${v.slug}`} className="card flex flex-col overflow-hidden !rounded-3xl !p-0">
<div className="relative aspect-[4/3] bg-white/5">{photo?<img src={photo} alt={title(v)} loading="lazy" className="h-full w-full object-cover"/>:<span className="grid h-full place-items-center text-xs text-silver">Foto belum ada</span>}{v.publicStatus==='reserved'&&<span className="absolute left-2 top-2 rounded-full bg-black/80 px-2 py-1 text-xs font-bold text-gold2">Dipesan</span>}</div>
<div className="p-3"><h2 className="!mb-1 line-clamp-2 !text-sm">{title(v)}</h2><p className="text-gold2 text-sm font-extrabold">{rupiah(price(v))}</p></div></Link>})}</div>}
