import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";

export const Route = createFileRoute("/new-arrivals")({
  head: () => ({
    meta: [
      { title: "New Industrial Products | Agarwal Industrial Mart" },
      { name: "description", content: "See the latest industrial products added to our catalog." },
      { property: "og:title", content: "New Industrial Products | Agarwal Industrial Mart" },
      { property: "og:description", content: "See the latest industrial products added to our catalog." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewArrivals,
});

function NewArrivals() {
  return (
    <div className="page-shell pb-24 pt-14">
      <div className="mb-14 max-w-2xl">
        <p className="tech-label text-primary">Latest additions</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">New Arrivals</h1>
        <p className="mt-5 text-muted-foreground">Recently added products in the Agarwal Industrial Mart catalog.</p>
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">
        {products.filter((product) => product.newProduct).map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
