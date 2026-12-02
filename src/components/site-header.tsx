import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LOGO_URL } from "@/lib/products";

const links = [
  ["/products", "Products"],
  ["/categories", "Categories"],
  ["/new-arrivals", "New Arrivals"],
  ["/about", "About Us"],
  ["/enquiry", "Contact"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function search(event: FormEvent) {
    event.preventDefault();
    void navigate({ to: "/products", search: { q: query, category: "", brand: "" } });
    setOpen(false);
    setSearchOpen(false);
  }

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-hairline bg-background/80 backdrop-blur-xl" : "bg-background"}`}>
      <div className="page-shell grid min-h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 lg:grid-cols-[auto_1fr_auto]">
        <Link to="/" search={{q:""}} aria-label="Agarwal Industrial Mart home" className="flex min-w-0 items-center gap-3">
          <img src={LOGO_URL} alt="Agarwal Industrial Mart" className="h-11 w-11 shrink-0 object-contain" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[17px] font-extrabold tracking-tight">Agarwal Industrial Mart</span>
            <span className="tech-label block truncate text-[10px] text-muted-foreground">Industrial Products &amp; Supplies</span>
          </span>
        </Link>

        <nav className="hidden items-center justify-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map(([to, label]) => {
            const active = pathname === to || pathname.startsWith(`${to}/`);
            return (
              <Link
                key={to}
                to={to}
                {...(to === "/products" ? { search: { q: "", category: "", brand: "" } } : {})}
                {...(to === "/enquiry" ? { search: { product: "" } } : {})}
                className={`group relative px-3.5 py-2 text-sm font-medium transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {label}
                <span className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-1.5">
          <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setSearchOpen((v) => !v)} aria-label="Search products">
            {searchOpen ? <X /> : <Search />}
          </Button>
          <Button asChild size="sm" className="hidden rounded-full px-5 sm:inline-flex">
            <Link to="/enquiry" search={{ product: "" }}>Get a Quote</Link>
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {searchOpen && (
        <div className="reveal border-t border-hairline bg-background/95 backdrop-blur-xl">
          <form onSubmit={search} className="page-shell flex items-center gap-3 py-6">
            <Search className="size-5 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands or specifications..."
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground sm:text-2xl"
            />
            <Button type="submit" className="rounded-full px-6">Search</Button>
          </form>
        </div>
      )}

      {open && (
        <div className="reveal border-t border-hairline bg-background px-4 pb-6 pt-2 lg:hidden">
          <nav className="grid">
            {links.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                {...(to === "/products" ? { search: { q: "", category: "", brand: "" } } : {})}
                {...(to === "/enquiry" ? { search: { product: "" } } : {})}
                onClick={() => setOpen(false)}
                className="border-b border-hairline py-4 text-base font-medium"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Button asChild className="mt-5 w-full rounded-full" size="lg">
            <Link to="/enquiry" search={{ product: "" }} onClick={() => setOpen(false)}>Get a Quote</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
