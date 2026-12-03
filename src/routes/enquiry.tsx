import { createFileRoute } from "@tanstack/react-router";
import { EnquiryForm } from "@/components/enquiry-form";
import { BUSINESS_EMAIL } from "@/lib/products";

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
    <div className="grid gap-8 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] xl:gap-12">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Product enquiry</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">Send your requirement</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
          Review your products and quantities, then tell our team what you need. Your request is saved for follow-up.
        </p>
        <div className="mt-8 rounded-lg bg-card p-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Email contact</p>
          <a href={`mailto:${BUSINESS_EMAIL}`} className="mt-2 inline-block font-semibold underline-offset-4 hover:underline">{BUSINESS_EMAIL}</a>
          <p className="mt-2 text-xs text-muted-foreground">No WhatsApp messaging is used for enquiries.</p>
        </div>
      </div>
      <EnquiryForm productName={product} />
    </div>
  );
}
