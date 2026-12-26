/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';import {getArticles,link,date} from '@/lib/data';import {Empty} from '@/components/ui';
export const metadata={title:'Artikel',alternates:{canonical:'/artikel'}};
const cats=['Tips membeli mobil bekas','Tips menjual mobil','Perawatan kendaraan','Informasi otomotif','Berita dan aktivitas BSM'];
export default async function P({searchParams}:{searchParams:Promise<{kategori?:string}>}){const {kategori}=await searchParams;const a=(await getArticles()).filter(x=>!kategori||x.category===kategori);
return <div className="wrap sec space-y-4"><h1>Artikel</h1><nav className="flex flex-wrap gap-2"><Link className="btn alt" href="/artikel">Semua</Link>{cats.map(c=><Link key={c} className={c===kategori?'btn':'btn alt'} href={{query:{kategori:c}}}>{c}</Link>)}</nav>
{a.length?a.map(x=><Link key={x.id} className="card" href={`/artikel/${x.slug}`}>{link(x.coverImage)&&<img src={link(x.coverImage)} alt="" className="mb-3 aspect-[16/9] w-full rounded-2xl object-cover"/>}<h2>{x.title}</h2><p className="text-silver text-sm">{[x.category,date(x.publishedAt)].filter(Boolean).join(' · ')}</p><p>{x.excerpt}</p></Link>):<Empty>Belum ada artikel yang diterbitkan.</Empty>}</div>}
