import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Gauge, Layers, MessageSquare, Package, ShieldCheck, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { EnquiryForm } from "@/components/enquiry-form";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Industrial Product Catalog | Agarwal Industrial Mart" },
      { name: "description", content: "Browse industrial power tools, generators, cutting equipment, motor parts and supplies from Agarwal Industrial Mart." },
      { property: "og:title", content: "Industrial Product Catalog | Agarwal Industrial Mart" },
      { property: "og:description", content: "Industrial power tools, generators, cutting equipment and components for professional B2B buyers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const arrivals = products.filter((product) => product.newProduct).slice(0, 3);
  const hero = featured[0] ?? products[0]!;
  const subcategoryCount = new Set(products.map((product) => product.subcategory)).size;
  const applicationCount = new Set(products.flatMap((product) => product.applications)).size;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-industrial text-industrial-foreground">
        <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="glow-primary pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] opacity-40" />
        <div className="page-shell relative grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24">
          <div className="reveal max-w-2xl">
            <span className="tech-label inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-primary">
              <span className="size-1.5 rounded-full bg-primary" /> Industrial Products &amp; Supplies
            </span>
            <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
              Professional industrial products and engineering solutions.
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 opacity-65 sm:text-lg">
              A precise, technical catalog of power tools, cutting equipment, generators and components —
              selected for workshops, contractors and industrial buyers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/products" search={{ q: "" }}>Explore Products <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-white/25 bg-transparent px-7 text-industrial-foreground hover:bg-white/10 hover:text-industrial-foreground">
                <Link to="/enquiry" search={{ product: "" }}>Contact Us</Link>
              </Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/10 pt-8">
              <HeroStat value={`${products.length}+`} label="Products" />
              <HeroStat value={`${categories.length}`} label="Categories" />
              <HeroStat value={`${applicationCount}+`} label="Applications" />
            </div>
          </div>

          <div className="relative">
            <div className="glow-primary pointer-events-none absolute inset-0 scale-110 opacity-70" />
            <img
              src={hero.image}
              alt={hero.productName}
              className="relative mx-auto w-full max-w-xl object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]"
            />
            <Link
              to="/products/$productId"
              params={{ productId: hero.id }}
              className="relative mx-auto mt-2 flex max-w-md items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur transition-colors hover:border-primary/50"
            >
              <span className="min-w-0">
                <span className="tech-label block text-[10px] text-primary">Featured</span>
                <span className="mt-1 line-clamp-2 block text-sm font-semibold">{hero.productName}</span>
              </span>
              <ArrowUpRight className="size-5 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="page-shell grid gap-10 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:py-28">
        <div>
          <p className="tech-label text-primary">Agarwal Industrial Mart</p>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
            A product-first industrial catalog, built for professionals.
          </h2>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          <p className="text-base leading-8 text-muted-foreground sm:col-span-2">
            Every listing carries the specifications, features and applications you need to make a decision —
            no clutter, no guesswork. Find the product, send the requirement, get a reply by email.
          </p>
          <IntroPoint icon={Package} title="Complete product data" body="Specifications, applications and features on every product page." />
          <IntroPoint icon={MessageSquare} title="Email-first enquiries" body="Send your requirement and quantity directly from any product." />
        </div>
      </section>

      {/* CATEGORIES — asymmetric */}
      <section className="border-y border-hairline bg-surface">
        <div className="page-shell section-space">
          <SectionHead label="Browse by category" title="Built around your requirement" to="/categories" cta="All categories" />
          <div className="mt-12 grid gap-5 md:grid-cols-6">
            {categories.map((category, index) => {
              const image = products.find((product) => product.category === category.name)?.image;
              const large = index % 3 === 0;
              return (
                <Link
                  key={category.slug}
                  to="/categories/$categorySlug"
                  params={{ categorySlug: category.slug }}
                  className={`group relative flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-3xl bg-industrial p-7 text-industrial-foreground transition-all duration-300 hover:-translate-y-1 ${large ? "md:col-span-4 md:min-h-[20rem]" : "md:col-span-2"}`}
                >
                  {image && (
                    <img
                      src={image}
                      alt=""
                      aria-hidden
                      loading="lazy"
                      className="pointer-events-none absolute -right-6 top-1/2 w-40 -translate-y-1/2 object-contain opacity-25 transition-all duration-500 group-hover:scale-110 group-hover:opacity-40 md:w-56"
                    />
                  )}
                  <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-50" />
                  <div className="relative">
                    <span className="tech-label text-primary">
                      {products.filter((product) => product.category === category.name).length} Products
                    </span>
                    <h3 className={`mt-3 font-bold leading-tight ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{category.name}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-6 opacity-60">{category.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="page-shell section-space">
        <SectionHead label="Product catalog" title="Featured industrial products" to="/products" cta="View all products" />
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="relative overflow-hidden bg-industrial text-industrial-foreground">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="page-shell section-space relative">
          <div className="max-w-2xl">
            <p className="tech-label text-primary">Industrial capabilities</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Technical advantages across the range</h2>
          </div>
          <div className="mt-14 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <Capability icon={Wrench} title="Professional-grade tools" body="Heavy-duty machines built for continuous site and workshop use." />
            <Capability icon={Gauge} title="Specification clarity" body="Power, size, speed and duty listed so you can compare quickly." />
            <Capability icon={ShieldCheck} title="Quality focus" body="Products chosen from established industrial brands." />
            <Capability icon={Layers} title="Wide application coverage" body={`${applicationCount}+ listed industrial applications across the catalog.`} />
            <Capability icon={Package} title="Expanding catalog" body={`${subcategoryCount} product types and growing as new lines arrive.`} />
            <Capability icon={MessageSquare} title="Fast B2B response" body="Enquiries reach our team directly and are answered by email." />
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="page-shell section-space">
        <SectionHead label="Latest additions" title="New arrivals" to="/new-arrivals" cta="See all new" />
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-3">
          {arrivals.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {/* CTA / ENQUIRY */}
      <section className="border-t border-hairline bg-surface">
        <div className="page-shell section-space grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="tech-label text-primary">Get in touch</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Tell us what you need.</h2>
            <p className="mt-5 max-w-md leading-8 text-muted-foreground">
              Share the product, quantity and application. Our team replies by email with availability and details.
            </p>
          </div>
          <EnquiryForm compact />
        </div>
      </section>
    </>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl font-extrabold sm:text-4xl">{value}</p>
      <p className="tech-label mt-1 opacity-50">{label}</p>
    </div>
  );
}

function IntroPoint({ icon: Icon, title, body }: { icon: typeof Package; title: string; body: string }) {
  return (
    <div>
      <Icon className="size-5 text-primary" />
      <h3 className="mt-4 font-bold">{title}</h3>
      <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{body}</p>
    </div>
  );
}

function Capability({ icon: Icon, title, body }: { icon: typeof Package; title: string; body: string }) {
  return (
    <div className="border-t border-white/10 pt-6">
      <Icon className="size-5 text-primary" />
      <h3 className="mt-4 text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-7 opacity-60">{body}</p>
    </div>
  );
}

function SectionHead({ label, title, to, cta }: { label: string; title: string; to: "/products" | "/categories" | "/new-arrivals"; cta: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
      <div>
        <p className="tech-label text-primary">{label}</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">{title}</h2>
      </div>
      <Link
        to={to}
        {...(to === "/products" ? { search: { q: "" } } : {})}
        className="group hidden items-center gap-2 text-sm font-semibold sm:inline-flex"
      >
        {cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
