import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import SEO from '@/components/SEO';
const PAGE_SIZE=9;
export default function Articles() {
 const [params,setParams]=useSearchParams(); const page=Math.max(1,Number.parseInt(params.get('page')??'1')||1);
 const {data,isPending,isError,refetch}=useQuery({queryKey:['articles',page],queryFn:async()=>{
  const {data,error,count}=await supabase.from('articles').select('id,title,slug,excerpt,publish_at',{count:'exact'}).order('publish_at',{ascending:false}).order('id',{ascending:false}).range((page-1)*PAGE_SIZE,page*PAGE_SIZE-1);
  if(error) throw error; return {articles:data,count:count??0};
 }});
 const changePage=(n:number)=>setParams(p=>{p.set('page',String(n));return p;});
 return <><SEO title="Operations & AI Articles | Beth Frankos" description="Practical guides to clearer workflows, client onboarding, and thoughtful AI adoption for small businesses." path="/articles" />
 <section className="px-6 py-16 md:py-24 bg-secondary/40"><div className="max-w-5xl mx-auto"><p className="font-body text-xs uppercase tracking-[.3em] text-muted-foreground mb-5">The operations notebook</p><h1 className="font-display text-4xl md:text-6xl text-foreground leading-tight max-w-3xl">Better systems.<br /><span className="italic">More room to grow.</span></h1><p className="font-body text-muted-foreground leading-relaxed mt-6 max-w-xl">Monthly, practical guides to simplify your workflows and make thoughtful use of AI — without adding unnecessary complexity.</p></div></section>
 <section className="max-w-5xl mx-auto px-6 py-14 md:py-20" aria-label="Published articles">
 {isPending?<p role="status" className="font-body text-muted-foreground">Loading articles…</p>:isError?<div role="alert"><p>Articles could not be loaded.</p><button onClick={()=>refetch()} className="underline mt-3">Try again</button></div>:!data?.articles.length?<div className="border border-border bg-card p-8 md:p-12 max-w-2xl"><p className="font-body uppercase tracking-[.2em] text-xs text-muted-foreground mb-3">Coming January 2027</p><h2 className="font-display text-2xl mb-4">A clearer way to work, one month at a time.</h2><p className="font-body text-muted-foreground leading-relaxed">The first guide arrives in January. In the meantime, explore how an Operations Audit can help you find what to fix first.</p><Link to="/book" className="inline-flex items-center gap-3 mt-6 text-sm font-body">Book an Operations Audit <ArrowRight className="h-4 w-4" /></Link></div>:<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">{data.articles.map(a=><article key={a.id} className="border-t border-border pt-6"><time dateTime={a.publish_at} className="font-body text-xs uppercase tracking-[.15em] text-muted-foreground">{new Date(a.publish_at).toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'America/New_York'})}</time><h2 className="font-display text-2xl leading-snug mt-4 mb-4"><Link to={`/articles/${a.slug}`}>{a.title}</Link></h2><p className="font-body text-sm text-muted-foreground leading-relaxed">{a.excerpt}</p><Link to={`/articles/${a.slug}`} className="inline-flex items-center gap-2 text-sm font-body mt-5" aria-label={`Read ${a.title}`}>Read article <ArrowRight className="w-4 h-4" /></Link></article>)}</div>}
 {data&&data.count>PAGE_SIZE&&<nav aria-label="Article pages" className="flex justify-between mt-12 font-body text-sm"><button disabled={page===1} onClick={()=>changePage(page-1)} className="disabled:opacity-40">Previous</button><span>Page {page}</span><button disabled={page*PAGE_SIZE>=data.count} onClick={()=>changePage(page+1)} className="disabled:opacity-40">Next</button></nav>}
 </section></>;
}
