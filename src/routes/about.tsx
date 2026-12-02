import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ClipboardList, Compass, FileText, MessageSquare, PackageCheck, ScanLine, SearchCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/lib/products";
import heroImage from "@/assets/about-hero.jpg";
import workshopImage from "@/assets/about-workshop.jpg";
import constructionImage from "@/assets/about-construction.jpg";
import fabricationImage from "@/assets/about-fabrication.jpg";
import maintenanceImage from "@/assets/about-maintenance.jpg";
import operationsImage from "@/assets/about-operations.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Agarwal Industrial Mart | Industrial Supply for Professionals" },
      { name: "description", content: "Discover Agarwal Industrial Mart's product-first approach to power tools, industrial equipment, clear specifications and direct B2B enquiries." },
      { property: "og:title", content: "About Agarwal Industrial Mart | Industrial Supply for Professionals" },
      { property: "og:description", content: "Industrial products, clear specifications and practical solutions for workshops, contractors and professional buyers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const pillars = [
  { icon: ScanLine, title: "Technical Clarity", body: "Clear specifications, product details and applications help customers understand exactly what they are considering." },
  { icon: PackageCheck, title: "Professional Product Range", body: "Industrial products selected for workshops, contractors, construction sites and professional applications." },
  { icon: Compass, title: "Application-Focused", body: "We focus on how products are actually used — not just how they look on a catalog." },
  { icon: MessageSquare, title: "Direct B2B Enquiries", body: "Tell us your product, quantity and requirement and connect directly with our team." },
];

// Display labels follow the requested product families; links resolve to existing catalog categories.
const categoryFamilies = [
  { label: "Power Tools", key: "Power Tools / Cutting Tools", image: "angle-grinder", description: "Powered machines for serious workshop work." },
  { label: "Cutting Tools", key: "Power Tools / Cutting Tools", image: "miter-saw", description: "Cutting equipment for different materials." },
  { label: "Abrasives", key: "Cutting Tools / Abrasives", image: "cut-off", description: "Wheels and consumables for material removal." },
  { label: "Generators", key: "Generators / Power Equipment", image: "generator", description: "Portable power for demanding environments." },
  { label: "Welding Equipment", key: "Welding Equipment", image: "welding", description: "Machines for fabrication and repair." },
  { label: "Construction Equipment", key: "Construction Equipment", image: "vibrator", description: "Equipment for concrete and site work." },
  { label: "Hand Tools", key: "Hand Tools", image: "screwdriver", description: "Essential tools for hands-on work." },
  { label: "Diamond Tools", key: "Cutting Tools / Diamond Tools", image: "diamond", description: "Precision cutting and surface preparation." },
  { label: "Drilling & Demolition", key: "Power Tools / Drilling & Demolition", image: "rotary", description: "Drills and breakers for tough substrates." },
  { label: "Motor & Electrical Components", key: "Motor Parts / Electrical Components", image: "armature", description: "Replacement parts for industrial motors." },
  { label: "Testing & Measuring Instruments", key: "Testing & Measuring Instruments", image: "earth", description: "Instruments for electrical testing." },
  { label: "Security Equipment", key: "Security Equipment", image: "lock", description: "Smart access and biometric products." },
];

const approach = [
  { title: "Understand", body: "We understand the product, quantity and application you require." },
  { title: "Select", body: "We help identify suitable products based on specifications and use case." },
  { title: "Connect", body: "Your enquiry goes directly to our team." },
  { title: "Support", body: "We provide product information and availability details to help you move forward." },
];

const applications = [
  { label: "Workshops", image: workshopImage },
  { label: "Construction Sites", image: constructionImage },
  { label: "Fabrication", image: fabricationImage },
  { label: "Maintenance", image: maintenanceImage },
  { label: "Contractors", image: constructionImage },
  { label: "Industrial Operations", image: operationsImage },
];

