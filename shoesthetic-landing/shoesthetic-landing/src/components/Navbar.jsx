import { useState } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';

const links = ['Home', "Men's Sneakers", "Women's Sneakers", 'Slides', 'Accessories', 'Sale', 'Blog'];

export default function Navbar({ cartCount = 0 }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-mist/95 backdrop-blur">
      <div className="overflow-hidden bg-brand-deep py-1.5 text-white">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="px-8 font-display text-[11px] tracking-[0.3em]">12.12 HUGE SALE</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl tracking-[0.3em]">
          SHOE<span className="text-brand">STHETIC</span><span className="text-brand-aqua">.</span>
        </a>

        <ul className="hidden gap-7 text-[11px] font-semibold uppercase tracking-[0.2em] lg:flex">
          {links.map((l) => (
            <li key={l}><a href="#shop" className="transition hover:text-brand">{l}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <label className="relative hidden md:block">
            <input placeholder="Search sneakers" className="w-44 border-b border-ink/30 bg-transparent py-1 pr-6 text-sm outline-none focus:border-brand" />
            <Search size={15} className="absolute right-0 top-1.5 text-ink/50" />
          </label>
          <User size={20} className="hidden sm:block" />
          <button className="relative" aria-label="Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-brand-aqua text-[10px] font-bold">{cartCount}</span>
            )}
          </button>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-black/10 bg-mist px-6 py-4 text-sm font-semibold uppercase tracking-[0.2em] lg:hidden">
          {links.map((l) => (
            <li key={l} className="py-2"><a href="#shop" onClick={() => setOpen(false)}>{l}</a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
