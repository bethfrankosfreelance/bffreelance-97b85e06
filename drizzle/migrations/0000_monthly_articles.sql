CREATE TABLE public.articles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), month text NOT NULL UNIQUE, slug text NOT NULL UNIQUE, title text NOT NULL, excerpt text NOT NULL, seo_description text NOT NULL, content jsonb NOT NULL, status text NOT NULL DEFAULT 'scheduled', publish_at timestamptz NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.articles TO anon, authenticated; GRANT ALL ON public.articles TO service_role;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published articles are public" ON public.articles FOR SELECT TO anon, authenticated USING (status = 'published' AND publish_at <= now());
CREATE INDEX articles_publication_idx ON public.articles(status,publish_at DESC,id);
CREATE TABLE public.article_jobs (month text PRIMARY KEY, state text NOT NULL DEFAULT 'processing', lease_until timestamptz NOT NULL DEFAULT now()+interval '20 minutes', error text, gateway_log_id text, updated_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.article_jobs TO service_role; ALTER TABLE public.article_jobs ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.article_automation (id boolean PRIMARY KEY DEFAULT true, paused boolean NOT NULL DEFAULT false, reason text, updated_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.article_automation TO service_role; ALTER TABLE public.article_automation ENABLE ROW LEVEL SECURITY;
INSERT INTO public.article_automation(id) VALUES(true);
CREATE FUNCTION public.claim_article_month(p_month text) RETURNS boolean LANGUAGE plpgsql SET search_path=public AS $$ BEGIN
IF (SELECT paused FROM public.article_automation WHERE id=true) THEN RETURN false; END IF;
PERFORM pg_advisory_xact_lock(918346);
IF EXISTS(SELECT 1 FROM public.article_jobs WHERE state='processing' AND lease_until>now()) THEN RETURN false; END IF;
IF EXISTS(SELECT 1 FROM public.article_jobs WHERE month=p_month) THEN RETURN false; END IF;
INSERT INTO public.article_jobs(month) VALUES(p_month); RETURN true; END; $$;
REVOKE ALL ON FUNCTION public.claim_article_month(text) FROM public,anon,authenticated; GRANT EXECUTE ON FUNCTION public.claim_article_month(text) TO service_role;
CREATE FUNCTION public.validate_article_publication() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN
IF NEW.status NOT IN ('scheduled','published') THEN RAISE EXCEPTION 'Invalid article status'; END IF;
IF NEW.month !~ '^20[0-9]{2}-(0[1-9]|1[0-2])$' OR NEW.slug !~ '^[a-z0-9]+(-[a-z0-9]+)*$' THEN RAISE EXCEPTION 'Invalid month or slug'; END IF;
IF NEW.status='published' AND NEW.publish_at>now() THEN RAISE EXCEPTION 'Cannot publish before release time'; END IF;
RETURN NEW; END; $$;
CREATE TRIGGER validate_article_publication BEFORE INSERT OR UPDATE ON public.articles FOR EACH ROW EXECUTE FUNCTION public.validate_article_publication();