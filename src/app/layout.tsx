import '@fontsource-variable/inter';import '@fontsource-variable/manrope';import './globals.css';
import type {Metadata,Viewport} from 'next';import Link from 'next/link';import Image from 'next/image';
import {site} from '@/lib/site';import {WaButton} from '@/components/wa';import {getSettings} from '@/lib/settings';import {Menu,ServiceWorker} from '@/components/menu';
const b='/assets/brand';
export const dynamic='force-dynamic';
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:`${site.name} | Jual beli mobil bekas di Sleman`,template:`%s | ${site.name}`},description:'Showroom jual, beli, dan tukar tambah mobil bekas di Jalan Kaliurang, Sleman, Yogyakarta.',
icons:{icon:`${b}/favicon/icon-32.png`,apple:`${b}/favicon/apple-180.png`},openGraph:{siteName:site.name,locale:'id_ID',type:'website',images:`${b}/og.png`},twitter:{card:'summary_large_image'}};
export const viewport:Viewport={themeColor:'#000000',viewportFit:'cover'};
export default async function Layout({children}:{children:React.ReactNode}){const c=await getSettings();
const ld={'@context':'https://schema.org','@type':'AutoDealer',name:site.name,url:site.url,email:c.email,address:c.address,sameAs:[c.tiktok],...(c.wa&&{telephone:'+'+c.wa})};
return <html lang="id" className="scroll-smooth" data-scroll-behavior="smooth"><body>
<div className="liquid" aria-hidden><i/><i/><i/></div>
<header className="wrap flex items-center justify-center pt-[max(.75rem,env(safe-area-inset-top))] md:justify-between"><Link href="/"><Image src={`${b}/logo-header.png`} alt={site.name} width={168} height={70} priority className="logo"/></Link><Menu/></header>
<main className="min-h-[60vh]">{children}</main>
<footer className="border-t border-white/10 pt-10 pb-28 md:pb-10 text-silver"><div className="wrap grid gap-6 md:grid-cols-2"><Image src={`${b}/logo-header.png`} alt={site.name} width={240} height={100} className="logo"/><div><p className="text-gold2">{site.slogan}</p><p>{c.address}</p><p>{c.hours}</p><div className="my-3"><WaButton wa={c.wa} name={c.contactName} size={52}/></div><a href={`mailto:${c.email}`}>{c.email}</a></div></div></footer>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,'\\u003c')}}/><ServiceWorker/></body></html>}
