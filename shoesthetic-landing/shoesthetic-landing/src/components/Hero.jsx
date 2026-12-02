import { ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const perks = [
  { icon: ShieldCheck, title: 'Authenticity checked', text: 'Every pair is verified before dispatch.' },
  { icon: Truck, title: 'Delivery across Bangladesh', text: 'Reliable shipping right to your door.' },
  { icon: RotateCcw, title: 'Easy returns', text: 'A simple policy with no hassle.' },
];

export default function Hero() {
  return (
    <>
      <section id="top" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="eyebrow">Original pairs · Local service</p>
          <h1 className="mt-5 font-display text-5xl uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
            Move with <span className="text-brand">intention.</span>
          </h1>
          <p className="mt-6 max-w-md leading-relaxed text-ink/60">
            An independent sneaker destination for people who move with intention. Original pairs, local service, street-level perspective.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#shop" className="btn-primary">Shop new arrivals <ArrowRight size={16} /></a>
            <a href="#subscribe" className="btn-outline">Join the list</a>
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden bg-[#e7eae9]">
          {/* Replace this placeholder with: <img src="/hero.jpg" alt="..." className="h-full w-full object-cover" /> */}
          <span className="absolute left-5 top-5 bg-brand-aqua px-3 py-1.5 font-display text-[10px] tracking-[0.25em]">New season</span>
          <div className="absolute inset-x-0 bottom-0 bg-brand-deep p-6 text-white">
            <p className="font-display text-[11px] tracking-[0.3em]">Original pair · Detail view</p>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-white">
        <ul className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-3">
          {perks.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-0.5 shrink-0 text-brand" size={22} />
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-ink/60">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
