import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { BrowseSection, BrandCards, ProductGrid } from "@/components/marketplace-catalog";
import { useMarketplaceData } from "@/components/marketplace-shell";
import { getCatalogCategory, listCategoryBrands } from "@/lib/marketplace.functions";

export const Route=createFileRoute("/categories/$categorySlug")({loader:async({params})=>{const category=await getCatalogCategory({data:{categoryId:params.categorySlug}});if(!category)throw notFound();const brands=await listCategoryBrands({data:{categoryId:category.id}});return{category,brands};},head:({loaderData})=>({meta:[
 {title:`${loaderData?.category.name??"Industrial Category"} | Agarwal Industrial Mart`},
 {name:"description",content:loaderData?.category.description??"Browse industrial products by category and brand."},
 {property:"og:title",content:`${loaderData?.category.name??"Industrial Category"} | Agarwal Industrial Mart`},
 {property:"og:description",content:loaderData?.category.description??"Explore available industrial product brands."},
 {property:"og:type",content:"website"},{name:"twitter:card",content:"summary"},
]}),component:Category});

function Category(){const {category,brands}=Route.useLoaderData();const {products}=useMarketplaceData();const categoryProducts=products.filter(product=>product.categoryId===category.id);return <div className="grid gap-8"><div><Link to="/categories" className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4"/>All categories</Link><p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-primary">Select a brand</p><h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{category.name}</h1><p className="mt-2 max-w-2xl text-sm text-muted-foreground">{category.description}</p></div>{brands.length?<BrowseSection title={`Brands in ${category.name}`} icon={null} to="/brands" linkLabel="All brands"><BrandCards brands={brands} categoryId={category.id}/></BrowseSection>:<p className="rounded-lg bg-card p-5 text-sm text-muted-foreground">Brand information is not listed yet for this category. You can still browse all available products below.</p>}<BrowseSection title="Products in this category" icon={null} to="/products" linkLabel="See product catalog"><ProductGrid products={categoryProducts}/></BrowseSection></div>;}