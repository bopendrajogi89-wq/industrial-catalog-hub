import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowRight, Boxes, Flame, PackagePlus, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useMarketplaceData } from "@/components/marketplace-shell";
import { listCatalogBrands, searchCatalog } from "@/lib/marketplace.functions";
import { BrowseSection, BrandCards, ProductGrid, SearchForm } from "@/components/marketplace-catalog";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({ q: typeof search["q"] === "string" ? String(search["q"]).slice(0, 120) : "" }),
  head: () => ({ meta: [
    { title: "Industrial Product Marketplace | Agarwal Industrial Mart" },
    { name: "description", content: "Browse industrial tools, equipment and components by category, brand, model and specifications." },
    { property: "og:title", content: "Industrial Product Marketplace | Agarwal Industrial Mart" },
    { property: "og:description", content: "Browse verified industrial products for professional and B2B requirements." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: () => listCatalogBrands(),
  component: Home,
});

function Home() {
  const { products, categories } = useMarketplaceData();
  const brands = Route.useLoaderData();
  const { q } = Route.useSearch();
  const router = useRouter();
  const [query, setQuery] = useState(q);
  const matches = useMemo(() => searchCatalog(q, products), [q, products]);
  const featured = products.filter(product => product.featured).slice(0, 6);
  const arrivals = products.filter(product => product.newProduct).slice(0, 6);
  const trending = [...products].sort((a, b) => (b.requestCount ?? 0) - (a.requestCount ?? 0)).slice(0, 6);
  const hero = featured[0] ?? products[0];

  return <div className="grid gap-9">
    {q ? <section className="grid gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Catalog search</p><h1 className="mt-2 font-display text-3xl font-extrabold">Results for “{q}”</h1><p className="mt-2 text-sm text-muted-foreground">{matches.length} matching products</p></div><SearchForm query={query} setQuery={setQuery} onSubmit={() => void router.navigate({ to: "/", search: { q: query } })}/><ProductGrid products={matches}/></section> : <>
      <section className="marketplace-home-hero flex items-end p-6 sm:p-9"><img src={hero?.image ?? "/catalog/image.webp"} alt=""/><div className="relative z-10 max-w-xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Agarwal Industrial Mart · B2B Supply</p><h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Everything You Need for Industrial Excellence</h1><p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">Explore dependable industrial products, clear specifications, and practical tools for professional work.</p><div className="mt-5 flex flex-wrap gap-2"><Button asChild className="rounded-full"><Link to="/products" search={{ q: "",category:"",brand:"" }}>Explore products <ArrowRight/></Link></Button><Button asChild variant="secondary" className="rounded-full"><Link to="/enquiry" search={{ product: "" }}>Request a quote</Link></Button></div></div></section>
      <BrowseSection title="Browse by category" icon={<Boxes/>} to="/categories" linkLabel="All categories"><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">{categories.map(category=><Link key={category.id} to="/categories/$categorySlug" params={{ categorySlug: category.id }} className="marketplace-category-card"><img src={category.imageUrl} alt=""/><span className="min-w-0"><span className="block truncate text-sm font-semibold">{category.name}</span><span className="mt-1 block line-clamp-2 text-xs text-muted-foreground">{category.description}</span></span></Link>)}</div></BrowseSection>
      <BrowseSection title="Featured brands" icon={<ShoppingBag/>} to="/brands" linkLabel="All brands"><BrandCards brands={brands.slice(0, 8)}/></BrowseSection>
      <BrowseSection title="Trending products" icon={<Flame/>} to="/products" linkLabel="Full catalog"><ProductGrid products={trending}/></BrowseSection>
      <BrowseSection title="New arrivals" icon={<PackagePlus/>} to="/new-arrivals" linkLabel="See all new"><ProductGrid products={arrivals}/></BrowseSection>
      <BrowseSection title="Featured industrial products" icon={<Boxes/>} to="/products" linkLabel="View all products"><ProductGrid products={featured}/></BrowseSection>
    </>}
  </div>;
}