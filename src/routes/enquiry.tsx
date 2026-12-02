import { createFileRoute } from "@tanstack/react-router";
import { EnquiryForm } from "@/components/enquiry-form";
import { BUSINESS_EMAIL } from "@/lib/products";
import { useMarketplaceCart } from "@/components/marketplace-shell";

export const Route = createFileRoute("/enquiry")({
  validateSearch: (search: Record<string, unknown>) => ({ product: typeof search["product"] === "string" ? String(search["product"]).slice(0, 300) : "" }),
  head: () => ({
    meta: [
      { title: "Contact & Product Enquiry | Agarwal Industrial Mart" },
      { name: "description", content: "Send a product or sourcing enquiry to Agarwal Industrial Mart." },
      { property: "og:title", content: "Contact & Product Enquiry | Agarwal Industrial Mart" },
      { property: "og:description", content: "Send a product or sourcing enquiry to Agarwal Industrial Mart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Enquiry,
});

function Enquiry() {
  const { product } = Route.useSearch();
  return (
    <div className="page-shell grid gap-12 pb-24 pt-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
      <div>
        <p className="tech-label text-primary">Contact us</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl">Send your requirement</h1>
        <p className="mt-6 max-w-md leading-8 text-muted-foreground">
          Share the product, quantity and application you need. Our team will respond by email.
        </p>
        <div className="mt-10 border-t border-hairline pt-6">
          <p className="tech-label text-muted-foreground">Email</p>
          <a href={`mailto:${BUSINESS_EMAIL}`} className="mt-1 inline-block font-semibold underline-offset-4 hover:underline">{BUSINESS_EMAIL}</a>
        </div>
      </div>
      <EnquiryForm productName={product} />
    </div>
  );
}
