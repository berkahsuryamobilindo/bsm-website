import {getSettings} from '@/lib/settings';
export const metadata={title:'Tentang Kami',alternates:{canonical:'/tentang'}};
export default async function P(){const s=await getSettings();return <article className="wrap sec max-w-3xl space-y-6"><h1>Tentang Kami</h1><p>Berkah Surya Mobilindo (BSM) adalah usaha jual beli mobil bekas di Sleman, berdiri tahun 2026.</p>
<div><h2>Visi</h2><p className="whitespace-pre-line">{s.vision}</p></div>
<div><h2>Misi</h2><ol className="list-decimal pl-5">{s.mission.map((x,i)=><li key={i}>{x}</li>)}</ol></div>
<div><h2>Nilai</h2><p>Keterbukaan, profesionalisme, tanggung jawab, dan hubungan jangka panjang.</p></div></article>}
