import { Link } from "@tanstack/react-router";
import { BUSINESS_EMAIL, LOGO_URL, categories } from "@/lib/products";

export function SiteFooter() {
  return (
    <footer className="bg-industrial text-industrial-foreground">
      <div className="page-shell grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:py-20">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Agarwal Industrial Mart" className="h-11 w-11 object-contain" />
            <span className="font-display text-lg font-extrabold tracking-tight">Agarwal Industrial Mart</span>
          </div>
          <p className="mt-5 text-sm leading-7 opacity-60">
            Industrial products, power tools and engineering supplies for professional and B2B requirements.
          </p>
          <p className="tech-label mt-8 opacity-50">Enquiries</p>
          <a href={`mailto:${BUSINESS_EMAIL}`} className="mt-1 inline-block text-sm underline-offset-4 hover:underline">{BUSINESS_EMAIL}</a>
        </div>

        <div>
          <p className="tech-label opacity-50">Catalog</p>
          <div className="mt-5 grid gap-3 text-sm opacity-80">
            <Link to="/products" search={{ q: "", category: "", brand: "" }} className="w-fit hover:text-primary">Products</Link>
            <Link to="/categories" className="w-fit hover:text-primary">Categories</Link>
            <Link to="/new-arrivals" className="w-fit hover:text-primary">New Arrivals</Link>
            <Link to="/about" className="w-fit hover:text-primary">About Us</Link>
            <Link to="/enquiry" search={{ product: "" }} className="w-fit hover:text-primary">Contact</Link>
            <Link to="/privacy" className="w-fit hover:text-primary">Privacy Policy</Link>
          </div>
        </div>

        <div>
          <p className="tech-label opacity-50">Categories</p>
          <div className="mt-5 grid gap-3 text-sm opacity-80">
            {categories.map((category) => (
              <Link key={category.slug} to="/categories/$categorySlug" params={{ categorySlug: category.slug }} className="w-fit hover:text-primary">
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="page-shell flex flex-wrap items-center justify-between gap-2 py-6 text-xs opacity-50">
          <span>© {new Date().getFullYear()} Agarwal Industrial Mart. All rights reserved.</span>
          <span className="tech-label">B2B Industrial Catalog</span>
        </div>
      </div>
    </footer>
  );
}
