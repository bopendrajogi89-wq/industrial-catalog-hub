import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, Send } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { ProductCard } from "@/components/product-card";
import { getProduct, products } from "@/lib/products";

export const Route = createFileRoute("/products/$productId")({
  loader: ({ params }) => {
    const product = getProduct(params.productId);
    if (!product) throw notFound();
    return product;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.productName} | Agarwal Industrial Mart` : "Product not found | Agarwal Industrial Mart" },
      { name: "description", content: loaderData?.shortDescription ?? "Industrial product details." },
      { property: "og:title", content: loaderData?.productName ?? "Industrial Product" },
      { property: "og:description", content: loaderData?.shortDescription ?? "Industrial product details." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Detail,
});

function Detail() {
  const product = Route.useLoaderData();
  const gallery = product.galleryImages.length ? product.galleryImages : [product.image];
  const [active, setActive] = useState(0);
  const sameCategory = products.filter((item) => item.category === product.category && item.id !== product.id);
  const others = products.filter((item) => item.category !== product.category && item.id !== product.id);
  const related = [...sameCategory, ...others].slice(0, 12);

  return (
    <>
      <div className="page-shell flex items-center gap-2 py-5 text-sm text-muted-foreground">
        <Link to="/products" search={{ q: "" }} className="inline-flex items-center gap-1.5 hover:text-foreground">
          <ArrowLeft className="size-4" /> Products
        </Link>
        <span className="opacity-40">/</span>
        <span className="truncate">{product.subcategory}</span>
      </div>

      <section className="page-shell grid gap-12 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-3xl bg-surface p-8 sm:p-14">
            <img src={gallery[active]} alt={product.productName} className="aspect-square w-full object-contain" />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {gallery.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`View image ${index + 1}`}
                  className={`size-20 overflow-hidden rounded-xl bg-surface p-2 transition-all ${active === index ? "ring-2 ring-primary" : "opacity-70 hover:opacity-100"}`}
                >
                  <img src={image} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="tech-label text-primary">{product.category}</p>
          <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">{product.productName}</h1>
          <p className="mt-6 text-base leading-8 text-muted-foreground">{product.description}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to="/enquiry" search={{ product: product.productName }}><Send /> Enquire about this product</Link>
            </Button>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" />{product.availability}
            </span>
          </div>

          <div className="mt-12">
            <h2 className="tech-label text-muted-foreground">Technical specifications</h2>
            <dl className="mt-5 grid gap-px overflow-hidden rounded-2xl bg-hairline sm:grid-cols-2">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="bg-background p-4">
                  <dt className="tech-label text-[10px] text-muted-foreground">{key}</dt>
                  <dd className="mt-1.5 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="tech-label text-muted-foreground">Key features</h2>
              <List items={product.features} />
            </div>
            <div>
              <h2 className="tech-label text-muted-foreground">Applications</h2>
              <List items={product.applications} />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-hairline">
          <div className="page-shell section-space">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
              <div>
                <p className="tech-label text-primary">Same category</p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Related products</h2>
              </div>
              <Link to="/categories" className="group hidden items-center gap-2 text-sm font-semibold sm:inline-flex">
                All categories <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
            <div className="-mx-6 mt-12 overflow-x-auto px-6 pb-4 [scrollbar-width:thin] sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
              <div className="flex snap-x snap-mandatory gap-5">
                {related.map((item) => (
                  <div key={item.id} className="w-[72vw] shrink-0 snap-start sm:w-[46%] lg:w-[31%]">
                    <ProductCard product={item} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-hairline bg-surface">
        <div className="page-shell section-space max-w-4xl">
          <p className="tech-label text-primary">Product enquiry</p>
          <h2 className="mb-8 mt-3 text-3xl font-bold sm:text-4xl">Request details</h2>
          <EnquiryForm productName={product.productName} />
        </div>
      </section>
    </>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid gap-3.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-6">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" />{item}
        </li>
      ))}
    </ul>
  );
}
