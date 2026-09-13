import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ProductCard } from "@/components/product-card";
import { searchProducts, type Product } from "@/lib/products";

export function CatalogGrid({ source, initialQuery = "" }: { source: Product[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [subcategory, setSubcategory] = useState("All");
  const subs = ["All", ...Array.from(new Set(source.map((product) => product.subcategory)))];
  const results = useMemo(
    () => searchProducts(query, source).filter((product) => subcategory === "All" || product.subcategory === subcategory),
    [query, source, subcategory],
  );

  const filters = (
    <div className="flex flex-wrap gap-2 lg:grid">
      {subs.map((sub) => (
        <button
          key={sub}
          type="button"
          onClick={() => setSubcategory(sub)}
          className={`rounded-full px-4 py-2 text-left text-sm font-medium transition-colors lg:rounded-lg ${
            subcategory === sub ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          {sub}
        </button>
      ))}
    </div>
  );

  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-hairline pb-4">
        <div className="flex min-w-0 items-center gap-3">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, brands or specifications..."
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-muted-foreground sm:text-xl"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="text-muted-foreground hover:text-foreground">
              <X className="size-4" />
            </button>
          )}
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="rounded-full lg:hidden">
              <SlidersHorizontal /> Filter
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader><SheetTitle>Filter products</SheetTitle></SheetHeader>
            <div className="mt-6 px-4">{filters}</div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <p className="tech-label mb-4 text-muted-foreground">Subcategory</p>
          {filters}
        </aside>
        <div>
          <div className="mb-8 flex items-center justify-between text-sm text-muted-foreground">
            <span>{results.length} {results.length === 1 ? "product" : "products"}</span>
            {query && <span className="truncate">Results for “{query}”</span>}
          </div>
          {results.length ? (
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 xl:grid-cols-3">
              {results.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-3xl bg-surface p-12 text-center">
              <h2 className="text-2xl font-bold">No matching products</h2>
              <p className="mt-2 text-sm text-muted-foreground">Try a broader product, brand, category or specification.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
