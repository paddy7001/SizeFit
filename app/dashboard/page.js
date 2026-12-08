'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useProfile } from '@/lib/useProfile';
import { BRANDS, CATEGORIES, FITS, getRecommendedSize, completeness } from '@/lib/sizeData';

export default function Dashboard() {
  const router = useRouter();
  const { loading, profile: p, history, update } = useProfile();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('tshirt');
  useEffect(() => { if (!loading && !p) router.replace('/onboarding'); }, [loading, p, router]);
  if (!p) return null;
  const rows = BRANDS.filter(b => b.name.toLowerCase().includes(q.trim().toLowerCase())).map(b => ({ b, r: getRecommendedSize(p, b.id, cat, p.fit) }));
  const fitName = FITS.find(x => x.id === p.fit)?.name;
  const pct = completeness(p);
  const catName = CATEGORIES.find(c => c.id === cat).name;

  return (
    <div className="rise">
      <div className="rounded-3xl bg-black p-6 text-white md:p-8">
        <div className="flex items-start justify-between">
          <div><p className="text-sm text-white/60">Universal Size Profile</p><h1 className="mt-1 text-4xl font-semibold md:text-5xl">{p.name}</h1></div>
          <Link href="/onboarding" className="rounded-full border border-white/30 px-4 py-2 text-sm transition hover:border-accent hover:text-accent">Edit</Link>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-5">
          {[['Height', p.height], ['Chest', p.chest], ['Waist', p.waist], ['Shoulder', p.shoulder]].map(([k, v]) => <div key={k}><dt className="text-xs text-white/55">{k}</dt><dd className="text-3xl font-semibold">{v}<span className="text-sm font-normal text-white/55"> cm</span></dd></div>)}
          <div><dt className="text-xs text-white/55">Fit preference</dt><dd className="mt-1"><select aria-label="Fit preference" className="rounded-lg border border-white/20 bg-transparent px-2 py-1 text-sm text-white" value={p.fit} onChange={e => update({ ...p, fit: e.target.value }, history)}>{FITS.map(x => <option className="bg-black text-white" key={x.id} value={x.id}>{x.name}</option>)}</select></dd></div>
        </dl>
        <div className="mt-6 flex items-center gap-3 text-xs text-white/60"><div className="h-1 flex-1 rounded bg-white/15"><div className="h-1 rounded bg-accent" style={{ width: `${pct}%` }} /></div>{pct}% complete</div>
      </div>

      <div className="mt-12 flex items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Your fit profile</p><h2 className="mt-1 text-4xl font-semibold">My sizes</h2></div><Link href="/tools" className="btn-ghost hidden sm:inline-flex">Open tools →</Link></div>
      <input className="input mt-5" type="search" placeholder="Search a brand" value={q} onChange={e => setQ(e.target.value)} aria-label="Search brands" />
      <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1">
        {CATEGORIES.map(c => <button key={c.id} type="button" onClick={() => setCat(c.id)} className={`chip shrink-0 ${cat === c.id ? 'chip-on' : ''}`}>{c.name}</button>)}
      </div>

      {rows.length === 0 ? <p className="mt-8 text-black/55">No brand matches &ldquo;{q}&rdquo;. Try Zara, Nike or Levi&apos;s.</p> : (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {rows.map(({ b, r }) => (
            <Link key={b.id} href={`/try?brand=${b.id}&cat=${cat}`} className="card group transition hover:-translate-y-0.5 hover:border-black">
              <div className="text-sm text-black/60">{b.name}</div>
              <div className="mt-2 text-6xl font-semibold group-hover:text-accent">{r.size}</div>
              <div className="mt-2 text-xs text-black/55">{r.score}% {r.label}</div>
            </Link>
          ))}
        </div>
      )}

      {rows.length > 0 && (
        <section className="mt-14">
          <h2 className="text-4xl font-semibold">Same person. Different brand sizes.</h2>
          <p className="mt-2 text-black/55">{catName}, {fitName.toLowerCase()}. Your body didn&apos;t change, only the labels did.</p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-black/10">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="border-b border-black/10 text-black/55"><tr><th className="p-4 font-normal">Brand</th><th className="p-4 font-normal">Your size</th><th className="p-4 font-normal">Fit score</th><th className="p-4 font-normal">Why</th></tr></thead>
              <tbody>{rows.map(({ b, r }) => (
                <tr key={b.id} className="border-b border-black/5 last:border-0">
                  <td className="p-4 font-medium">{b.name}</td><td className="p-4 text-2xl font-semibold">{r.size}</td>
                  <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs ${r.score >= 88 ? 'bg-black text-white' : 'bg-accent text-black'}`}>{r.score}% {r.label}</span></td>
                  <td className="p-4 text-black/60">{r.reason}</td>
                </tr>))}</tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
