import Link from 'next/link';import {notFound} from 'next/navigation';
import {getVehicles,price,rupiah,title,link,links} from '@/lib/data';import {site} from '@/lib/site';import {Cars,Status} from '@/components/ui';import {Gallery} from '@/components/gallery';import {WaButton} from '@/components/wa';import {getSettings} from '@/lib/settings';import {Share} from '@/components/menu';
type P={params:Promise<{slug:string}>};
const find=async(p:P['params'])=>{const {slug}=await p;const all=await getVehicles();return {all,v:all.find(x=>x.slug===slug)}};
export async function generateMetadata({params}:P){const {v}=await find(params);if(!v)return {title:'Unit tidak tersedia'};return {title:title(v),description:`${title(v)}, ${rupiah(price(v))}`,alternates:{canonical:`/mobil/${v.slug}`},...(link(v.mainImage)&&{openGraph:{images:link(v.mainImage)}})}}
export default async function Page({params}:P){const {all,v}=await find(params);if(!v)notFound();const {wa,contactName,email}=await getSettings();
const photos=[...new Set([link(v.mainImage),...links(v.gallery)].filter(Boolean))];const text=`Saya ingin bertanya tentang ${title(v)} (${site.url}/mobil/${v.slug})`;
const chips=[v.year,v.mileage!==undefined&&`${v.mileage.toLocaleString('id-ID')} km`,v.transmission,v.fuelType].filter(Boolean).map(x=>{const t=String(x);return t.endsWith(' km')?t:t.charAt(0).toUpperCase()+t.slice(1)});
const spec:[string,unknown][]=[['Kode stok',v.stockCode],['Merek',v.brand],['Model',v.model],['Varian',v.variant],['Warna',v.color],['Kapasitas mesin',v.engineCapacity&&`${v.engineCapacity} cc`],...Object.entries(v.specifications??{})];
const rel=all.filter(x=>x.id!==v.id&&x.brand===v.brand).slice(0,4);
const panel=(label:string,rows:[string,unknown][],open=false)=>{const r=rows.filter(x=>!!x[1]);return r.length>0&&<details className="card" open={open}><summary className="cursor-pointer font-bold">{label}</summary><dl className="mt-3 grid grid-cols-2 gap-2">{r.map(([k,x])=><div key={k} className="contents"><dt className="text-silver">{k}</dt><dd>{String(x)}</dd></div>)}</dl></details>};
return <div className="wrap max-w-3xl space-y-4 pt-4 pb-14"><Link href="/katalog" className="text-gold2 font-bold">‹ Katalog</Link>
<Gallery photos={photos} spin={links(v.spin360)} name={title(v)}/>
<div><p className="text-gold2 text-3xl font-extrabold">{rupiah(price(v))}</p>{!!v.promotionalPrice&&<p className="text-silver line-through">{rupiah(v.sellingPrice)}</p>}<h1 className="!text-2xl">{title(v)}</h1><Status s={v.publicStatus}/></div>
<ul className="flex flex-wrap gap-2">{chips.map((c,i)=><li key={i} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-bold">{c}</li>)}</ul>
{panel('Spesifikasi',spec,true)}{panel('Kondisi',Object.entries(v.condition??{}))}
{v.description&&<details className="card"><summary className="cursor-pointer font-bold">Deskripsi</summary><p className="mt-3 whitespace-pre-line">{v.description}</p></details>}
<div className="flex flex-wrap gap-3"><a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(title(v))}&body=${encodeURIComponent(text)}`}>Tanya lewat email</a><WaButton wa={wa} name={contactName} text={text} size={50}/>{link(v.videoUrl)&&<a className="btn alt" href={link(v.videoUrl)} target="_blank" rel="noreferrer">Lihat video</a>}<Share/></div>
{rel.length>0&&<section><h2>Kendaraan terkait</h2><Cars items={rel}/></section>}</div>}
