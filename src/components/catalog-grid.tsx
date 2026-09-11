import { SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import { searchProducts, type Product } from "@/lib/products";
export function CatalogGrid({ source, initialQuery = "" }: { source: Product[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery); const [subcategory, setSubcategory] = useState("All");
  const subs = ["All", ...Array.from(new Set(source.map((p) => p.subcategory)))];
  const results = useMemo(() => searchProducts(query, source).filter((p) => subcategory === "All" || p.subcategory === subcategory), [query, source, subcategory]);
  const filters = <div className="grid gap-2">{subs.map((sub) => <Button key={sub} variant={subcategory === sub ? "default" : "outline"} className="justify-start whitespace-normal text-left" onClick={() => setSubcategory(sub)}>{sub}</Button>)}</div>;
  return <div><div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] gap-2"><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands, categories or specifications..." className="h-12 bg-card"/><Sheet><SheetTrigger asChild><Button variant="outline" size="icon" className="h-12 w-12 lg:hidden"><SlidersHorizontal/><span className="sr-only">Open filters</span></Button></SheetTrigger><SheetContent side="left"><SheetHeader><SheetTitle>Filter products</SheetTitle></SheetHeader><div className="mt-6">{filters}</div></SheetContent></Sheet></div>
  <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]"><aside className="hidden lg:block"><p className="mb-3 text-xs font-bold uppercase text-muted-foreground">Subcategory</p>{filters}</aside><div><div className="mb-4 flex items-center justify-between text-sm text-muted-foreground"><span>{results.length} {results.length === 1 ? "product" : "products"}</span>{query && <span>Results for “{query}”</span>}</div>{results.length ? <div className="grid grid-cols-2 gap-3 md:grid-cols-2 xl:grid-cols-3 sm:gap-5">{results.map((product) => <ProductCard key={product.id} product={product}/>)}</div> : <div className="border border-dashed border-border bg-card p-10 text-center"><h2 className="text-2xl font-bold">No matching products</h2><p className="mt-2 text-sm text-muted-foreground">Try a broader product, brand, category or specification.</p></div>}</div></div></div>;
}
