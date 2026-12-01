import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Boxes } from "lucide-react";
import { useMarketplaceData } from "@/components/marketplace-shell";

export const Route=createFileRoute("/categories/")({head:()=>({meta:[
 {title:"Industrial Product Categories | Agarwal Industrial Mart"},
 {name:"description",content:"Browse industrial products by their verified catalog categories and manufacturers."},
 {property:"og:title",content:"Industrial Product Categories | Agarwal Industrial Mart"},
 {property:"og:description",content:"Choose a product category to see the brands and products available."},
 {property:"og:type",content:"website"},{name:"twitter:card",content:"summary"},
]}),component:Categories});

function Categories(){const {categories,products}=useMarketplaceData();return <div className="grid gap-6"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Catalog directory</p><h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">Categories</h1><p className="mt-2 text-sm text-muted-foreground">Choose a product line to explore its manufacturers and products.</p></div><div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">{categories.map(category=>{const sample=products.find(product=>product.categoryId===category.id);const count=products.filter(product=>product.categoryId===category.id).length;return <Link key={category.id} to="/categories/$categorySlug" params={{categorySlug:category.id}} className="marketplace-category-card min-h-[112px]"><img src={category.imageUrl} alt=""/><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{category.name}</span><span className="mt-1 line-clamp-2 text-xs text-muted-foreground">{category.description}</span><span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.12em] text-primary">{count} products{sample?.brand?` · ${sample.brand}`:""}</span></span><ArrowUpRight className="size-4 shrink-0 text-muted-foreground"/></Link>;})}</div><Link to="/brands" className="flex items-center gap-2 text-sm font-semibold text-primary"><Boxes className="size-4"/>Browse all verified brands</Link></div>;}