import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
const escape=(s:string)=>s.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]!));
Deno.serve(async req=>{
 if(req.method==='OPTIONS') return new Response('ok',{headers:corsHeaders});
 if(req.method!=='GET') return new Response('Method not allowed',{status:405,headers:corsHeaders});
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!);
 const urls:string[]=[];
 for(let offset=0;;){
  const {data,error}=await db.from('articles').select('slug,publish_at').order('publish_at').order('id').range(offset,offset+499);
  if(error) return new Response('Sitemap temporarily unavailable',{status:503,headers:corsHeaders});
  if(!data.length) break;
  urls.push(...data.map(a=>`<url><loc>${escape(`https://bffreelance.org/articles/${a.slug}`)}</loc><lastmod>${escape(a.publish_at)}</lastmod></url>`)); offset+=data.length;
 }
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,{headers:{...corsHeaders,'Content-Type':'application/xml','Cache-Control':'public, max-age=300'}});
});
