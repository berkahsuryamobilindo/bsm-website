import type {MetadataRoute} from 'next';
const f='/assets/brand/favicon/';
export default function m():MetadataRoute.Manifest{return {name:'Berkah Surya Mobilindo',short_name:'BSM',start_url:'/',display:'standalone',background_color:'#000000',theme_color:'#000000',lang:'id',icons:[{src:f+'icon-192.png',sizes:'192x192',type:'image/png'},{src:f+'icon-512.png',sizes:'512x512',type:'image/png'},{src:f+'maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]}}
