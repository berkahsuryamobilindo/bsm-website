'use client';
/* eslint-disable @next/next/no-img-element */
import {useRef,useState} from 'react';
export function Gallery({photos,spin,name}:{photos:string[];spin:string[];name:string}){
  const track=useRef<HTMLDivElement>(null);const x=useRef<number|null>(null);
  const [i,setI]=useState(0);const [f,setF]=useState(0);const [mode,setMode]=useState(false);
  const go=(n:number)=>{const t=track.current;if(t)t.scrollTo({left:((n+photos.length)%photos.length)*t.clientWidth,behavior:'smooth'})};
  if(!photos.length&&!spin.length)return <div className="card text-silver">Foto belum tersedia.</div>;
  return <section aria-label={`Foto ${name}`} className="space-y-3">
  {spin.length>0&&<button type="button" className="btn alt" onClick={()=>setMode(!mode)}>{mode?'Lihat galeri':'Putar 360°'}</button>}
  {mode?<div><div className="card aspect-[4/3] cursor-grab touch-pan-y select-none overflow-hidden !p-0"
    onPointerDown={e=>{x.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={()=>{x.current=null}} onPointerCancel={()=>{x.current=null}}
    onPointerMove={e=>{if(x.current===null)return;const d=e.clientX-x.current;if(Math.abs(d)<14)return;x.current=e.clientX;setF(v=>(v+(d<0?1:-1)+spin.length)%spin.length)}}>
    {spin.map((u,n)=><img key={n} src={u} alt={n===f?`${name}, sudut ${n+1}`:''} draggable={false} className={n===f?'h-full w-full object-contain':'hidden'}/>)}</div>
    <input type="range" aria-label="Putar sudut pandang" min={0} max={spin.length-1} value={f} onChange={e=>setF(+e.target.value)}/></div>
  :<><div className="card overflow-hidden !p-0"><div ref={track} tabIndex={0} onScroll={e=>setI(Math.round(e.currentTarget.scrollLeft/e.currentTarget.clientWidth))} className="flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
    {photos.map((u,n)=><a key={n} href={u} target="_blank" rel="noreferrer" className="h-full w-full shrink-0 snap-center"><img src={u} alt={`${name}, foto ${n+1}`} loading={n<2?'eager':'lazy'} className="h-full w-full object-contain"/></a>)}</div></div>
    {photos.length>1&&<div className="flex items-center justify-between"><button type="button" className="btn alt" aria-label="Foto sebelumnya" onClick={()=>go(i-1)}>‹</button><span aria-live="polite">{i+1} / {photos.length}</span><button type="button" className="btn alt" aria-label="Foto berikutnya" onClick={()=>go(i+1)}>›</button></div>}</>}
  </section>}
