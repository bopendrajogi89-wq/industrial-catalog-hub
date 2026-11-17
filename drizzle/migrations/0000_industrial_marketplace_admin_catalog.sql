CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  preferences JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own role" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;
REVOKE ALL ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.create_user_profile()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name) VALUES (NEW.id, NULLIF(NEW.raw_user_meta_data ->> 'display_name', '')) ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_profile AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_user_profile();

CREATE OR REPLACE FUNCTION public.grant_first_admin_for_verified_email()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NEW.email_confirmed_at IS NOT NULL AND lower(NEW.email) = 'vanshdeepagarwal9554@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created_first_admin AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.grant_first_admin_for_verified_email();
CREATE TRIGGER on_auth_user_verified_first_admin AFTER UPDATE OF email_confirmed_at ON auth.users FOR EACH ROW WHEN (OLD.email_confirmed_at IS NULL AND NEW.email_confirmed_at IS NOT NULL) EXECUTE FUNCTION public.grant_first_admin_for_verified_email();

CREATE TABLE public.catalog_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.catalog_categories TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.catalog_categories TO authenticated;
GRANT ALL ON public.catalog_categories TO service_role;
ALTER TABLE public.catalog_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view active categories" ON public.catalog_categories FOR SELECT TO anon, authenticated USING (active = TRUE OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage categories" ON public.catalog_categories FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.catalog_brands (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  logo_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.catalog_brands TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.catalog_brands TO authenticated;
GRANT ALL ON public.catalog_brands TO service_role;
ALTER TABLE public.catalog_brands ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view brands" ON public.catalog_brands FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can manage brands" ON public.catalog_brands FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.catalog_category_brands (
  category_id TEXT NOT NULL REFERENCES public.catalog_categories(id) ON DELETE CASCADE,
  brand_id TEXT NOT NULL REFERENCES public.catalog_brands(id) ON DELETE CASCADE,
  PRIMARY KEY (category_id, brand_id)
);
GRANT SELECT ON public.catalog_category_brands TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.catalog_category_brands TO authenticated;
GRANT ALL ON public.catalog_category_brands TO service_role;
ALTER TABLE public.catalog_category_brands ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view category brands" ON public.catalog_category_brands FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins can manage category brands" ON public.catalog_category_brands FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.catalog_products (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES public.catalog_categories(id) ON UPDATE CASCADE ON DELETE RESTRICT,
  brand_id TEXT REFERENCES public.catalog_brands(id) ON UPDATE CASCADE ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  subcategory TEXT NOT NULL DEFAULT '',
  model TEXT,
  short_description TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  features TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  applications TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  availability TEXT NOT NULL DEFAULT 'Enquire for availability',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  new_product BOOLEAN NOT NULL DEFAULT FALSE,
  keywords TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  active BOOLEAN NOT NULL DEFAULT TRUE,
  view_count BIGINT NOT NULL DEFAULT 0,
  request_count BIGINT NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.catalog_products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.catalog_products TO authenticated;
GRANT ALL ON public.catalog_products TO service_role;
ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view active products" ON public.catalog_products FOR SELECT TO anon, authenticated USING (active = TRUE OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage products" ON public.catalog_products FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE INDEX catalog_products_category_idx ON public.catalog_products (category_id, active, sort_order);
CREATE INDEX catalog_products_brand_idx ON public.catalog_products (brand_id, active);

CREATE TABLE public.product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id TEXT NOT NULL REFERENCES public.catalog_products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.product_images TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.product_images TO authenticated;
GRANT ALL ON public.product_images TO service_role;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view product images" ON public.product_images FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.catalog_products p WHERE p.id = product_id AND (p.active = TRUE OR public.has_role(auth.uid(), 'admin'))));
CREATE POLICY "Admins can manage product images" ON public.product_images FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.product_specifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id TEXT NOT NULL REFERENCES public.catalog_products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  value TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  UNIQUE (product_id, name)
);
GRANT SELECT ON public.product_specifications TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.product_specifications TO authenticated;
GRANT ALL ON public.product_specifications TO service_role;
ALTER TABLE public.product_specifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view product specifications" ON public.product_specifications FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.catalog_products p WHERE p.id = product_id AND (p.active = TRUE OR public.has_role(auth.uid(), 'admin'))));
CREATE POLICY "Admins can manage product specifications" ON public.product_specifications FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS city TEXT;
ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'pending';
ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS customer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL;
ALTER TABLE public.enquiries ADD CONSTRAINT enquiries_status_check CHECK (status IN ('pending', 'contacted', 'quoted', 'completed'));
GRANT SELECT, UPDATE ON public.enquiries TO authenticated;
CREATE POLICY "Admins can view enquiries" ON public.enquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update enquiries" ON public.enquiries FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.enquiry_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES public.enquiries(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES public.catalog_products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  brand_name TEXT NOT NULL DEFAULT '',
  model TEXT NOT NULL DEFAULT '',
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity BETWEEN 1 AND 1000000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.enquiry_items TO authenticated;
GRANT ALL ON public.enquiry_items TO service_role;
ALTER TABLE public.enquiry_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can manage enquiry items" ON public.enquiry_items FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE INDEX enquiry_items_enquiry_idx ON public.enquiry_items (enquiry_id);

CREATE OR REPLACE FUNCTION public.submit_catalog_enquiry(payload JSONB)
RETURNS UUID LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_enquiry_id UUID;
  v_customer UUID;
  v_item JSONB;
  v_product public.catalog_products%ROWTYPE;
  v_count INTEGER := 0;
  v_first_name TEXT;
BEGIN
  IF jsonb_typeof(payload) <> 'object' THEN RAISE EXCEPTION 'Invalid enquiry.'; END IF;
  IF length(trim(coalesce(payload->>'name', ''))) NOT BETWEEN 1 AND 100 THEN RAISE EXCEPTION 'Enter a valid name.'; END IF;
  IF length(trim(coalesce(payload->>'company', ''))) > 120 THEN RAISE EXCEPTION 'Company name is too long.'; END IF;
  IF length(trim(coalesce(payload->>'email', ''))) > 254 OR trim(coalesce(payload->>'email', '')) !~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$' THEN RAISE EXCEPTION 'Enter a valid email address.'; END IF;
  IF length(trim(coalesce(payload->>'phone', ''))) NOT BETWEEN 7 AND 30 THEN RAISE EXCEPTION 'Enter a valid phone number.'; END IF;
  IF length(trim(coalesce(payload->>'city', ''))) > 100 THEN RAISE EXCEPTION 'City name is too long.'; END IF;
  IF length(trim(coalesce(payload->>'message', ''))) NOT BETWEEN 1 AND 2000 THEN RAISE EXCEPTION 'Add a short message about your requirement.'; END IF;
  IF jsonb_typeof(payload->'items') <> 'array' OR jsonb_array_length(payload->'items') NOT BETWEEN 1 AND 30 THEN RAISE EXCEPTION 'Add between 1 and 30 products.'; END IF;
  IF auth.uid() IS NOT NULL AND EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid()) THEN v_customer := auth.uid(); END IF;
  v_item := payload->'items'->0;
  SELECT p.product_name INTO v_first_name FROM public.catalog_products p WHERE p.id = v_item->>'productId' AND p.active = TRUE;
  IF v_first_name IS NULL THEN v_first_name := left(trim(v_item->>'productName'), 300); END IF;
  INSERT INTO public.enquiries (name, company, email, product, quantity, message, phone, city, customer_id)
  VALUES (trim(payload->>'name'), nullif(trim(payload->>'company'), ''), lower(trim(payload->>'email')), v_first_name, (SELECT string_agg((item->>'quantity') || ' pcs', ', ') FROM jsonb_array_elements(payload->'items') item), trim(payload->>'message'), trim(payload->>'phone'), nullif(trim(payload->>'city'), ''), v_customer)
  RETURNING id INTO v_enquiry_id;
  FOR v_item IN SELECT value FROM jsonb_array_elements(payload->'items') LOOP
    IF (v_item->>'quantity') !~ '^[0-9]+$' OR (v_item->>'quantity')::INTEGER NOT BETWEEN 1 AND 1000000 THEN RAISE EXCEPTION 'Enter a valid product quantity.'; END IF;
    SELECT * INTO v_product FROM public.catalog_products WHERE id = v_item->>'productId' AND active = TRUE;
    IF NOT FOUND THEN RAISE EXCEPTION 'One of the selected products is no longer available.'; END IF;
    INSERT INTO public.enquiry_items (enquiry_id, product_id, product_name, brand_name, model, quantity)
    VALUES (v_enquiry_id, v_product.id, v_product.product_name, coalesce((SELECT b.name FROM public.catalog_brands b WHERE b.id = v_product.brand_id), ''), coalesce(v_product.model, ''), (v_item->>'quantity')::INTEGER);
    UPDATE public.catalog_products SET request_count = request_count + 1 WHERE id = v_product.id;
    v_count := v_count + 1;
  END LOOP;
  RETURN v_enquiry_id;
END;
$$;
REVOKE ALL ON FUNCTION public.submit_catalog_enquiry(JSONB) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_catalog_enquiry(JSONB) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.record_catalog_product_view(product_key TEXT)
RETURNS VOID LANGUAGE SQL SECURITY DEFINER SET search_path = public
AS $$ UPDATE public.catalog_products SET view_count = view_count + 1 WHERE id = product_key AND active = TRUE $$;
REVOKE ALL ON FUNCTION public.record_catalog_product_view(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.record_catalog_product_view(TEXT) TO anon, authenticated;
