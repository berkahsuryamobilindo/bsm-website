import Link from 'next/link';import {getSettings} from '@/lib/settings';
export const metadata={title:'Layanan',alternates:{canonical:'/layanan'}};
export default async function P(){const {services}=await getSettings();return <div className="wrap sec space-y-4"><h1>Layanan</h1>{services.map(([t,d])=><section key={t} className="card"><h2>{t}</h2><p>{d}</p></section>)}<Link className="btn" href="/kontak">Konsultasi</Link></div>}
