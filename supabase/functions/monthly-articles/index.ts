import type {} from '../_shared/ai-gateway/models.d.ts';
import { streamResponse, GatewayError } from 'npm:@lovable.dev/ai-gateway@0.4.1';
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { authenticateCronRequest } from '../_shared/cron-auth.ts';
import { initialMonths, localClock, isMonthlyWindow, articleRelease, validateBody, pauseForFailure } from './rules.ts';
import { business, briefFor } from './briefs.ts';
const inputSchema = z.discriminatedUnion('action', [z.object({action:z.literal('monthly')}).strict(), z.object({action:z.literal('launch')}).strict(), z.object({action:z.literal('prepare'),month:z.enum(['2027-01','2027-02','2027-03'])}).strict()]);
const articleSchema = z.object({title:z.string().min(20).max(120),slug:z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).max(140),excerpt:z.string().min(60).max(260),seo_description:z.string().min(70).max(170),sections:z.array(z.object({heading:z.string().min(3).max(120),paragraphs:z.array(z.string().min(30).max(3000)).min(1).max(5)})).min(4).max(9),checklist:z.array(z.string().min(15).max(350)).min(4).max(8)});
const outputSchema = { type:'object', additionalProperties:false, properties:{title:{type:'string'},slug:{type:'string'},excerpt:{type:'string'},seo_description:{type:'string'},sections:{type:'array',items:{type:'object',additionalProperties:false,properties:{heading:{type:'string'},paragraphs:{type:'array',items:{type:'string'}}},required:['heading','paragraphs']}},checklist:{type:'array',items:{type:'string'}}},required:['title','slug','excerpt','seo_description','sections','checklist'] };
const json = (value: unknown,status=200) => new Response(JSON.stringify(value),{status,headers:{...corsHeaders,'Content-Type':'application/json'}});
Deno.serve(async req => {
 if(req.method==='OPTIONS') return new Response('ok',{headers:corsHeaders});
 if(req.method!=='POST') return json({error:'Method not allowed'},405);
 const denied=authenticateCronRequest(req); if(denied) return new Response(denied.body,{status:denied.status,headers:corsHeaders});
 const parsed=inputSchema.safeParse(await req.json().catch(()=>null)); if(!parsed.success) return json({error:'Invalid article task'},400);
 const now=new Date(); const action=parsed.data;
 if(action.action==='monthly' && !isMonthlyWindow(now)) return json({status:'outside publication window'});
 const month=action.action==='launch'?'2026-12':action.action==='prepare'?action.month:localClock(now).month;
 if(action.action!=='launch' && month<'2027-01') return json({status:'not started'});
 const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
 const {data:control,error:controlError}=await db.from('article_automation').select('paused').eq('id',true).single();
 if(controlError) return json({error:'Publication state unavailable'},503);
 if(control.paused) return json({status:'paused'});
 const {data:existing,error:existingError}=await db.from('articles').select('id,status,publish_at').eq('month',month).maybeSingle();
 if(existingError) return json({error:'Article state unavailable'},503);
 if(existing) {
  if(action.action==='monthly' && existing.status==='scheduled' && new Date(existing.publish_at)<=now) { const {error}=await db.from('articles').update({status:'published'}).eq('id',existing.id); if(error) return json({error:'Publication failed'},500); }
  return json({status:'already prepared',month});
 }
 const {data:claimed,error:claimError}=await db.rpc('claim_article_month',{p_month:month});
 if(claimError) return json({error:'Cannot claim article task'},503);
 if(!claimed) return json({status:'already processed, running, or paused'});
 const body=new ReadableStream({async start(controller){
  const send=(v:unknown)=>controller.enqueue(new TextEncoder().encode(`data: ${JSON.stringify(v)}\n\n`));
  let generationStarted=false;
  try {
   send({status:'preparing',month});
   const {data:previous,error}=await db.from('articles').select('title,content').order('publish_at',{ascending:false}).limit(36); if(error) throw error;
   generationStarted=true;
   const stream=await streamResponse({model:'openai/gpt-6.1-sol',reasoning:{effort:'low'},max_output_tokens:6500,instructions:`Write an original 700–1000 word educational article. ${business} Only use supplied business facts and practical recommendations. No statistics, prices, named client examples, guarantees, legal advice, claims of compliance, or outside factual assertions. No external citations are necessary because you must not introduce external factual claims. Label any imagined example "Hypothetical example". Use 5–7 sections and 4–6 actionable checklist items. End with a gentle invitation to book an Operations Audit. No markdown or HTML: each paragraph is plain text. Title max 120 characters; excerpt 60–260 characters; SEO description 70–170 characters.`,input:[{role:'user',content:`Return JSON matching the schema. Month: ${month}. Brief: ${briefFor(month)}. Prior titles to avoid repeating: ${JSON.stringify(previous?.map(a=>a.title)??[])}`}],text:{format:{type:'json_schema',name:'monthly_article',strict:true,schema:outputSchema}}});
   let result=''; let completed=false;
   for await(const event of stream) {
    if(event.type==='response.output_text.delta') result+=event.delta;
    if(event.type==='response.refusal.delta' || event.type==='response.refusal.done' || event.type==='response.incomplete') throw new Error('Generation was refused, filtered, or incomplete.');
    if(event.type==='response.completed') completed=event.response.status==='completed';
   }
   if(!completed) throw new Error('Generation completion was not confirmed.');
   const article=articleSchema.parse(JSON.parse(result));
   const content={sections:article.sections,checklist:article.checklist};
   validateBody(content,(previous??[]).map(a=>JSON.stringify(a.content)));
   const {publishAt,status}=articleRelease(action.action,month,now);
   const {error:saveError}=await db.rpc('finish_article_month',{p_article:{month,slug:article.slug,title:article.title,excerpt:article.excerpt,seo_description:article.seo_description,content,publish_at:publishAt,status}});
   if(saveError) throw saveError;
   send({status:'completed',month,title:article.title});
  } catch(error) {
   const gateway=error instanceof GatewayError?error:null;
   const unknown=!!gateway && gateway.outcome==='unknown';
   const reason=gateway?`Gateway ${gateway.code} (${gateway.httpStatus ?? 'unknown'}); ${gateway.outcome}`:error instanceof Error?error.message:'Article task failed';
   await db.from('article_jobs').update({state:unknown?'unknown':'failed',error:reason.slice(0,500),gateway_log_id:gateway?.ids?.logId??null,updated_at:new Date().toISOString()}).eq('month',month);
   // All unsuccessful generation is held for inspection; never blindly replay a paid call.
   if(pauseForFailure(gateway?.httpStatus,unknown) || generationStarted) await db.from('article_automation').update({paused:true,reason:reason.slice(0,500),updated_at:new Date().toISOString()}).eq('id',true);
   console.error('Monthly article failed',month,reason);
   send({status:'failed',month,error:'Article was not published. Inspect private job status before resuming.'});
  } finally {controller.close();}
 }});
 return new Response(body,{headers:{...corsHeaders,'Content-Type':'text/event-stream','Cache-Control':'no-cache'}});
});
