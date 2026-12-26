type Links=string[]|Record<string,string>;
export function link(u:unknown){
  if(typeof u!=='string')return '';const s=u.trim();
  const d=s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/);
  if(d)return `https://drive.google.com/thumbnail?id=${d[1]}&sz=w1600`;
  return /^(https:\/\/|http:\/\/localhost)/.test(s)?s:'';
}
export const links=(l?:Links)=>Object.values(l??{}).map(link).filter(Boolean);
export type Vehicle={id:string;slug:string;brand:string;model:string;variant?:string;year:number;color?:string;transmission?:string;fuelType?:string;engineCapacity?:number;mileage?:number;sellingPrice:number;promotionalPrice?:number;description?:string;condition?:Record<string,string>;mainImage?:string;gallery?:Links;spin360?:Links;stockCode?:string;specifications?:Record<string,string>;videoUrl?:string;publicStatus:string;isFeatured?:boolean;publishedAt:number};
export type Article={id:string;slug:string;title:string;excerpt?:string;body:string;category?:string;coverImage?:string;gallery?:Links;publishedAt:number};
export async function read<T>(path:string):Promise<T|null>{
  const base=process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL;
  if(!base)return null;
  const r=await fetch(`${base.replace(/\/$/,'')}/${path}`,{cache:'no-store'});
  if(!r.ok)throw new Error(`Database ${r.status}`);
  return r.json() as Promise<T|null>;
}
async function list<T extends {publishedAt:number}>(node:string){
  const d=await read<Record<string,T>>(`${node}.json?orderBy=%22publishedAt%22&limitToLast=200`);
  return Object.entries(d??{}).map(([id,v])=>({...v,id})).sort((a,b)=>b.publishedAt-a.publishedAt);
}
export const getVehicles=async()=>(await list<Vehicle>('publicVehicles')).filter(v=>v.publicStatus==='available'||v.publicStatus==='reserved');
export const getArticles=()=>list<Article>('publicArticles');
export const price=(v:Vehicle)=>v.promotionalPrice||v.sellingPrice;
export const date=(n:number)=>new Date(n).toLocaleDateString('id-ID',{dateStyle:'long',timeZone:'Asia/Jakarta'});
export const rupiah=(n:number)=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n);
export const title=(v:Vehicle)=>[v.brand,v.model,v.variant,v.year].filter(Boolean).join(' ');
