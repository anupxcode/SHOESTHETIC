import { useState } from 'react';

export function Subscribe() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ ok: null, text: '' });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setEmail('');
      setStatus({ ok: true, text: 'You are on the list. Welcome to the crew.' });
    } catch (err) {
      setStatus({ ok: false, text: err.message || 'Something went wrong.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="subscribe" className="bg-brand-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="eyebrow text-brand-aqua">New arrivals first</p>
          <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Be the first to know.</h2>
          <p className="mt-3 text-white/70">Drops, restocks and sale alerts. No spam.</p>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="flex-1 border border-white/30 bg-transparent px-4 py-4 outline-none placeholder:text-white/50 focus:border-brand-aqua"
          />
          <button disabled={busy} className="bg-brand-aqua px-7 py-4 font-display text-xs uppercase tracking-[0.2em] text-ink transition hover:bg-white disabled:opacity-60">
            {busy ? 'Joining…' : 'Subscribe'}
          </button>
        </form>
        {status.text && (
          <p className={`text-sm lg:col-span-2 ${status.ok ? 'text-brand-aqua' : 'text-red-300'}`}>{status.text}</p>
        )}
      </div>
    </section>
  );
}

const explore = ['All sneakers', 'New arrivals', 'The journal', 'Our story'];
const help = ['Contact us', 'Size guide', 'Delivery & returns'];

function FooterCol({ title, items }) {
  return (
    <div>
      <p className="font-display text-xs tracking-[0.2em] text-white">{title}</p>
      <ul className="mt-5 space-y-3 text-sm">
        {items.map((i) => (
          <li key={i}><a href="#" className="transition hover:text-brand-aqua">{i}</a></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#111] text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-xl tracking-[0.3em] text-white">
            SHOESTHETIC<span className="text-brand-aqua">.</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            An independent sneaker destination for people who move with intention. Original pairs, local service, street-level perspective.
          </p>
          <p className="mt-6 text-[10px] tracking-[0.3em] text-white/40">ESTABLISHED 2022 · BANGLADESH</p>
        </div>
        <FooterCol title="Explore" items={explore} />
        <FooterCol title="Need a hand?" items={help} />
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-white/40 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} SHOESTHETIC. All rights reserved.</span>
          <span>Original sneakers. No compromises.</span>
        </div>
      </div>
    </footer>
  );
}
