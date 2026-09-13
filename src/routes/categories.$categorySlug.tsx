import { createFileRoute, notFound } from "@tanstack/react-router";
import { CatalogGrid } from "@/components/catalog-grid";
import { getCategory, products } from "@/lib/products";

export const Route = createFileRoute("/categories/$categorySlug")({
  loader: ({ params }) => {
    const category = getCategory(params.categorySlug);
    if (!category) throw notFound();
    return category;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Category"} | Agarwal Industrial Mart` },
      { name: "description", content: loaderData?.description ?? "Browse industrial products." },
      { property: "og:title", content: `${loaderData?.name ?? "Category"} | Agarwal Industrial Mart` },
      { property: "og:description", content: loaderData?.description ?? "Browse industrial products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Category,
});

function Category() {
  const category = Route.useLoaderData();
  const source = products.filter((product) => product.category === category.name);
  return (
    <div className="page-shell pb-24 pt-14">
      <div className="mb-12 max-w-3xl">
        <p className="tech-label text-primary">Product category</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">{category.name}</h1>
        <p className="mt-5 text-muted-foreground">{category.description}</p>
      </div>
      <CatalogGrid source={source} />
    </div>
  );
}
