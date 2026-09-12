import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/products";

function keySpec(product: Product) {
  const entries = Object.entries(product.specifications).filter(([key]) => !["Brand", "Series"].includes(key));
  return entries[0];
}

export function ProductCard({ product }: { product: Product }) {
  const spec = keySpec(product);
  return (
    <article className="group relative flex min-w-0 flex-col">
      <Link
        to="/products/$productId"
        params={{ productId: product.id }}
        className="relative block overflow-hidden rounded-2xl bg-surface p-4 transition-shadow duration-300 group-hover:shadow-[0_20px_45px_-25px_rgba(0,0,0,0.45)] sm:p-8"
      >
        <div className="aspect-square">
          <img
            src={product.image}
            alt={product.productName}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
        {product.newProduct && (
          <span className="tech-label absolute left-3 top-3 rounded-full bg-primary px-2.5 py-1 text-[9px] text-primary-foreground sm:left-5 sm:top-5">New</span>
        )}
        <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-foreground text-background opacity-0 transition-all duration-300 group-hover:opacity-100 sm:bottom-5 sm:right-5">
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col pt-4">
        <p className="tech-label text-[10px] text-primary">{product.subcategory}</p>
        <h3 className="mt-2 line-clamp-3 font-display text-[13px] font-bold leading-snug sm:text-[15px]">
          <Link to="/products/$productId" params={{ productId: product.id }} className="after:absolute after:inset-0 sm:after:hidden">
            {product.productName}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">{product.shortDescription}</p>
        {spec && (
          <p className="mt-3 text-[11px] font-medium text-muted-foreground">
            <span className="tech-label text-[9px] opacity-60">{spec[0]}</span>
            <span className="mx-1.5 opacity-30">/</span>
            <span className="text-foreground">{spec[1]}</span>
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold">
          <Link to="/products/$productId" params={{ productId: product.id }} className="group/link inline-flex items-center gap-1.5 hover:text-primary">
            View details <ArrowUpRight className="size-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>
          <Link to="/enquiry" search={{ product: product.productName }} className="relative z-10 text-primary hover:underline">
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