function About() {
  const applicationCount = new Set(products.flatMap((product) => product.applications)).size;
  return (
    <>
      <section className="about-hero relative isolate flex min-h-[min(760px,85svh)] items-center overflow-hidden bg-industrial text-industrial-foreground">
        <img src={heroImage} alt="Industrial cutting tools and equipment in a metalworking workshop" width={1920} height={1080} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="about-hero-shade absolute inset-0 -z-10" />
        <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="page-shell relative py-20 sm:py-28">
          <div className="reveal max-w-4xl">
            <p className="tech-label mb-7 inline-flex items-center gap-3 text-primary"><span className="h-px w-9 bg-primary" /> Industrial Products • Engineering Supplies • B2B Solutions</p>
            <h1 className="max-w-[920px] text-4xl font-extrabold leading-[1.08] sm:text-6xl lg:text-[4.5rem]">Powering Industry With the Right Tools, Equipment &amp; Solutions.</h1>
            <p className="mt-7 max-w-[630px] text-base leading-8 text-industrial-foreground/80 sm:text-lg">Agarwal Industrial Mart connects professionals, contractors, workshops and businesses with reliable industrial products selected for performance, precision and demanding working environments.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-sm px-8"><Link to="/products" search={{ q: "", category:"", brand:"" }}>Explore Our Products <ArrowUpRight /></Link></Button>
              <Button asChild size="lg" variant="outline" className="rounded-sm border-industrial-foreground/50 bg-transparent px-8 text-industrial-foreground hover:bg-industrial-foreground/10 hover:text-industrial-foreground"><Link to="/enquiry" search={{ product: "" }}>Talk to Our Team <ArrowRight /></Link></Button>
            </div>
          </div>
        </div>
        <span className="pointer-events-none absolute bottom-7 right-6 hidden text-[11px] font-semibold uppercase text-industrial-foreground/60 md:block">01 / About Agarwal Industrial Mart</span>
      </section>

      <section className="page-shell grid items-center gap-12 py-20 md:grid-cols-[0.92fr_1.08fr] md:gap-16 lg:py-32">
        <div className="relative min-h-[360px] overflow-hidden bg-surface sm:min-h-[540px]">
          <img src={workshopImage} alt="Professional inspecting an industrial grinder and components at a workbench" loading="lazy" width={1024} height={1280} className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute bottom-0 left-0 bg-industrial px-5 py-3 text-xs font-semibold uppercase text-industrial-foreground">Product-first / Professionally focused</span>
        </div>
        <div className="md:py-6">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-5 max-w-xl text-3xl font-bold leading-[1.16] sm:text-5xl">Built Around the Needs of Working Professionals.</h2>
          <div className="mt-7 max-w-xl space-y-5 text-base leading-8 text-muted-foreground">
            <p>Agarwal Industrial Mart is focused on supplying industrial products and engineering equipment for professionals who need dependable products, clear specifications and practical solutions.</p>
            <p>From power tools and cutting equipment to generators, welding equipment, measuring instruments, construction equipment and industrial components, our catalog is designed around real-world applications.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 border-t border-hairline pt-7 sm:grid-cols-4 md:grid-cols-2 xl:grid-cols-4">
            <Stat value={products.length} suffix="+" label="Products" />
            <Stat value={categories.length} label="Categories" />
            <Stat value={applicationCount} suffix="+" label="Applications" />
            <div><span className="font-display text-3xl font-extrabold sm:text-4xl">B2B</span><span className="tech-label mt-2 block text-muted-foreground">Focused</span></div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <div className="page-shell">
          <Eyebrow>Why Agarwal Industrial Mart?</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-5xl">More Than a Product Catalog.</h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {pillars.map(({ icon: Icon, title, body }, index) => <article key={title} className="group flex min-h-[280px] flex-col border border-hairline bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg lg:p-7">
              <div className="flex items-start justify-between"><Icon aria-hidden className="size-7 text-primary transition-transform group-hover:-translate-y-1" strokeWidth={1.5} /><span className="tech-label text-muted-foreground">0{index + 1}</span></div>
              <div className="mt-auto pt-10"><h3 className="text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{body}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="page-shell py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6"><div><Eyebrow>What we provide</Eyebrow><h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Solutions Across the Industrial Spectrum</h2></div><Link to="/categories" className="group inline-flex items-center gap-2 text-sm font-semibold hover:text-primary">All categories <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link></div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoryFamilies.map((family) => {
            const category = categories.find((item) => item.name === family.key);
            if (!category) return null;
            const image = products.find((item) => item.category === family.key && item.id.includes(family.image))?.image ?? products.find((item) => item.category === family.key)?.image;
            return <Link key={family.label} to="/categories/$categorySlug" params={{ categorySlug: category.slug }} className="group relative isolate flex min-h-[242px] flex-col justify-end overflow-hidden border border-industrial-foreground/10 bg-industrial p-5 text-industrial-foreground transition-all duration-300 hover:border-primary/70 hover:shadow-lg">
              {image && <img src={image} alt="" loading="lazy" className="absolute -right-5 top-0 -z-10 h-44 w-44 object-contain opacity-65 transition-all duration-500 group-hover:scale-110 group-hover:opacity-90" />}
              <div className="about-category-shade pointer-events-none absolute inset-0 -z-10" />
              <span className="tech-label text-primary">Product family</span><h3 className="mt-2 max-w-[85%] text-xl font-bold leading-tight">{family.label}</h3><p className="mt-2 max-w-[85%] text-xs leading-5 text-industrial-foreground/70">{family.description}</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-primary">Explore Category <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>;
          })}
        </div>
      </section>

      <section className="border-y border-hairline bg-surface py-20 lg:py-28">
        <div className="page-shell"><Eyebrow>Our approach</Eyebrow><h2 className="mt-4 text-3xl font-bold sm:text-5xl">From Requirement to Response.</h2>
          <div className="mt-14 grid gap-8 md:grid-cols-4 md:gap-5">{approach.map((step, index) => <RevealStep key={step.title} index={index} title={step.title} body={step.body} />)}</div>
        </div>
      </section>

      <section className="page-shell py-20 lg:py-28"><Eyebrow>Built for real applications</Eyebrow><h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-5xl">Products That Work Where Work Happens.</h2>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{applications.map((item, index) => <div key={item.label} className={`group relative isolate min-h-[260px] overflow-hidden bg-industrial text-industrial-foreground ${index === 0 ? "lg:col-span-2 lg:min-h-[350px]" : ""}`}>
          <img src={item.image} alt={`${item.label} industrial application`} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><div className="about-photo-shade absolute inset-0 -z-10" /><div className="absolute bottom-6 left-6"><span className="tech-label text-primary">Application / 0{index + 1}</span><h3 className="mt-2 text-2xl font-bold">{item.label}</h3></div>
        </div>)}</div>
      </section>

      <section className="relative overflow-hidden bg-industrial py-24 text-industrial-foreground lg:py-36"><div className="blueprint-grid pointer-events-none absolute inset-0 opacity-45" /><div className="page-shell relative grid gap-9 lg:grid-cols-[1.15fr_0.55fr] lg:items-end"><div><Eyebrow>Our product philosophy</Eyebrow><h2 className="mt-6 text-4xl font-extrabold leading-[1.15] sm:text-6xl">Right Product.<br />Clear Information.<br /><span className="text-primary">Practical Application.</span></h2></div><p className="max-w-md border-l-2 border-primary pl-6 text-base leading-8 text-industrial-foreground/75">We believe industrial purchasing should be straightforward. Professionals should be able to understand what a product does, where it can be used and which specifications matter before making a requirement.</p></div></section>

      <section className="page-shell py-20 lg:py-28"><Eyebrow>Why a product-first approach</Eyebrow><h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-5xl">Why Professionals Choose a Product-First Approach</h2><div className="mt-12 grid gap-0 lg:grid-cols-3">{[
        { icon: FileText, text: "Specifications You Can Understand" }, { icon: SearchCheck, text: "Applications You Can Relate To" }, { icon: ClipboardList, text: "Enquiries That Go Directly to the Team" },
      ].map(({ icon: Icon, text }, index) => <div key={text} className="border-t border-hairline py-8 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"><Icon className="size-7 text-primary" strokeWidth={1.5} /><p className="tech-label mt-7 text-muted-foreground">0{index + 1} / Product-first</p><h3 className="mt-3 max-w-xs text-xl font-bold leading-snug uppercase">{text}</h3></div>)}</div></section>

      <section className="bg-surface py-20 lg:py-28"><div className="page-shell grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end"><div><Eyebrow>Our commitment</Eyebrow><h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">Industrial Supply Should Be Simple.</h2></div><div className="lg:border-l lg:border-hairline lg:pl-12"><p className="text-xl font-semibold leading-relaxed sm:text-2xl">Find the product.<br />Understand the specifications.<br />Tell us what you need.<br /><span className="text-primary">Get a direct response.</span></p><Button asChild size="lg" className="mt-8 w-full rounded-sm sm:w-auto"><Link to="/enquiry" search={{ product: "" }}>Start an Enquiry <ArrowRight /></Link></Button></div></div></section>

      <section className="relative isolate overflow-hidden bg-industrial py-24 text-industrial-foreground lg:py-32"><img src={heroImage} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]" /><div className="about-hero-shade absolute inset-0 -z-10" /><div className="page-shell relative"><Eyebrow>Let's find the right fit</Eyebrow><h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">Looking for a Specific Industrial Product?</h2><p className="mt-6 max-w-xl text-base leading-8 text-industrial-foreground/80">Tell us what you need, the quantity and how you plan to use it. Our team will get back to you with availability and product details.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg" className="rounded-sm px-8"><Link to="/enquiry" search={{ product: "" }}>Send an Enquiry <ArrowRight /></Link></Button><Button asChild size="lg" variant="outline" className="rounded-sm border-industrial-foreground/50 bg-transparent px-8 text-industrial-foreground hover:bg-industrial-foreground/10 hover:text-industrial-foreground"><Link to="/products" search={{ q: "",category:"",brand:"" }}>Explore Products <ArrowUpRight /></Link></Button></div></div></section>
    </>
  );
}

function Eyebrow({ children }: { children: ReactNode }) { return <p className="tech-label text-primary">{children}</p>; }

function Stat({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (time: number) => {
        const progress = Math.min(1, (time - start) / 850);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);
  return <div ref={ref}><span className="font-display text-3xl font-extrabold sm:text-4xl">{display}{suffix}</span><span className="tech-label mt-2 block text-muted-foreground">{label}</span></div>;
}

function RevealStep({ index, title, body }: { index: number; title: string; body: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`border-l-2 border-primary/50 pb-2 pl-6 transition-[opacity,transform] duration-700 md:border-l-0 md:border-t md:pl-0 md:pt-6 ${visible ? "opacity-100 translate-y-0" : "opacity-60 translate-y-3"}`} style={{ transitionDelay: `${index * 100}ms` }}><span className="text-4xl font-extrabold text-primary/50">0{index + 1}</span><h3 className="mt-5 text-lg font-bold uppercase">{title}</h3><p className="mt-3 max-w-xs text-sm leading-7 text-muted-foreground">{body}</p></div>;
}
