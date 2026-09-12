import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Factory, Gauge, Layers, MessageSquare, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Agarwal Industrial Mart" },
      { name: "description", content: "Agarwal Industrial Mart supplies industrial power tools, cutting equipment, generators and components for professional B2B requirements." },
      { property: "og:title", content: "About Us | Agarwal Industrial Mart" },
      { property: "og:description", content: "Industrial power tools, cutting equipment, generators and components for professional B2B requirements." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { icon: Boxes, title: "Wide product range", body: "A focused, continually expanding catalog of industrial tools, equipment and components." },
  { icon: ShieldCheck, title: "Quality focus", body: "Products selected from established industrial brands for professional, everyday site use." },
  { icon: MessageSquare, title: "Fast response", body: "Every enquiry reaches our team by email and is answered with product and availability details." },
  { icon: Layers, title: "Custom requirements", body: "Tell us the specification you need and we will source the closest match from our range." },
  { icon: Factory, title: "B2B support", body: "Built for workshops, contractors, fabricators and industrial buyers." },
  { icon: Gauge, title: "Technical clarity", body: "Specifications, features and applications listed for every product in the catalog." },
];

function About() {
  const subcategoryCount = new Set(products.map((product) => product.subcategory)).size;
  const applicationCount = new Set(products.flatMap((product) => product.applications)).size;

  return (
    <>
      <section className="bg-industrial text-industrial-foreground">
        <div className="page-shell section-space max-w-4xl">
          <p className="tech-label text-primary">About us</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Professional industrial products and engineering solutions.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 opacity-65 sm:text-lg">
            Agarwal Industrial Mart is a product-first industrial supplier. Our catalog brings together power tools,
            cutting equipment, generators and motor components used daily by workshops, fabricators and contractors.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="page-shell grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4">
          <Stat value={`${products.length}+`} label="Catalog products" />
          <Stat value={`${categories.length}`} label="Product categories" />
          <Stat value={`${subcategoryCount}`} label="Product types" />
          <Stat value={`${applicationCount}+`} label="Industrial applications" />
        </div>
      </section>

      <section className="page-shell section-space">
        <div className="max-w-2xl">
          <p className="tech-label text-primary">Why choose us</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Built around how industrial buyers actually work.</h2>
        </div>
        <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <Icon className="size-6 text-primary" />
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-hairline bg-surface">
        <div className="page-shell section-space flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Have a requirement in mind?</h2>
            <p className="mt-3 text-muted-foreground">Send us the product and quantity — we respond by email.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7"><Link to="/enquiry" search={{ product: "" }}>Contact Us <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-7"><Link to="/products" search={{ q: "" }}>Explore Products</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-1">
      <p className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">{value}</p>
      <p className="tech-label mt-2 text-muted-foreground">{label}</p>
    </div>
  );
}
