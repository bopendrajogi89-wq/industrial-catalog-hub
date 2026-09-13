import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/categories/")({
  head: () => ({
    meta: [
      { title: "Product Categories | Agarwal Industrial Mart" },
      { name: "description", content: "Browse industrial products by category and subcategory." },
      { property: "og:title", content: "Product Categories | Agarwal Industrial Mart" },
      { property: "og:description", content: "Browse industrial products by category and subcategory." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Categories,
});

function Categories() {
  return (
    <div className="page-shell pb-24 pt-14">
      <div className="max-w-2xl">
        <p className="tech-label text-primary">Catalog directory</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">Categories</h1>
        <p className="mt-5 text-muted-foreground">Every product line in the Agarwal Industrial Mart catalog.</p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-6">
        {categories.map((category, index) => {
          const image = products.find((product) => product.category === category.name)?.image;
          const large = index % 3 === 0;
          return (
            <Link
              key={category.slug}
              to="/categories/$categorySlug"
              params={{ categorySlug: category.slug }}
              className={`group relative flex min-h-[16rem] flex-col justify-end overflow-hidden rounded-3xl bg-industrial p-7 text-industrial-foreground transition-transform duration-300 hover:-translate-y-1 ${large ? "md:col-span-4 md:min-h-[20rem]" : "md:col-span-2"}`}
            >
              {image && (
                <img src={image} alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -right-6 top-1/2 w-40 -translate-y-1/2 object-contain opacity-25 transition-all duration-500 group-hover:scale-110 group-hover:opacity-40 md:w-56" />
              )}
              <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative">
                <span className="tech-label text-primary">{products.filter((product) => product.category === category.name).length} Products</span>
                <h2 className={`mt-3 font-bold leading-tight ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{category.name}</h2>
                <p className="mt-3 max-w-sm text-sm leading-6 opacity-60">{category.description}</p>
                <p className="mt-4 max-w-sm text-xs opacity-45">{category.subcategories.join(" · ")}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
