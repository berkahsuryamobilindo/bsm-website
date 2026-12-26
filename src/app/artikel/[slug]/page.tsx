/* eslint-disable @next/next/no-img-element */
import {Gallery} from '@/components/gallery';import {notFound} from 'next/navigation';import {getArticles,link,links,date} from '@/lib/data';
type P={params:Promise<{slug:string}>};
const find=async(p:P['params'])=>{const {slug}=await p;return (await getArticles()).find(a=>a.slug===slug)};
export async function generateMetadata({params}:P){const a=await find(params);return {title:a?.title??'Artikel tidak ditemukan',description:a?.excerpt}}
export default async function Page({params}:P){const a=await find(params);if(!a)notFound();return <article className="wrap sec max-w-3xl"><h1 className="mb-2">{a.title}</h1><p className="text-silver mb-6 text-sm">{[a.category,date(a.publishedAt)].filter(Boolean).join(' · ')}</p>{link(a.coverImage)&&<img src={link(a.coverImage)} alt="" className="mb-6 w-full rounded-3xl"/>}{a.excerpt&&<p className="mb-4 text-lg">{a.excerpt}</p>}<div className="whitespace-pre-line">{a.body}</div>{links(a.gallery).length>0&&<div className="mt-8"><Gallery photos={links(a.gallery)} spin={[]} name={a.title}/></div>}</article>}
