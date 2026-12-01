import { createFileRoute } from "@tanstack/react-router";
import { Store } from "lucide-react";
import { BrandCards } from "@/components/marketplace-catalog";
import { listCatalogBrands } from "@/lib/marketplace.functions";

export const Route=createFileRoute("/brands")({loader:()=>listCatalogBrands(),head:()=>({meta:[
 {title:"Industrial Brands | Agarwal Industrial Mart"},
 {name:"description",content:"Browse manufacturers represented in the Agarwal Industrial Mart catalog."},
 {property:"og:title",content:"Industrial Brands | Agarwal Industrial Mart"},
 {property:"og:description",content:"Browse verified industrial brands and their available products."},
 {property:"og:type",content:"website"},{name:"twitter:card",content:"summary"},
]}),component:Brands});
function Brands(){const brands=Route.useLoaderData();return <div className="grid gap-6"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Manufacturer directory</p><h1 className="mt-2 font-display text-3xl font-extrabold">Industrial Brands</h1><p className="mt-2 text-sm text-muted-foreground">{brands.length} brands in the current product catalog.</p></div>{brands.length?<BrandCards brands={brands}/>:<div className="rounded-lg bg-card px-5 py-12 text-center"><Store className="mx-auto size-7 text-muted-foreground"/><p className="mt-3 text-sm text-muted-foreground">No brand information is available yet.</p></div>}</div>;}