'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useProfile } from '@/lib/useProfile';
import { BRANDS, CATEGORIES, getRecommendedSize } from '@/lib/sizeData';
import { LATEST_CHECKED, LATEST_PRODUCTS, NEW_ARRIVALS_LINKS } from '@/lib/latestProducts';

export default function LatestPage() {
  const { profile, loading } = useProfile();
  const [category, setCategory] = useState('all');
  const [brand, setBrand] = useState('all');
  const products = useMemo(() => LATEST_PRODUCTS.filter(item =>
    (category === 'all' || item.category === category) && (brand === 'all' || item.brand === brand)
  ), [category, brand]);

  if (loading) return <div className="card">Finding your size profile…</div>;
  if (!profile) return <section className="card"><h1 className="text-3xl font-semibold">Build your size profile first.</h1><p className="mt-2 text-black/60">We’ll use your measurements to suggest a size for each find.</p><Link href="/onboarding" className="btn mt-5">Create my profile</Link></section>;

  const saveToWishlist = product => {
    let saved = [];
    try { saved = JSON.parse(localStorage.getItem('sizefit.wish') || '[]'); } catch { saved = []; }
    const rec = getRecommendedSize(profile, product.brand, product.category, profile.fit);
    const item = { id: product.id, brand: product.brand, category: product.category, product: product.name, price: product.price, url: product.href, size: rec.size };
    if (!saved.some(x => x.id === item.id)) {
      localStorage.setItem('sizefit.wish', JSON.stringify([...saved, item]));
      window.dispatchEvent(new Event('sizefit:wishlist'));
    }
  };

  return <div className="rise">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Fresh from the brands</p><h1 className="mt-2 text-5xl font-semibold md:text-6xl">New arrivals.<br/>Your size.</h1></div>
      <div className="rounded-2xl border border-black/10 bg-black/5 px-4 py-3 text-sm"><span className="block text-xs text-black/55">YOUR FIT PROFILE</span><strong>{profile.name}</strong><span className="mx-2 text-black/40">·</span><span>{profile.fit} fit</span></div>
    </div>
    <p className="mt-4 max-w-2xl text-black/60">Recent pieces from Zara and H&amp;M, matched to your measurements. Pick a category or brand to narrow it down.</p>

    <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter by category">
      {[['all','All pieces'], ...CATEGORIES.filter(c => ['tshirt','shirt','jeans','hoodie','blazer','kurta'].includes(c.id)).map(c => [c.id,c.name])].map(([id,label]) => <button key={id} type="button" onClick={() => setCategory(id)} className={`chip ${category === id ? 'chip-on' : ''}`}>{label}</button>)}
    </div>
    <div className="mt-3 flex gap-2" aria-label="Filter by brand">{[['all','All brands'],['zara','Zara'],['hm','H&M']].map(([id,label]) => <button key={id} type="button" onClick={() => setBrand(id)} className={`chip ${brand === id ? 'chip-on' : ''}`}>{label}</button>)}</div>

    {products.length ? <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map(product => {
        const recommendation = getRecommendedSize(profile, product.brand, product.category, profile.fit);
        const categoryName = CATEGORIES.find(c => c.id === product.category)?.name || 'Clothing';
        return <article key={product.id} className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:-translate-y-1 hover:border-accent">
          <div className="relative aspect-[4/4.6] overflow-hidden bg-black/5">
            <img src={product.image} alt={`${product.name}, ${product.colour}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
            <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">{product.badge}</span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/80 px-3 py-1.5 text-xs font-semibold text-white">Your size · {recommendation.size}</span>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between gap-3 text-xs text-black/55"><span>{product.brandName} · {categoryName}</span><span>{recommendation.score}% match</span></div>
            <h2 className="mt-2 min-h-[3.5rem] text-xl font-semibold leading-tight">{product.name}</h2>
            <p className="mt-1 text-sm text-black/55">{product.colour}</p>
            <div className="mt-3 flex items-center justify-between"><span className="text-lg font-semibold">{product.currency}{product.price.toLocaleString('en-IN')}</span><button className="text-sm text-black/55 transition hover:text-accent" type="button" onClick={() => saveToWishlist(product)}>♡ Save</button></div>
            <p className="mt-2 text-xs text-black/50">Suggested {recommendation.size} · {recommendation.label}</p>
            <a href={product.href} target="_blank" rel="noopener noreferrer" className="btn mt-4 w-full">Let’s try it <span aria-hidden="true" className="ml-2">↗</span></a>
          </div>
        </article>;
      })}
    </div> : <div className="card mt-7 text-sm text-black/60">No new arrivals in that combination. Try another filter.</div>}

    <section className="mt-12 rounded-3xl border border-black/10 bg-black/5 p-5 md:flex md:items-center md:justify-between md:p-7">
      <div><h2 className="text-2xl font-semibold">Want to browse the full drop?</h2><p className="mt-1 text-sm text-black/60">See the retailers&apos; complete new-arrivals pages.</p><p className="mt-2 text-xs text-black/45">Curated on {LATEST_CHECKED}. Prices and availability can change at the retailer.</p></div>
      <div className="mt-4 flex gap-2 md:mt-0">{NEW_ARRIVALS_LINKS.map(store => <a key={store.name} className="btn-ghost" href={store.href} target="_blank" rel="noopener noreferrer">{store.name} new in ↗</a>)}</div>
    </section>
    <p className="mt-5 text-xs text-black/45">Size suggestions are estimates based on your saved measurements and SizeFit&apos;s brand chart. Always confirm the retailer&apos;s product-specific chart.</p>
  </div>;
}
