'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useProfile } from '@/lib/useProfile';
import { BRANDS, getRecommendedSize } from '@/lib/sizeData';

const fmt = d => new Date(d).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });

function Chart({ data }) {
  const W = 600, H = 220, pad = 36;
  const all = data.flatMap(d => [d.chest, d.waist]);
  const lo = Math.min(...all) - 3, hi = Math.max(...all) + 3;
  const x = i => pad + (data.length === 1 ? (W - 2 * pad) / 2 : (i * (W - 2 * pad)) / (data.length - 1));
  const y = v => H - pad - ((v - lo) / (hi - lo)) * (H - 2 * pad);
  const line = k => data.map((d, i) => `${x(i)},${y(d[k])}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Chest and waist over time">
      {[['chest', '#D7FF3A'], ['waist', '#A8A8B0']].map(([k, c]) => (
        <g key={k}><polyline points={line(k)} fill="none" stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
          {data.map((d, i) => <g key={i}><circle cx={x(i)} cy={y(d[k])} r="4" fill={c} /><text x={x(i)} y={y(d[k]) - 9} fontSize="11" textAnchor="middle" fill={c}>{d[k]}</text></g>)}</g>
      ))}
      {data.map((d, i) => <text key={i} x={x(i)} y={H - 10} fontSize="11" textAnchor="middle" fill="#a8a8b0">{fmt(d.date)}</text>)}
    </svg>
  );
}

export default function History() {
  const router = useRouter();
  const { loading, profile, history, update } = useProfile();
  const [f, setF] = useState({ chest: '', waist: '', hip: '' });
  const [err, setErr] = useState('');
  useEffect(() => { if (!loading && !profile) router.replace('/onboarding'); }, [loading, profile, router]);
  useEffect(() => { if (profile) setF({ chest: profile.chest, waist: profile.waist, hip: profile.hip }); }, [profile]);
  if (!profile) return null;

  const save = async e => {
    e.preventDefault();
    const v = { chest: Number(f.chest), waist: Number(f.waist), hip: Number(f.hip) };
    if ([v.chest, v.waist, v.hip].some(n => !(n >= 50 && n <= 170))) return setErr('Enter chest, waist and hip between 50 and 170 cm.');
    setErr('');
    await update({ ...profile, ...v }, [...history, { date: new Date().toISOString(), ...v }]);
  };

  const first = history[0], last = history[history.length - 1];
  const notes = history.length < 2 ? [] : BRANDS.map(b => {
    const a = getRecommendedSize(first, b.id, 'tshirt', profile.fit).size, c = getRecommendedSize(last, b.id, 'tshirt', profile.fit).size;
    return a !== c ? `Your ${b.name} size changed from ${a} to ${c} because your chest went from ${first.chest}cm to ${last.chest}cm.` : null;
  }).filter(Boolean);

  return (
    <div className="rise">
      <h1 className="text-5xl font-semibold">Fit tracker.</h1>
      <p className="mt-2 text-black/60">Update your measurements and watch your sizes move.</p>
      <div className="card mt-8">
        <div className="mb-2 flex gap-4 text-xs"><span className="flex items-center gap-1"><i className="inline-block h-2 w-4 bg-accent" />Chest</span><span className="flex items-center gap-1"><i className="inline-block h-2 w-4 bg-white" />Waist</span></div>
        <Chart data={history} />
      </div>
      <div className="mt-6 space-y-3">
        {notes.length === 0 ? <p className="text-black/55">{history.length < 2 ? 'Add a second measurement to see how your sizes change.' : 'None of your T-shirt sizes have changed yet.'}</p> :
          notes.map(n => <p key={n} className="rounded-xl border-l-4 border-accent bg-black/5 p-4 text-sm font-medium">{n}</p>)}
      </div>
      <form onSubmit={save} className="card mt-10">
        <h2 className="text-2xl font-semibold">Add new measurements</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {['chest', 'waist', 'hip'].map(k => <label key={k}><span className="mb-1 block text-sm capitalize">{k} (cm)</span><input className="input" inputMode="decimal" value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></label>)}
        </div>
        {err && <p role="alert" className="mt-3 text-sm font-medium text-accent">{err}</p>}
        <button className="btn mt-5" type="submit">Save update</button>
      </form>
      <ul className="mt-8 divide-y divide-black/10 text-sm">
        {[...history].reverse().map(h => <li key={h.date} className="flex justify-between py-3"><span>{new Date(h.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span><span className="text-black/60">Chest {h.chest} / Waist {h.waist} / Hip {h.hip}</span></li>)}
      </ul>
    </div>
  );
}
