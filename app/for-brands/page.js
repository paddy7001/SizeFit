'use client';
import { useState } from 'react';

const SNIPPET = `<script src="https://cdn.sizefit.app/widget.js" async></script>
<div id="sizefit-widget"
     data-brand="YOUR_BRAND_ID"
     data-product="SKU-1042"
     data-category="tshirt"></div>`;
const BENEFITS = [
  ['Fewer returns', 'Shoppers see their size before they buy, so the wrong-size parcel never ships.'],
  ['Higher conversion', 'Confidence at the size selector turns hesitant browsers into buyers.'],
  ['Happier customers', 'Clothes that fit the first time bring people back for the second order.'],
];
const PLANS = [['Starter', '$99', '/mo', ['Up to 10,000 widget views', '1 size chart per category', 'Email support']], ['Growth', '$299', '/mo', ['Up to 100,000 widget views', 'Unlimited size charts', 'Returns analytics dashboard']], ['Enterprise', 'Custom', '', ['Unlimited views', 'API and SSO', 'Dedicated success manager']]];

export default function ForBrands() {
  const [copied, setCopied] = useState(false);
  const [plan, setPlan] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(SNIPPET); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } };
  const pick = p => { setPlan(p); setSent(false); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 50); };

  return (
    <div className="rise">
      <p className="text-sm text-black/55">SizeFit for brands</p>
      <h1 className="mt-3 text-5xl font-semibold leading-[0.98] md:text-8xl">Reduce size-related returns by <span className="text-accent">40%</span></h1>
      <p className="mt-6 max-w-lg text-lg text-black/60">Add one widget to your product pages. Shoppers get their exact size from their Universal Size Profile.</p>
      <button type="button" className="btn mt-8" onClick={() => pick('Growth')}>Book a demo</button>

      <div className="mt-20 grid gap-4 md:grid-cols-3">
        {BENEFITS.map(([t, d], i) => <div key={t} className="card"><h2 className="text-2xl font-semibold">{i + 1}. {t}</h2><p className="mt-3 text-sm text-black/60">{d}</p></div>)}
      </div>

      <section className="mt-20">
        <h2 className="text-4xl font-semibold">Embed in two minutes</h2>
        <div className="relative mt-5 rounded-2xl bg-black p-5 text-sm text-white">
          <button type="button" onClick={copy} className="absolute right-3 top-3 rounded-full border border-white/30 px-3 py-1 text-xs transition hover:border-accent hover:text-accent">{copied ? 'Copied' : 'Copy'}</button>
          <pre className="overflow-x-auto pr-16 leading-relaxed"><code>{SNIPPET}</code></pre>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-4xl font-semibold">Pricing</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PLANS.map(([n, pr, per, feats]) => (
            <div key={n} className={`card flex flex-col ${n === 'Growth' ? '!border-black' : ''}`}>
              <h3 className="text-xl font-semibold">{n}</h3>
              <div className="mt-3 text-5xl font-semibold">{pr}<span className="text-base font-normal text-black/55">{per}</span></div>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-black/65">{feats.map(x => <li key={x}>{x}</li>)}</ul>
              <button type="button" className={`mt-6 ${n === 'Growth' ? 'btn' : 'btn-ghost'}`} onClick={() => pick(n)}>{n === 'Enterprise' ? 'Talk to sales' : `Start ${n}`}</button>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mt-20 max-w-md scroll-mt-20">
        <h2 className="text-3xl font-semibold">{plan ? `Get started with ${plan}` : 'Get in touch'}</h2>
        {sent ? <p className="rise mt-4 rounded-xl bg-black p-4 text-white">Thanks. We&apos;ll email {email} within one business day.</p> : (
          <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={e => { e.preventDefault(); setSent(true); }}>
            <input className="input" type="email" required placeholder="Work email" value={email} onChange={e => setEmail(e.target.value)} />
            <button className="btn" type="submit">Request access</button>
          </form>
        )}
      </section>
    </div>
  );
}
