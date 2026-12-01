import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMarketplaceData } from "@/components/marketplace-shell";
import { EmptyState, ProductGrid, SearchForm } from "@/components/marketplace-catalog";
import { searchCatalog } from "@/lib/marketplace.functions";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>) => ({ q: typeof search["q"] === "string" ? String(search["q"]).slice(0, 120) : "", category: typeof search["category"] === "string" ? String(search["category"]).slice(0,120) : "", brand: typeof search["brand"] === "string" ? String(search["brand"]).slice(0,120) : "" }),
  head: () => ({
    meta: [
      { title: "Industrial Products | Agarwal Industrial Mart" },
      { name: "description", content: "Search the complete Agarwal Industrial Mart catalog of industrial tools, equipment and components." },
      { property: "og:title", content: "Industrial Products | Agarwal Industrial Mart" },
      { property: "og:description", content: "Search industrial tools, equipment and components." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Products,
});

function Products() {
 const {q,category,brand}=Route.useSearch();const {products,categories}=useMarketplaceData();const [query,setQuery]=useState(q);const navigate=useNavigate({from:"/products/"});const results=useMemo(()=>searchCatalog(q,products).filter(p=>(!category||p.categoryId===category)&&(!brand||p.brandId===brand)),[q,products,category,brand]);const categoryName=categories.find(row=>row.id===category)?.name;
 return <div className="grid gap-6"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Complete catalog{categoryName?` · ${categoryName}`:""}</p><h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{brand?`${results[0]?.brand??"Brand"} products`:"Industrial Products"}</h1><p className="mt-2 text-sm text-muted-foreground">{results.length} {results.length===1?"product":"products"} · Search names, brands, models and specifications.</p></div><SearchForm query={query} setQuery={setQuery} onSubmit={()=>void navigate({search:{q:query,category,brand}})}/>{results.length?<ProductGrid products={results}/>:<EmptyState/>}</div>;
}
