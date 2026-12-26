import {siWhatsapp} from 'simple-icons';
export function WaButton({wa,name,text,size=60}:{wa:string;name:string;text?:string;size?:number}){
  if(!wa)return null;
  return <a href={`https://wa.me/${wa}${text?`?text=${encodeURIComponent(text)}`:''}`} aria-label={`WhatsApp ${name}`.trim()} title="WhatsApp" className="inline-flex items-center gap-3 text-lg font-extrabold">
    <span className="wa" style={{width:size,height:size}}><svg aria-hidden viewBox="0 0 24 24" width="60%" height="60%" fill="#fff"><path d={siWhatsapp.path}/></svg></span>{name}</a>}
