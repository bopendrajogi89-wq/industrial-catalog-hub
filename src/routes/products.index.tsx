import { createFileRoute } from "@tanstack/react-router";
import { CatalogGrid } from "@/components/catalog-grid";
import { products } from "@/lib/products";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>) => ({ q: typeof search["q"] === "string" ? String(search["q"]).slice(0, 120) : "" }),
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
  const { q } = Route.useSearch();
  return (
    <div className="page-shell pb-24 pt-14">
      <div className="mb-12 max-w-3xl">
        <p className="tech-label text-primary">Complete catalog</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">Industrial Products</h1>
        <p className="mt-5 text-muted-foreground">Search by product, brand, category, model or specification.</p>
      </div>
      <CatalogGrid source={products} initialQuery={q} />
    </div>
  );
}
