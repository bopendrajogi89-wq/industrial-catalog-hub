import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LOGO_URL } from "@/lib/products";

const links = [
  ["/", "Home"], ["/products", "Products"], ["/categories", "Categories"],
  ["/new-arrivals", "New Arrivals"], ["/enquiry", "Enquiry"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  function search(event: FormEvent) {
    event.preventDefault();
    void navigate({ to: "/products", search: { q: query } });
    setOpen(false);
  }
  return <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
    <div className="page-shell grid min-h-18 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[auto_1fr_auto]">
      <Link to="/" aria-label="Agarwal Industrial Mart home" className="flex min-w-0 items-center gap-3">
        <img src={LOGO_URL} alt="Agarwal Industrial Mart" className="h-12 w-12 shrink-0 object-contain" />
        <div className="min-w-0 leading-none"><span className="block truncate font-display text-xl font-bold uppercase text-foreground">Agarwal</span><span className="block truncate text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Industrial Mart</span></div>
      </Link>
      <nav className="hidden items-center justify-center gap-1 lg:flex" aria-label="Main navigation">
        {links.map(([to, label]) => <Link key={to} to={to} className={`px-3 py-2 text-sm font-semibold transition-colors ${pathname === to ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>{label}</Link>)}
      </nav>
      <div className="flex items-center justify-end gap-2">
        <form onSubmit={search} className="hidden w-64 items-center xl:flex"><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="rounded-r-none" aria-label="Search products"/><Button type="submit" size="icon" className="rounded-l-none" aria-label="Search"><Search /></Button></form>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <div className="border-t border-border bg-background p-4 lg:hidden"><form onSubmit={search} className="mb-4 flex"><Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="rounded-r-none"/><Button type="submit" size="icon" className="rounded-l-none"><Search /></Button></form><nav className="grid gap-1">{links.map(([to,label]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="border-b border-border px-2 py-3 text-sm font-semibold">{label}</Link>)}</nav></div>}
  </header>;
}
