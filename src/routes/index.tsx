import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Boxes, Search, ShieldCheck, Wrench } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/product-card";
import { EnquiryForm } from "@/components/enquiry-form";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Industrial Product Catalog | Agarwal Industrial Mart" },
    { name: "description", content: "Browse industrial tools, generators, cutting equipment, motor parts and supplies from Agarwal Industrial Mart." },
    { property: "og:title", content: "Industrial Product Catalog | Agarwal Industrial Mart" },
    { property: "og:description", content: "Browse industrial tools, generators, cutting equipment, motor parts and supplies." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Home,
});
function Home() {
  const [query, setQuery] = useState(""); const navigate = useNavigate();
  function submit(e: FormEvent) { e.preventDefault(); void navigate({ to: "/products", search: { q: query } }); }
  return <>
    <section className="industrial-grid border-b border-border bg-industrial text-industrial-foreground"><div className="page-shell grid min-h-[66vh] content-center py-16 md:min-h-[70vh]"><div className="max-w-4xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">Industrial Products & Supplies</p><h1 className="max-w-4xl text-5xl font-extrabold uppercase leading-[0.92] sm:text-7xl lg:text-8xl">Find the right product for the job.</h1><p className="mt-6 max-w-2xl text-base leading-7 opacity-70 sm:text-lg">A focused catalog of industrial tools, power equipment, cutting solutions and components for professional requirements.</p><form onSubmit={submit} className="mt-8 flex max-w-2xl"><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands or specifications..." className="h-14 rounded-r-none border-0 bg-background text-foreground"/><Button size="lg" type="submit" className="h-14 rounded-l-none px-5 sm:px-8"><Search/><span className="hidden sm:inline">Search Catalog</span></Button></form></div></div></section>
    <section className="border-b border-border bg-card"><div className="page-shell grid grid-cols-3 divide-x divide-border py-5 text-center"><Stat icon={<Boxes/>} value={`${products.length}`} label="Products"/><Stat icon={<Wrench/>} value={`${categories.length}`} label="Categories"/><Stat icon={<ShieldCheck/>} value="B2B" label="Enquiries"/></div></section>
    <section className="section-space"><SectionHead label="Product catalog" title="Featured industrial products" to="/products"/><div className="grid grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-4 sm:gap-5">{products.filter((p) => p.featured).map((p) => <ProductCard key={p.id} product={p}/>)}</div></section>
    <section className="border-y border-border bg-surface"><div className="page-shell section-space"><SectionHead label="Browse by category" title="Built around your requirement" to="/categories"/><div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2 lg:grid-cols-3">{categories.map((c, i) => <Link key={c.slug} to="/categories/$categorySlug" params={{ categorySlug: c.slug }} className="group bg-card p-6 transition-colors hover:bg-accent"><span className="text-xs font-bold text-primary">0{i+1}</span><h3 className="mt-6 text-2xl font-bold uppercase">{c.name}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{c.description}</p><ArrowRight className="mt-5 transition-transform group-hover:translate-x-1"/></Link>)}</div></div></section>
    <section className="section-space"><SectionHead label="Latest additions" title="New arrivals" to="/new-arrivals"/><div className="grid grid-cols-2 gap-3 md:grid-cols-3 sm:gap-5">{products.filter((p) => p.newProduct).map((p) => <ProductCard key={p.id} product={p}/>)}</div></section>
    <section className="bg-industrial text-industrial-foreground"><div className="page-shell section-space grid gap-10 lg:grid-cols-[0.75fr_1.25fr]"><div><p className="text-xs font-bold uppercase text-primary">Agarwal Industrial Mart</p><h2 className="mt-3 text-4xl font-bold uppercase sm:text-5xl">Tell us what you need.</h2><p className="mt-4 max-w-md leading-7 opacity-65">Send your product requirement and our team will respond by email.</p></div><EnquiryForm compact/></div></section>
  </>;
}
function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) { return <div className="grid place-items-center gap-1 px-2">{icon}<strong className="font-display text-2xl">{value}</strong><span className="text-[10px] uppercase text-muted-foreground sm:text-xs">{label}</span></div> }
function SectionHead({ label, title, to }: { label: string; title: string; to: "/products" | "/categories" | "/new-arrivals" }) { return <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4"><div><p className="text-xs font-bold uppercase text-primary">{label}</p><h2 className="mt-2 text-4xl font-bold uppercase sm:text-5xl">{title}</h2></div><Button asChild variant="outline" className="hidden sm:inline-flex"><Link to={to}>View all <ArrowRight/></Link></Button></div> }
