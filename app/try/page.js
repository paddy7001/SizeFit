'use client';
import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useProfile } from '@/lib/useProfile';
import { BRANDS, CATEGORIES, getChart, getProducts, getRecommendedSize } from '@/lib/sizeData';

const WISH_KEY = 'sizefit.wish';

function TryInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const { loading, profile } = useProfile();
  const [brand, setBrand] = useState(BRANDS.some(b => b.id === sp.get('brand')) ? sp.get('brand') : 'zara');
  const [cat, setCat] = useState(CATEGORIES.some(c => c.id === sp.get('cat')) ? sp.get('cat') : 'tshirt');
  const [pi, setPi] = useState(0);
  const [alt, setAlt] = useState(null);
  useEffect(() => { if (!loading && !profile) router.replace('/onboarding'); }, [loading, profile, router]);
  useEffect(() => { setAlt(null); setPi(0); }, [brand, cat]);
  if (!profile) return null;

  const b = BRANDS.find(x => x.id === brand);
  const rec = getRecommendedSize(profile, brand, cat, profile.fit);
  const prods = getProducts(brand, cat);
  const prod = prods[pi] || prods[0];
  const chart = getChart(brand, cat);
  const key = cat === 'jeans' ? 'waist' : 'chest';
  const mid = r => (r[key][0] + r[key][1]) / 2;
  const altRow = alt && chart.find(r => r.size === alt);
  const diff = altRow ? Math.round(mid(altRow) - mid(rec.row)) : 0;
  const saveWishlist = () => {
    const saved = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
    const item = { id: `${brand}-${cat}-${prod.name}`, brand, category: cat, product: prod.name, price: prod.price, url: '', size: rec.size };
    if (!saved.some(x => x.id === item.id)) localStorage.setItem(WISH_KEY, JSON.stringify([...saved, item]));
    window.dispatchEvent(new Event('sizefit:wishlist'));
  };

  return (
    <div className="rise">
      <h1 className="text-5xl font-semibold">Try it.</h1>
      <p className="mt-2 text-black/60">Pick a product and see the size we&apos;d put you in.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <select className="input" value={brand} onChange={e => setBrand(e.target.value)} aria-label="Brand">{BRANDS.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
        <select className="input" value={cat} onChange={e => setCat(e.target.value)} aria-label="Category">{CATEGORIES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
        <select className="input" value={pi} onChange={e => setPi(Number(e.target.value))} aria-label="Product">{prods.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}</select>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-black/10">
          <div className="flex aspect-[4/3] items-end bg-gradient-to-br from-neutral-100 to-neutral-300 p-6"><span className="text-7xl font-semibold text-black/15">{b.name.slice(0, 2)}</span></div>
          <div className="p-6">
            <div className="text-sm text-black/55">{b.name}</div>
            <div className="text-xl font-semibold">{prod.name}</div>
            <div className="mt-1 text-black/60">₹{prod.price.toLocaleString('en-IN')}</div>
            <div className="mt-5 rounded-2xl bg-black p-5 text-white">
              <div className="text-xs text-white/60">YOUR RECOMMENDED SIZE</div>
              <div className="mt-1 flex items-end justify-between"><span key={rec.size + brand} className="rise text-7xl font-semibold text-accent">{rec.size}</span><span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black">{rec.score}% {rec.label}</span></div>
              <p className="mt-3 text-sm text-white/70">{rec.reason}</p>
            </div>
            <button type="button" onClick={saveWishlist} className="btn-ghost mt-4 w-full">♡ Save to wishlist</button>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold">{b.name} size chart (cm)</h2>
          <div className="mt-4 overflow-hidden rounded-2xl border border-black/10">
            <table className="w-full text-left text-sm">
              <thead className="text-black/55"><tr><th className="p-3 font-normal">Size</th><th className="p-3 font-normal">Chest</th><th className="p-3 font-normal">Waist</th><th className="p-3 font-normal">Hip</th></tr></thead>
              <tbody>{chart.map(r => {
                const isRec = r.size === rec.size, isAlt = r.size === alt;
                return (<tr key={r.size} className={`transition ${isRec ? 'bg-black text-white' : 'opacity-40'} ${isAlt ? '!opacity-100 outline outline-2 -outline-offset-2 outline-accent' : ''}`}>
                  <td className="p-3 text-lg font-semibold">{r.size}</td><td className="p-3">{r.chest.join('-')}</td><td className="p-3">{r.waist.join('-')}</td><td className="p-3">{r.hip.join('-')}</td></tr>);
              })}</tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-black/50">You: chest {profile.chest}, waist {profile.waist}, hip {profile.hip}</p>

          <h3 className="mt-8 text-lg font-semibold">What if I pick a different size?</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {chart.filter(r => r.size !== rec.size).map(r => <button key={r.size} type="button" onClick={() => setAlt(alt === r.size ? null : r.size)} className={`chip ${alt === r.size ? 'chip-on' : ''}`}>What if I pick {r.size}?</button>)}
          </div>
          {altRow && <p key={alt} className="rise mt-4 rounded-xl bg-accent/10 p-4 text-sm font-medium">{diff === 0 ? `${alt} fits about the same on ${key}.` : `${alt} will be ${Math.abs(diff)}cm ${diff > 0 ? 'looser' : 'tighter'} on ${key}.`}</p>}
        </div>
      </div>
    </div>
  );
}
export default function TryPage() { return <Suspense fallback={null}><TryInner /></Suspense>; }
