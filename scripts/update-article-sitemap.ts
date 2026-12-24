// Classic hosting serves files, so refresh the same-origin article sitemap at publication.
import { writeFile } from 'node:fs/promises';
const source=process.env.VITE_SUPABASE_URL;
const key=process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
if(!source||!key) throw new Error('Public article connection is unavailable');
const urls:string[]=[];
for(let offset=0;;){
 const query=new URLSearchParams({select:'slug,publish_at',order:'publish_at.asc,id.asc',offset:String(offset),limit:'500'});
 const response=await fetch(`${source}/rest/v1/articles?${query}`,{headers:{apikey:key}});
 if(!response.ok) throw new Error(`Article sitemap fetch failed (${response.status})`);
 const data: {slug:string;publish_at:string}[]=await response.json();
 if(!Array.isArray(data)) throw new Error('Invalid public article response');
 if(!data.length) break;
 const escape=(s:string)=>s.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]!));
 urls.push(...data.map(a=>`  <url><loc>${escape(`https://bffreelance.org/articles/${a.slug}`)}</loc><lastmod>${escape(a.publish_at)}</lastmod></url>`));
 offset+=data.length;
}
await writeFile('public/articles-sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`Article sitemap refreshed: ${urls.length} published articles`);
