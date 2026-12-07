'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import BodyDiagram from '@/components/BodyDiagram';
import { useProfile } from '@/lib/useProfile';
import { FITS, completeness, DEMO_PROFILE, demoHistory } from '@/lib/sizeData';

const M = [
  ['chest', 'Chest', 'Wrap the tape around the fullest part of your chest, under the armpits, keeping it level.'],
  ['waist', 'Waist', 'Measure around your natural waist, the narrowest part of your torso, just above the navel.'],
  ['hip', 'Hip', 'Measure around the fullest part of your hips and seat with feet together.'],
  ['shoulder', 'Shoulder', 'Measure straight across your back from the tip of one shoulder bone to the other.'],
  ['inseam', 'Inseam', 'Measure from the crotch down to the ankle bone along the inside of your leg.'],
  ['arm', 'Arm length', 'With your arm slightly bent, measure from the shoulder tip to the wrist bone.'],
];
const LIM = { height: [120, 230], weight: [30, 200], chest: [60, 160], waist: [50, 160], hip: [60, 170], shoulder: [30, 65], inseam: [50, 100], arm: [40, 90] };
const EMPTY = { name: '', gender: '', height: '', weight: '', chest: '', waist: '', hip: '', shoulder: '', inseam: '', arm: '', fit: '' };

export default function Onboarding() {
  const router = useRouter();
  const { profile, history, update } = useProfile();
  const [step, setStep] = useState(1);
  const [f, setF] = useState(EMPTY);
  const [err, setErr] = useState('');
  const [active, setActive] = useState('chest');
  const [tip, setTip] = useState('');
  useEffect(() => { if (profile) setF({ ...EMPTY, ...profile }); }, [profile]);
  const set = (k, v) => { setF(x => ({ ...x, [k]: v })); setErr(''); };
  const num = (k, label) => { const v = Number(f[k]); return f[k] !== '' && v >= LIM[k][0] && v <= LIM[k][1] ? '' : `${label} should be between ${LIM[k][0]} and ${LIM[k][1]}.`; };

  const next = () => {
    let e = '';
    if (step === 1) e = !f.name.trim() ? 'Enter your name.' : !f.gender ? 'Choose a gender.' : num('height', 'Height (cm)') || num('weight', 'Weight (kg)');
    if (step === 2) e = M.map(([k, l]) => num(k, l + ' (cm)')).find(Boolean) || '';
    if (e) return setErr(e);
    setStep(step + 1);
  };
  const finish = async () => {
    if (!f.fit) return setErr('Pick the fit you like.');
    const p = { ...f };
    ['height', 'weight', 'chest', 'waist', 'hip', 'shoulder', 'inseam', 'arm'].forEach(k => (p[k] = Number(p[k])));
    const entry = { date: new Date().toISOString(), chest: p.chest, waist: p.waist, hip: p.hip };
    const last = history[history.length - 1];
    const h = !last ? [entry] : last.chest !== p.chest || last.waist !== p.waist || last.hip !== p.hip ? [...history, entry] : history;
    await update(p, h);
    router.push('/dashboard');
  };
  const demo = async () => { await update(DEMO_PROFILE, demoHistory()); router.push('/dashboard'); };
  const pct = completeness(f);

  return (
    <div className="rise mx-auto max-w-3xl">
      <div className="flex items-center justify-between text-sm text-black/60">
        <span>Step {step} of 3</span><span>Profile {pct}% complete</span>
      </div>
      <div className="mt-2 h-1 w-full rounded bg-black/10"><div className="h-1 rounded bg-accent transition-all duration-500" style={{ width: `${pct}%` }} /></div>

      {step === 1 && (
        <section className="mt-10">
          <h1 className="text-5xl font-semibold">Let&apos;s start with you.</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <label className="md:col-span-2"><span className="mb-1 block text-sm">Name</span><input className="input" value={f.name} onChange={e => set('name', e.target.value)} placeholder="Arjun" /></label>
            <div className="md:col-span-2"><span className="mb-1 block text-sm">Gender</span>
              <div className="flex flex-wrap gap-2">{['Male', 'Female', 'Other'].map(g => <button key={g} type="button" onClick={() => set('gender', g)} className={`chip ${f.gender === g ? 'chip-on' : ''}`}>{g}</button>)}</div></div>
            <label><span className="mb-1 block text-sm">Height (cm)</span><input className="input" inputMode="decimal" value={f.height} onChange={e => set('height', e.target.value)} placeholder="170" /></label>
            <label><span className="mb-1 block text-sm">Weight (kg)</span><input className="input" inputMode="decimal" value={f.weight} onChange={e => set('weight', e.target.value)} placeholder="68" /></label>
          </div>
          <button type="button" onClick={demo} className="mt-6 text-sm underline underline-offset-4 hover:text-accent">Skip and load demo profile (170cm, chest 96cm)</button>
        </section>
      )}

      {step === 2 && (
        <section className="mt-10">
          <h1 className="text-5xl font-semibold">Your measurements.</h1>
          <p className="mt-3 text-black/60">All in centimetres. Use a soft tape and stand relaxed.</p>
          <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr]">
            <div className="hidden md:block"><BodyDiagram active={active} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {M.map(([k, l, t]) => (
                <div key={k}>
                  <div className="mb-1 flex items-center justify-between text-sm"><span>{l} (cm)</span>
                    <button type="button" aria-label={`How to measure ${l}`} onClick={() => { setActive(k); setTip(tip === k ? '' : k); }} className="h-5 w-5 rounded-full border border-black/25 text-xs hover:border-accent hover:text-accent">?</button></div>
                  <input className="input" inputMode="decimal" value={f[k]} onFocus={() => setActive(k)} onChange={e => set(k, e.target.value)} />
                  {tip === k && <p className="rise mt-2 rounded-lg bg-black/5 p-3 text-xs leading-relaxed">{t}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="mt-10">
          <h1 className="text-5xl font-semibold">How do you like it to fit?</h1>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {FITS.map(o => (
              <button key={o.id} type="button" onClick={() => set('fit', o.id)} className={`card text-left transition ${f.fit === o.id ? '!border-black bg-black text-white' : 'hover:border-black'}`}>
                <div className="text-xl font-semibold">{o.name}</div><div className={`mt-1 text-sm ${f.fit === o.id ? 'text-white/70' : 'text-black/55'}`}>{o.desc} ({o.tol > 0 ? '+' : ''}{o.tol}cm allowance)</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {err && <p role="alert" className="mt-6 text-sm font-medium text-accent">{err}</p>}
      <div className="mt-10 flex gap-3">
        {step > 1 && <button type="button" className="btn-ghost" onClick={() => { setErr(''); setStep(step - 1); }}>Back</button>}
        {step < 3 ? <button type="button" className="btn" onClick={next}>Continue</button> : <button type="button" className="btn" onClick={finish}>Save my Universal Size Profile</button>}
      </div>
    </div>
  );
}
