DROP POLICY IF EXISTS "Anyone can view active categories" ON public.catalog_categories;
CREATE POLICY "Anyone can view active categories" ON public.catalog_categories FOR SELECT TO anon, authenticated USING (active = TRUE);
DROP POLICY IF EXISTS "Anyone can view active products" ON public.catalog_products;
CREATE POLICY "Anyone can view active products" ON public.catalog_products FOR SELECT TO anon, authenticated USING (active = TRUE);
DROP POLICY IF EXISTS "Anyone can view product images" ON public.product_images;
CREATE POLICY "Anyone can view product images" ON public.product_images FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.catalog_products p WHERE p.id = product_id AND p.active = TRUE));
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM anon;