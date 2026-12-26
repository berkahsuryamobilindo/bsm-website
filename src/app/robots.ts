import {site} from '@/lib/site';
export default function r(){return process.env.VERCEL_ENV==='preview'?{rules:{userAgent:'*',disallow:'/'}}:{rules:{userAgent:'*',allow:'/'},sitemap:`${site.url}/sitemap.xml`}}
