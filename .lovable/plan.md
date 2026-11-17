# Agarwal Industrial Mart — Industrial Marketplace Redesign

## Goal
Transform the existing catalog into a dark, Spotify-inspired industrial marketplace while keeping the real 23 products, existing product images, useful public pages, and the current enquiry experience.

## What will change
1. **Marketplace browsing:** Replace the shared catalog shell with a responsive dark three-panel layout: independently scrolling category navigation, main browsing area, and collapsible product information panel. Add welcome, category, featured-brand, trending, new-arrival, and recommendation sections using real catalog content.
2. **Category → brand → product journey:** Add category browsing that filters verified catalog brands, then products by both selected category and brand. Product details retain their shareable URLs and gain breadcrumbs, quote actions, related products, and a contextual product panel. Brands absent from the source catalog will not be invented.
3. **Search and enquiry list:** Add live product suggestions across names, brands, models, categories, and specifications; a persistent multi-product enquiry list with quantities; and a fixed bottom enquiry shortcut. Expand the form with phone, city, quantity, and message, then save each request and its items for the team.
4. **Manageable catalog and admin:** Add secure administrator sign-in and a protected dashboard for categories, brands, products, enquiries, and the requested analytics. Seed/migrate the existing catalog rather than replacing it with sample products. Profiles are stored separately from protected administrator roles; the first admin is restricted to the supplied email after email verification.
5. **Visual system and responsive behavior:** Apply the charcoal/black palette and green/orange accent choice through design tokens, preserve Agarwal branding and industrial product imagery, and adapt sidebar, product panel, cards, and enquiry controls for tablet and mobile.
6. **Enquiry email:** Keep enquiries stored and visible in the admin area. Owner notifications can be enabled after an owned sending domain is configured and verified; none is configured yet, so delivery must not be claimed before then.

## Technical approach
- Keep TanStack Start, React, Tailwind v4, the current route tree, and Lovable Cloud.
- Add relational public tables for managed categories, brands, category-brand links, products, product images/specifications, enquiries, enquiry items, customer profiles, and admin roles, with explicit grants, RLS, and server-side validation.
- Preserve old enquiry submissions and existing static product URLs during the transition; use additive schema changes and migrate the current 23 real product records into the managed catalog.
- Gate every admin read/write on authenticated server-side role checks; never authorize from browser storage. Make public catalog reads read-only.
- Keep owner email delivery out of the success claim until verified-domain sending is available.

## Verification
- Check public content routes have unique, app-specific metadata.
- Exercise category → brand → filtered product → detail → multi-item enquiry submission and read the stored enquiry back.
- Check admin authorization and category/brand/product/enquiry operations, status changes, and export using an authorized administrator; do not report those checks complete if the administrator session or email prerequisite is unavailable.
- Verify desktop, tablet, and mobile navigation and layouts, and resolve current preview/typecheck errors encountered in the changed areas.
