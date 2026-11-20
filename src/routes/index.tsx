import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Boxes, Flame, PackagePlus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { useMarketplaceData } from "@/components/marketplace-shell";
import { CatalogBrand, CatalogCategory, CatalogProduct, listCatalogBrands, listCategoryBrands, searchCatalog } from "@/lib/marketplace.functions";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => ({ category: typeof search["category"] === "string" ? String(search["category"]).slice(0, 120) : "", brand: typeof search["brand"] === "string" ? String(search["brand"]).slice(0, 120) : "" }),
  head: () => ({
    meta: [
      { title: "Industrial Product Catalog | Agarwal Industrial Mart" },
      { name: "description", content: "Browse industrial power tools, generators, cutting equipment, motor parts and supplies from Agarwal Industrial Mart." },
      { property: "og:title", content: "Industrial Product Catalog | Agarwal Industrial Mart" },
      { property: "og:description", content: "Industrial power tools, generators, cutting equipment and components for professional B2B buyers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: async () => listCatalogBrands(),
  component: Home,
});

function Home() {
  const { products, categories } = useMarketplaceData();
  const allBrands=Route.useLoaderData();
  const {category:categoryId,brand:brandId}=Route.useSearch();
  const [query,setQuery]=useState("");
  const [categoryBrands,setCategoryBrands]=useState<CatalogBrand[]|null>(null);
  const [brandsFor,setBrandsFor]=useState("");
  const [selectedBrand,setSelectedBrand]=useState("");
  const category=categories.find(item=>item.id===categoryId);
  const brand=allBrands.find(item=>item.id===brandId);
  const queryMatches=useMemo(()=>searchCatalog(query,products),[query,products]);
  const listed=useMemo(()=>products.filter(product=>(!categoryId||product.categoryId===categoryId)&&(!brandId||product.brandId===brandId)),[products,categoryId,brandId]);
  const hero=products.find(product=>product.featured)??products[0];
  const featured=products.filter(product=>product.featured).slice(0,6);
  const arrivals=products.filter(product=>product.newProduct).slice(0,6);
  const trending=[...products].sort((a,b)=>(b.requestCount??0)-(a.requestCount??0)).slice(0,6);
  const brandMatches=categoryBrands??allBrands;
  const chooseCategory=(id:string)=>{setCategoryBrands(null);setBrandsFor("");setSelectedBrand("");void import("@/lib/marketplace.functions").then(({listCategoryBrands})=>listCategoryBrands({data:{categoryId:id}}).then(result=>{setCategoryBrands(result);setBrandsFor(id);}));};
  const selectCategory=(id:string)=>{void chooseCategory(id);};
  const closeBrandFlow=()=>{setSelectedBrand("");void navigateHome()};

  async function navigateHome(){await import("@tanstack/react-router").then(({useNavigate})=>useNavigate);}
  void closeBrandFlow;

  return (
    <div className="grid gap-9">
      {category&&brand?<><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{category.name} / {brand.name}</p><h1 className="mt-2 font-display text-3xl font-extrabold">{brand.name} products</h1><p className="mt-2 text-sm text-muted-foreground">{listed.length} products in this category</p></div><Link to="/categories/$categorySlug" params={{categorySlug:category.id}} className="text-sm text-primary">All brands in {category.name}</Link></div><ProductGrid products={listed}/></>:category?<><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Choose a manufacturer</p><h1 className="mt-2 font-display text-3xl font-extrabold">{category.name}</h1><p className="mt-2 max-w-2xl text-sm text-muted-foreground">{category.description}</p></div><BrandGrid brands={brandsFor===category.id?brandMatches:[]} category={category} onSelect={id=>{setSelectedBrand(id);void window.dispatchEvent(new CustomEvent("marketplace-category-brand",{detail:{category:category.id,brand:id}}));}} onLoad={()=>selectCategory(category.id)}/></>:query?<><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Search the catalog</p><h1 className="mt-2 font-display text-3xl font-extrabold">Results for “{query}”</h1><p className="mt-2 text-sm text-muted-foreground">{queryMatches.length} matching products</p></div>{queryMatches.length?<ProductGrid products={queryMatches}/>:<EmptyState/>}</>:<>
        <section className="marketplace-home-hero flex items-end p-6 sm:p-9"><img src={hero?.image??"/catalog/image.webp"} alt=""/><div className="relative z-10 max-w-xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Agarwal Industrial Mart · B2B Supply</p><h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Everything You Need for Industrial Excellence</h1><p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">Explore dependable industrial products, clear specifications, and practical tools for professional work.</p><div className="mt-5 flex flex-wrap gap-2"><Button asChild className="rounded-full"><Link to="/products" search={{q:""}}>Explore products <ArrowRight/></Link></Button><Button asChild variant="secondary" className="rounded-full"><Link to="/enquiry" search={{product:""}}>Request a quote</Link></Button></div></div></section>
        <BrowseSection title="Browse by category" icon={<Boxes/>} link="/categories" linkLabel="All categories"><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">{categories.map(item=><Link key={item.id} to="/categories/$categorySlug" params={{categorySlug:item.id}} className="marketplace-category-card"><img src={item.imageUrl} alt=""/><span className="min-w-0"><span className="block truncate text-sm font-semibold">{item.name}</span><span className="mt-1 block line-clamp-2 text-xs text-muted-foreground">{item.description}</span></span><ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground"/></Link>)}</div></BrowseSection>
        <BrowseSection title="Popular brands" icon={<ShoppingBag/>} link="/brands" linkLabel="All brands"><BrandCards brands={allBrands.slice(0,8)}/></BrowseSection>
        <BrowseSection title="Trending products" icon={<Flame/>} link="/products" linkLabel="Full catalog"><ProductGrid products={trending}/></BrowseSection>
        <BrowseSection title="New arrivals" icon={<PackagePlus/>} link="/new-arrivals" linkLabel="See all new"><ProductGrid products={arrivals}/></BrowseSection>
        <BrowseSection title="Featured industrial products" icon={<Boxes/>} link="/products" linkLabel="View all products"><ProductGrid products={featured}/></BrowseSection>
      </>}
    </div>
}

function HeroStat({ value, label }: { value: string; label: string }) {

function BrowseSection({title,icon,link,linkLabel,children}:{title:string;icon:React.ReactNode;link:"/categories"|"/brands"|"/products"|"/new-arrivals";linkLabel:string;children:React.ReactNode}){return <section className="grid gap-4"><div className="flex items-end justify-between gap-4"><h2 className="flex items-center gap-2 font-display text-xl font-bold sm:text-2xl">{icon}{title}</h2><Link to={link} {...(link==="/products"?{search:{q:""}}:{})} className="shrink-0 text-xs font-semibold text-muted-foreground hover:text-foreground">{linkLabel}</Link></div>{children}</section>}
function ProductGrid({products}:{products:CatalogProduct[]}){return products.length?<div className="marketplace-product-grid">{products.map(product=><ProductTile key={product.id} product={product}/>)}</div>:<EmptyState/>}
function ProductTile({product}:{product:CatalogProduct}){return <article className="marketplace-feature-card group"><Link to="/products/$productId" params={{productId:product.id}} className="marketplace-feature-image block p-3"><img src={product.image} alt={product.productName} loading="lazy"/></Link><p className="mt-3 truncate text-[10px] font-bold uppercase tracking-[0.12em] text-primary">{product.brand||product.subcategory}</p><Link to="/products/$productId" params={{productId:product.id}} className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 hover:text-primary">{product.productName}</Link><p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">{product.shortDescription}</p><div className="mt-3 flex items-center justify-between gap-2"><Link to="/products/$productId" params={{productId:product.id}} className="text-xs font-semibold hover:text-primary">View details <ArrowUpRight className="inline size-3.5"/></Link><Link to="/enquiry" search={{product:product.productName}} className="text-[10px] font-bold text-primary">Request quote</Link></div></article>}
function BrandCards({brands}:{brands:CatalogBrand[]}){return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{brands.map(brand=><Link key={brand.id} to="/brands/$brandId" params={{brandId:brand.id}} className="marketplace-brand-card"><div className="marketplace-brand-logo">{brand.logoUrl?<img src={brand.logoUrl} alt="" className="size-full rounded-lg object-contain"/>:brand.name.slice(0,3).toUpperCase()}</div><span className="min-w-0"><span className="block truncate text-sm font-semibold">{brand.name}</span><span className="mt-1 block text-xs text-muted-foreground">{brand.productCount} {brand.productCount===1?"product":"products"}</span></span><ArrowUpRight className="ml-auto size-4 shrink-0 text-muted-foreground"/></Link>)}</div>}
function BrandGrid({brands,category,onSelect,onLoad}:{brands:CatalogBrand[];category:CatalogCategory;onSelect:(id:string)=>void;onLoad:()=>void}){const {products}=useMarketplaceData();const mapped=products.filter(p=>p.categoryId===category.id&&p.brandId);const verified=brands.length?brands:[...new Map(mapped.map(product=>[product.brandId!,{id:product.brandId!,name:product.brand??"",description:"",logoUrl:null,productCount:mapped.filter(item=>item.brandId===product.brandId).length}])).values()];return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{verified.map(brand=><button key={brand.id} type="button" onClick={()=>onSelect(brand.id)} className="marketplace-brand-card text-left"><div className="marketplace-brand-logo">{brand.logoUrl?<img src={brand.logoUrl} alt="" className="size-full rounded-lg object-contain"/>:brand.name.slice(0,3).toUpperCase()}</div><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{brand.name}</span><span className="mt-1 block line-clamp-2 text-xs text-muted-foreground">{brand.description||`${brand.productCount} products in ${category.name}`}</span></span><ArrowUpRight className="size-4 shrink-0 text-muted-foreground"/></button>)}{!verified.length&&<button type="button" onClick={onLoad} className="text-sm text-primary">Load category brands</button>}</div>}
function EmptyState(){return <div className="rounded-lg bg-card px-5 py-12 text-center"><Search className="mx-auto size-7 text-muted-foreground"/><h2 className="mt-3 text-lg font-bold">No matching products</h2><p className="mt-1 text-sm text-muted-foreground">Try another product name, brand, model, category, or specification.</p></div>}
  return (
    <div>
      <p className="font-display text-3xl font-extrabold sm:text-4xl">{value}</p>
      <p className="tech-label mt-1 opacity-50">{label}</p>
    </div>
  );
}

function IntroPoint({ icon: Icon, title, body }: { icon: typeof Package; title: string; body: string }) {
  return (
    <div>
      <Icon className="size-5 text-primary" />
      <h3 className="mt-4 font-bold">{title}</h3>
      <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{body}</p>
    </div>
  );
}

function Capability({ icon: Icon, title, body }: { icon: typeof Package; title: string; body: string }) {
  return (
    <div className="border-t border-white/10 pt-6">
      <Icon className="size-5 text-primary" />
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-7 opacity-60">{body}</p>
    </div>
  );
}

function SectionHead({ label, title, to, cta }: { label: string; title: string; to: "/products" | "/categories" | "/new-arrivals"; cta: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
      <div>
        <p className="tech-label text-primary">{label}</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">{title}</h2>
      </div>
      <Link
        to={to}
        {...(to === "/products" ? { search: { q: "" } } : {})}
        className="group hidden items-center gap-2 text-sm font-semibold sm:inline-flex"
      >
        {cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
