import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

function ProductCard({ product, onAdd }) {
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);
  const { brand, name, color, price, compareAt, badge, sizes, image } = product;

  const add = () => {
    onAdd(product, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article className="flex flex-col bg-white p-5 ring-1 ring-black/5 transition hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden bg-[#e7eae9]">
        {image ? (
          <img src={image} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center font-display text-xs tracking-[0.3em] text-ink/30">{name.toUpperCase()}</div>
        )}
        {badge && (
          <span className="absolute left-3 top-3 bg-brand-aqua px-2.5 py-1 font-display text-[10px] tracking-[0.2em]">{badge}</span>
        )}
      </div>

      <p className="eyebrow mt-5">{brand} · {color}</p>
      <h3 className="mt-1 font-display text-2xl uppercase">{name}</h3>
      <p className="mt-2 flex items-baseline gap-3">
        <span className="text-lg font-bold">BDT {price.toLocaleString()}</span>
        {compareAt && <span className="text-sm text-ink/40 line-through">BDT {compareAt.toLocaleString()}</span>}
      </p>

      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60">Select size</p>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {sizes.map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            className={`border py-2 text-sm font-semibold transition ${
              size === s ? 'border-brand-deep bg-brand-deep text-white' : 'border-black/15 hover:border-ink'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <button disabled={!size} onClick={add} className="btn-primary mt-4 w-full">
        {added ? 'Added to cart' : size ? 'Add to cart' : 'Choose your size'}
      </button>
    </article>
  );
}

export default function Products({ onAdd }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/products')
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then(setItems)
      .catch(() => setError('Could not load pairs right now. Please refresh.'));
  }, []);

  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex items-end justify-between border-b border-black/10 pb-6">
        <div>
          <p className="eyebrow">Keep exploring</p>
          <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Pairs with your pace.</h2>
        </div>
        <a href="#shop" className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] sm:flex">
          See all <ArrowRight size={14} />
        </a>
      </div>

      {error && <p className="mt-8 text-sm text-red-600">{error}</p>}

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}
