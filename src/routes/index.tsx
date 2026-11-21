import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Boxes, Flame, PackagePlus, Search, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useMarketplaceData } from "@/components/marketplace-shell";
import { listCatalogBrands, searchCatalog, type CatalogBrand, type CatalogProduct } from "@/lib/marketplace.functions";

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
      <section className="marketplace-home-hero flex items-end p-6 sm:p-9"><img src={hero?.image ?? "/catalog/image.webp"} alt=""/><div className="relative z-10 max-w-xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Agarwal Industrial Mart · B2B Supply</p><h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Everything You Need for Industrial Excellence</h1><p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">Explore dependable industrial products, clear specifications, and practical tools for professional work.</p><div className="mt-5 flex flex-wrap gap-2"><Button asChild className="rounded-full"><Link to="/products" search={{ q: "" }}>Explore products <ArrowRight/></Link></Button><Button asChild variant="secondary" className="rounded-full"><Link to="/enquiry" search={{ product: "" }}>Request a quote</Link></Button></div></div></section>
      <BrowseSection title="Browse by category" icon={<Boxes/>} to="/categories" linkLabel="All categories"><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">{categories.map(category=><Link key={category.id} to="/categories/$categorySlug" params={{ categorySlug: category.id }} className="marketplace-category-card"><img src={category.imageUrl} alt=""/><span className="min-w-0"><span className="block truncate text-sm font-semibold">{category.name}</span><span className="mt-1 block line-clamp-2 text-xs text-muted-foreground">{category.description}</span></span><ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground"/></Link>)}</div></BrowseSection>
      <BrowseSection title="Featured brands" icon={<ShoppingBag/>} to="/brands" linkLabel="All brands"><BrandCards brands={brands.slice(0, 8)}/></BrowseSection>
      <BrowseSection title="Trending products" icon={<Flame/>} to="/products" linkLabel="Full catalog"><ProductGrid products={trending}/></BrowseSection>
      <BrowseSection title="New arrivals" icon={<PackagePlus/>} to="/new-arrivals" linkLabel="See all new"><ProductGrid products={arrivals}/></BrowseSection>
      <BrowseSection title="Featured industrial products" icon={<Boxes/>} to="/products" linkLabel="View all products"><ProductGrid products={featured}/></BrowseSection>
    </>}
  </div>;
}

export function BrowseSection({title,icon,to,linkLabel,children}:{title:string;icon:React.ReactNode;to:"/categories"|"/brands"|"/products"|"/new-arrivals";linkLabel:string;children:React.ReactNode}) { return <section className="grid gap-4"><div className="flex items-end justify-between gap-4"><h2 className="flex items-center gap-2 font-display text-xl font-bold sm:text-2xl">{icon}{title}</h2><Link to={to} {...(to==="/products"?{search:{q:""}}:{})} className="shrink-0 text-xs font-semibold text-muted-foreground hover:text-foreground">{linkLabel}</Link></div>{children}</section>; }
export function ProductGrid({products}:{products:CatalogProduct[]}) { return products.length ? <div className="marketplace-product-grid">{products.map(product=><ProductTile key={product.id} product={product}/>)}</div> : <EmptyState/>; }
export function ProductTile({product}:{product:CatalogProduct}) { return <article className="marketplace-feature-card group"><Link to="/products/$productId" params={{productId:product.id}} className="marketplace-feature-image block p-3"><img src={product.image} alt={product.productName} loading="lazy"/></Link><p className="mt-3 truncate text-[10px] font-bold uppercase tracking-[0.12em] text-primary">{product.brand||product.subcategory}</p><Link to="/products/$productId" params={{productId:product.id}} className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 hover:text-primary">{product.productName}</Link><p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">{product.shortDescription}</p><div className="mt-3 flex items-center justify-between gap-2"><Link to="/products/$productId" params={{productId:product.id}} className="text-xs font-semibold hover:text-primary">View details <ArrowUpRight className="inline size-3.5"/></Link><Link to="/enquiry" search={{ product: product.productName }} className="text-[10px] font-bold text-primary">Request quote</Link></div></article>; }
export function BrandCards({brands}:{brands:CatalogBrand[]}) { return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{brands.map(brand=><Link key={brand.id} to="/products" search={{ q: brand.name }} className="marketplace-brand-card"><div className="marketplace-brand-logo">{brand.logoUrl?<img src={brand.logoUrl} alt="" className="size-full rounded-lg object-contain"/>:brand.name.slice(0,3).toUpperCase()}</div><span className="min-w-0"><span className="block truncate text-sm font-semibold">{brand.name}</span><span className="mt-1 block text-xs text-muted-foreground">{brand.productCount} {brand.productCount===1?"product":"products"}</span></span><ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground"/></Link>)}</div>; }
export function SearchForm({query,setQuery,onSubmit}:{query:string;setQuery:(value:string)=>void;onSubmit:()=>void}) { return <form onSubmit={event=>{event.preventDefault();onSubmit();}} className="flex items-center gap-3 rounded-full bg-card px-4"><Search className="size-5 shrink-0 text-muted-foreground"/><input aria-label="Search product catalog" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Product name, brand, model or specification" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"/><Button type="submit" size="sm" className="rounded-full">Search</Button></form>; }
export function EmptyState() { return <div className="rounded-lg bg-card px-5 py-12 text-center"><Search className="mx-auto size-7 text-muted-foreground"/><h2 className="mt-3 text-lg font-bold">No matching products</h2><p className="mt-1 text-sm text-muted-foreground">Try another product name, brand, model, category, or specification.</p></div>; }