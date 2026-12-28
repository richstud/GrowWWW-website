-- Algo updates posts (applied to the live project on 29 Dec 2026).
CREATE TABLE public.posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text NOT NULL,
  seo_title text,
  excerpt text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  cover_url text,
  category text NOT NULL DEFAULT 'Algo updates',
  tags text[] NOT NULL DEFAULT '{}',
  is_published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX posts_published_idx ON public.posts (is_published, published_at DESC);
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads published posts" ON public.posts FOR SELECT TO anon, authenticated
  USING (is_published OR private.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins manage posts" ON public.posts FOR ALL TO authenticated
  USING (private.has_role(auth.uid(), 'admin')) WITH CHECK (private.has_role(auth.uid(), 'admin'));
GRANT SELECT ON public.posts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.posts TO authenticated;

CREATE OR REPLACE FUNCTION public.posts_touch() RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  NEW.updated_at := now();
  IF NEW.is_published AND NEW.published_at IS NULL THEN NEW.published_at := now(); END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER posts_touch BEFORE INSERT OR UPDATE ON public.posts FOR EACH ROW EXECUTE FUNCTION public.posts_touch();

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('posts', 'posts', true, 10485760, ARRAY['image/png','image/jpeg','image/webp'])
ON CONFLICT (id) DO NOTHING;
CREATE POLICY "Admins upload post images" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'posts' AND private.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update post images" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'posts' AND private.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete post images" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'posts' AND private.has_role(auth.uid(), 'admin'));
