export const initialMonths = ['2027-01', '2027-02', '2027-03'];
export function localClock(now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (name: string) => parts.find(p => p.type === name)?.value ?? '';
  return { month: `${get('year')}-${get('month')}`, day: get('day'), hour: get('hour') };
}
export function isMonthlyWindow(now: Date) { const c = localClock(now); return c.day === '01' && c.hour === '09'; }
export function publicationDate(month: string) {
  const winter = Number(month.slice(5)) <= 3 || Number(month.slice(5)) === 12;
  // November 1 is still daylight time except when it is the first Sunday.
  const novemberStandard = month.endsWith('-11') && new Date(`${month}-01T12:00:00Z`).getUTCDay() === 0;
  return `${month}-01T${winter || novemberStandard ? '14' : '13'}:11:00.000Z`;
}
export function articleRelease(action: 'monthly' | 'prepare' | 'launch', month: string, now: Date) {
  const publishAt = action === 'launch' ? now.toISOString() : publicationDate(month);
  return { publishAt, status: action !== 'prepare' && new Date(publishAt) <= now ? 'published' : 'scheduled' };
}
export function canPublish(status: string, publishAt: string, now: Date) { return status === 'published' && new Date(publishAt) <= now; }
export function pauseForFailure(status?: number, unknown = false) { return unknown || status === 402 || status === 403 || status === 429; }
export interface ArticleBody { sections: { heading: string; paragraphs: string[] }[]; checklist: string[]; }
export function validateBody(body: ArticleBody, previous: string[] = []) {
  const text = body.sections.flatMap(s => [s.heading, ...s.paragraphs]).concat(body.checklist).join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < 650 || words > 1400 || body.sections.length < 4 || body.checklist.length < 4) throw new Error('Article needs a complete practical guide and checklist.');
  if (/\b(TODO|placeholder|lorem ipsum)\b|\d\s*%|\$\d|\bguaranteed\b/i.test(text)) throw new Error('Article contains unsupported or unfinished claims.');
  const shingles = (s: string) => { const w=s.toLowerCase().replace(/[^a-z\s]/g,'').split(/\s+/); return new Set(w.slice(0,-7).map((_,i)=>w.slice(i,i+8).join(' '))); };
  const current = shingles(text);
  for (const old of previous) { const other=shingles(old); const common=[...current].filter(s=>other.has(s)).length; if (common/Math.max(1,Math.min(current.size,other.size)) > .35) throw new Error('Article substantially repeats existing content.'); }
  return text;
}
