import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import SEO from '@/components/SEO';
const bodySchema=z.object({sections:z.array(z.object({heading:z.string(),paragraphs:z.array(z.string())})),checklist:z.array(z.string())});
export default function Article() {
 const {slug}=useParams(); const valid=!!slug&&/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug);
 const {data,isPending,isError,refetch}=useQuery({queryKey:['article',slug],enabled:valid,queryFn:async()=>{
  const {data,error}=await supabase.from('articles').select('title,slug,seo_description,content,publish_at').eq('slug',slug!).maybeSingle();
  if(error) throw error; if(!data) return null; return {...data,body:bodySchema.parse(data.content)};
 }});
 if(!valid||(!isPending&&!isError&&!data)) return <section className="max-w-3xl mx-auto px-6 py-24"><h1 className="font-display text-3xl mb-5">Article not found</h1><p className="font-body text-muted-foreground">This article is not available yet, or the address has changed.</p><Link to="/articles" className="inline-block mt-6 underline">Browse articles</Link></section>;
 if(isPending) return <p role="status" className="max-w-3xl mx-auto px-6 py-24">Loading article…</p>;
 if(isError) return <div role="alert" className="max-w-3xl mx-auto px-6 py-24"><p>The article could not be loaded.</p><button onClick={()=>refetch()} className="underline mt-3">Try again</button></div>;
 if(!data) return null;
 return <article className="max-w-3xl mx-auto px-6 py-14 md:py-20"><SEO title={`${data.title} | Beth Frankos`} description={data.seo_description} path={`/articles/${data.slug}`} jsonLd={{'@context':'https://schema.org','@type':'Article',headline:data.title,description:data.seo_description,datePublished:data.publish_at,author:{'@type':'Person',name:'Beth Frankos'},publisher:{'@type':'Organization',name:'Beth Frankos Freelance LLC'},mainEntityOfPage:`https://bffreelance.org/articles/${data.slug}`}} /><Link to="/articles" className="font-body text-sm text-muted-foreground">← All articles</Link><p className="font-body text-xs uppercase tracking-[.2em] text-muted-foreground mt-10 mb-5"><time dateTime={data.publish_at}>{new Date(data.publish_at).toLocaleDateString('en-US',{month:'long',year:'numeric',timeZone:'America/New_York'})}</time> · By Beth Frankos</p><h1 className="font-display text-4xl md:text-5xl leading-tight mb-10">{data.title}</h1><div className="border-t border-border pt-8">{data.body.sections.map((s,i)=><section key={i} className="mb-10"><h2 className="font-display text-2xl mb-4">{s.heading}</h2>{s.paragraphs.map((p,j)=><p key={j} className="font-body text-base leading-8 text-foreground/85 mb-5">{p}</p>)}</section>)}<section className="bg-secondary/60 p-6 md:p-8 mb-10"><h2 className="font-display text-2xl mb-5">Put it into practice</h2><ul className="list-disc pl-5 space-y-3 font-body leading-7">{data.body.checklist.map((item,i)=><li key={i}>{item}</li>)}</ul></section><div className="border-t border-border pt-8"><h2 className="font-display text-2xl mb-4">Find what to fix first.</h2><p className="font-body text-muted-foreground leading-relaxed mb-6">An Operations Audit helps you map bottlenecks and choose a practical next step.</p><Link to="/book" className="inline-block bg-primary text-primary-foreground px-6 py-3 font-body text-sm">Book an Operations Audit</Link></div></div></article>;
}
