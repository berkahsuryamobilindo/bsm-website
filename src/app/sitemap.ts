import {site,nav} from '@/lib/site';import {getVehicles,getArticles} from '@/lib/data';
export const dynamic='force-dynamic';
export default async function s(){const [v,a]=await Promise.all([getVehicles(),getArticles()]);return [...nav.map(([p])=>p as string),...v.map(x=>`/mobil/${x.slug}`),...a.map(x=>`/artikel/${x.slug}`)].map(p=>({url:site.url+p}))}
