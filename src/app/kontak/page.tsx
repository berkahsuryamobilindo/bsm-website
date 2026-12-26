import {WaButton} from '@/components/wa';import {MapsButton} from '@/components/maps';import {getSettings} from '@/lib/settings';
export const metadata={title:'Kontak dan Lokasi',alternates:{canonical:'/kontak'}};
export default async function P(){const s=await getSettings();return <div className="wrap sec space-y-4"><h1>Kontak</h1><p>{s.address}</p><p>{s.hours}</p>
<WaButton wa={s.wa} name={s.contactName}/>
<p><a href={`mailto:${s.email}`}>{s.email}</a><br/><a href={s.tiktok}>TikTok @{s.tiktok.match(/@([\w.]+)/)?.[1]??'berkahsuryamobilindo'}</a></p><div className="flex gap-3"><a className="btn" href={`mailto:${s.email}`}>Kirim email</a><MapsButton google={s.mapsUrl} apple={s.appleMapsUrl} className="btn alt"/></div><iframe title="Peta lokasi showroom" loading="lazy" className="h-96 w-full rounded-3xl border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`}/></div>}
