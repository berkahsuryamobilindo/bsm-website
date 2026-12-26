'use client';
import {useSyncExternalStore} from 'react';
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
export function MapsButton({google,apple,className}:{google:string;apple:string;className:string}){
  const ios=useSyncExternalStore(()=>()=>{},isIOS,()=>false);
  return <a className={className} href={ios?apple:google} target="_blank" rel="noreferrer">Petunjuk arah</a>}
