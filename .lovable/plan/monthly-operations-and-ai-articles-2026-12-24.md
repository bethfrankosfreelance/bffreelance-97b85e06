# Monthly operations and AI articles

## Outcome
Create an Articles section on bffreelance.org, prepare three articles for January–March 2027 using AI Gateway, and publish one each month. Continue generating and publishing one article monthly from April onward without asking Beth to approve each article.

No private review area, sign-in, or profile setup is needed. Approval of this plan authorizes the automatic publication workflow; publishing the initial website changes remains a separate action.

## Content approach
- Base articles on Beth’s existing Operations Audit, Systems & Workflow Sprint, and Fractional Operations & AI Partner services.
- Research search demand with Semrush and inspect ranking pages before choosing final topics. Do not promise search traffic or rankings.
- Working service-based themes, subject to that research:
  - January: finding workflow bottlenecks before buying more software.
  - February: building practical SOPs, client intake, and follow-up workflows.
  - March: adopting AI with clear human review and practical governance.
- Aim for useful, plain-English articles of approximately 700–1,000 words, with an actionable checklist and a relevant link to book an Operations Audit.
- Use verified service descriptions and professional background. Do not invent client stories, results, credentials, statistics, or guaranteed savings. Label hypothetical examples clearly; cite reliable sources for outside factual claims.
- Reject empty, incomplete, refused, unsupported, or substantially duplicate output instead of publishing it. A failed month stays unpublished until repaired, rather than filling the gap with unchecked content.

## Implementation order
1. **Confirm integration and storage.** Inspect the existing Cloud schema, access policies, secrets, and scheduling setup. Reuse compatible structures where present; add only what this workflow requires.
2. **Create article storage and publication rules.** Save article text, title, slug, excerpt, SEO description, intended month, publication date, and processing status in Lovable Cloud. Keep scheduled and failed content private; allow visitors to read only published articles whose publication date has arrived.
3. **Build the public Articles section.** Add `/articles` and `/articles/:slug`, link the section from the existing site, and match the cream editorial style, Playfair Display headings, and DM Sans body. Preserve existing page content, payments, booking, and contact behavior.
4. **Connect AI Gateway.** Implement a task-specific server function for this article feature, using `@lovable.dev/ai-gateway`. Ground generation in verified business material and researched briefs, validate the finished content, and save it durably. No generic model proxy or arbitrary public generation endpoint.
5. **Prepare the first three.** Generate the January, February, and March articles during setup, check them, and store them for their assigned months. Do not publish all three at once.
6. **Enable monthly publication.** Schedule one run on the first day of each month at 9:11 AM America/New_York. Publish the prepared article for January–March; from April, generate, validate, and publish that month’s new article. If setup finishes after a due date, publish only the current due month once, not future months.
7. **Add search information.** Give the listing and each published article a canonical bffreelance.org URL, unique title and description, and appropriate Article structured data. Add `/articles` to the existing static sitemap, preserving its current URLs and crawl rules. Add a separate automatically updated article sitemap containing only public articles and reference it in robots.txt; retain the existing sitemap reference. Verify that Google can fetch the new sitemap and render an article’s content and metadata.
8. **Verify and publish with approval.** Exercise generation, publication, public visibility, direct article links, and phone/desktop layouts. Request approval before publishing the initial site changes. Once deployed, verify the monthly scheduler and live article/sitemap access.

## Technical details
- Keep the existing Vite/React Router application. Use Classic-stack Lovable Cloud Edge Functions for server-side generation and the managed scheduler callback.
- Inspect current database objects before choosing new table names. Keep article content separate from private job state, leases, and failure details; expose no owner email, job secrets, or unpublished article text through public reads.
- Use schema migrations through the database migration tool, explicit grants, RLS, and appropriate indexes. Do not create profiles or user roles solely for this feature.
- Install the latest Gateway SDK, discover workspace availability, select the workspace text default (`openai/gpt-6.1-sol`, Responses surface) if available, generate the model declarations, and inspect its typed contract. Stream generation server-side to completion and save only validated completed output.
- Use managed scheduling authentication, repaired in build mode if needed. No anonymous caller can trigger paid generation. Scheduled requests must authenticate in the handler.
- Bound each scheduled run to one monthly article. Use a durable lease and unique month key to prevent overlapping calls or duplicate publication. Store progress and errors so reruns can distinguish completed, failed, and unknown outcomes.
- Pause automated calls after credit or access denials; defer exhausted rate limits until a later authorized run. Do not automatically replay ambiguous failures or filtered/refused content. Show safe operational status in Cloud records and verify recovery before restarting.
- Use a timezone-aware due-month calculation so daylight saving changes do not move the intended local publication time.
- The additional article sitemap supplements the existing static sitemap rather than replacing its mechanism; use anonymous/public article access to generate it.

## Checks
- Tests for one article per month, no early public access, failed output remaining private, duplicate-run prevention, and timezone/month boundaries.
- Tests and integration checks for scheduler authentication and credit/access pause behavior.
- Exercise one real Gateway generation and the three requested initial articles without generating duplicate test batches; record failures honestly if workspace access or credits block completion.
- Browser checks for the listing, article navigation, direct URLs, readable mobile layout, and booking links. Check anonymous access to published versus scheduled content.
- Verify the newest platform build check, valid sitemap XML, correct canonical URLs, and that existing crawl rules remain intact.

## Costs and operating trade-off
The scheduler runs monthly, with up to one new AI article generation per run after the initial batch. This uses AI and Cloud credits; no fixed cost is promised. The monthly cadence avoids frequent polling, but a failed run can leave that month without an article until the issue is repaired. Automatic publishing removes Beth’s review step, so conservative content validation is essential and cannot guarantee flawless writing or search results.
