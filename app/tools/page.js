'use client';
import { useEffect, useMemo, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { useProfile } from '@/lib/useProfile';
import { BRANDS, CATEGORIES, FITS, getRecommendedSize } from '@/lib/sizeData';

const KEY = 'sizefit.wish';
const TABS = ['Converter', 'Share card', 'Wishlist', 'Stylist', 'Try-on preview'];
const waistSize = cm => Math.max(24, Math.round(Number(cm) / 2.54));
function answerTo(q, profile, brandName) {
  const s = q.toLowerCase();
  const fit = FITS.find(x => x.id === profile.fit)?.name || 'Regular fit';
  if (/jean|denim|pant|trouser/.test(s)) return `For jeans, start with a ${waistSize(profile.waist)} inch waist. Check the brand's chart for leg and rise; those vary by product.`;
  if (/shirt|top|tee|t-shirt|tshirt|hoodie|jacket/.test(s)) {
    const id = BRANDS.find(b => s.includes(b.name.toLowerCase()))?.id || BRANDS.find(b => b.name === brandName)?.id || 'zara';
    const category = /hoodie/.test(s) ? 'hoodie' : /shirt/.test(s) && !/t-shirt|tshirt/.test(s) ? 'shirt' : 'tshirt';
    const rec = getRecommendedSize(profile, id, category, profile.fit);
    return `For ${BRANDS.find(b => b.id === id).name}, your suggested size is ${rec.size} (${rec.score}% match) with your ${fit} preference. ${rec.reason}.`;
  }
  if (/wedding|formal|interview|office|event|occasion/.test(s)) return `For a more formal occasion, try a shirt or blazer in your recommended size. Your saved preference is ${fit}; check shoulder and chest measurements on the product chart before ordering.`;
  if (/fit|prefer|loose|tight/.test(s)) return `Your saved preference is ${fit}. You can change it on Home; size suggestions update with it.`;
  return `I can help choose a shirt, T-shirt, hoodie, or jeans size using your profile. Ask about an item or a brand, such as “What size T-shirt at Nike?”`;
}

export default function ToolsPage() {
  const { profile, loading } = useProfile();
  const [tab, setTab] = useState(TABS[0]);
  const [wish, setWish] = useState([]);
  const [chat, setChat] = useState([]);
  const [question, setQuestion] = useState('');
  const [share, setShare] = useState(false);
  const [photo, setPhoto] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [productUrl, setProductUrl] = useState('');
  const [linkError, setLinkError] = useState('');
  const [brand, setBrand] = useState('zara');
  const [category, setCategory] = useState('tshirt');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const read = () => { try { setWish(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { setWish([]); } };
    read(); window.addEventListener('storage', read); window.addEventListener('sizefit:wishlist', read);
    return () => { window.removeEventListener('storage', read); window.removeEventListener('sizefit:wishlist', read); };
  }, []);
  const shareText = useMemo(() => profile ? `SizeFit profile for ${profile.name}\nHeight ${profile.height} cm · Chest ${profile.chest} cm · Waist ${profile.waist} cm · Hip ${profile.hip} cm\nFit: ${FITS.find(x => x.id === profile.fit)?.name || profile.fit}` : '', [profile]);
  if (loading || !profile) return <div className="card">Loading your tools…</div>;
  const rec = getRecommendedSize(profile, brand, category, profile.fit);
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const sizeIndex = Math.max(0, sizes.indexOf(rec.size));
  const jeansWaist = waistSize(profile.waist);
  const removeWish = id => { const next = wish.filter(x => x.id !== id); setWish(next); localStorage.setItem(KEY, JSON.stringify(next)); };
  const sendQuestion = e => {
    e.preventDefault(); const q = question.trim(); if (!q) return;
    setChat(rows => [...rows, { who: 'you', text: q }, { who: 'stylist', text: answerTo(q, profile, BRANDS.find(b => b.id === brand)?.name) }]); setQuestion('');
  };
  const loadPhoto = e => {
    const file = e.target.files?.[0]; setPhotoError(''); setPhoto('');
    if (!file) return;
    if (!file.type.startsWith('image/')) return setPhotoError('Choose an image file.');
    if (file.size > 5 * 1024 * 1024) return setPhotoError('Image must be 5 MB or smaller.');
    const reader = new FileReader(); reader.onload = () => setPhoto(String(reader.result)); reader.readAsDataURL(file);
  };
  const validateLink = e => {
    e.preventDefault(); setLinkError('');
    try { const url = new URL(productUrl); if (!['https:', 'http:'].includes(url.protocol)) throw new Error(); }
    catch { setLinkError('Enter a valid product link starting with http:// or https://.'); }
  };
  const copyShare = async () => { try { await navigator.clipboard.writeText(shareText); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } };

  return <div className="rise">
    <p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Your fitting room toolkit</p>
    <h1 className="mt-2 text-5xl font-semibold md:text-6xl">Tools.</h1>
    <p className="mt-2 text-black/60">Quick helpers built around your saved size profile.</p>
    <div role="tablist" aria-label="SizeFit tools" className="-mx-5 mt-7 flex gap-2 overflow-x-auto px-5 pb-2">
      {TABS.map(x => <button key={x} role="tab" aria-selected={tab === x} onClick={() => setTab(x)} className={`chip shrink-0 ${tab === x ? 'chip-on' : ''}`}>{x}</button>)}
    </div>

    {tab === 'Converter' && <section className="card mt-4">
      <h2 className="text-2xl font-semibold">Size converter</h2><p className="mt-1 text-sm text-black/60">A quick guide based on your measurements. Brand charts can vary.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2"><label className="text-sm">Brand<select className="input mt-1" value={brand} onChange={e => setBrand(e.target.value)}>{BRANDS.map(x => <option value={x.id} key={x.id}>{x.name}</option>)}</select></label><label className="text-sm">Item type<select className="input mt-1" value={category} onChange={e => setCategory(e.target.value)}>{CATEGORIES.map(x => <option value={x.id} key={x.id}>{x.name}</option>)}</select></label></div>
      <div className="mt-5 overflow-x-auto rounded-xl border border-black/10"><table className="w-full min-w-[480px] text-left text-sm"><thead className="border-b border-black/10 text-black/60"><tr><th className="p-3 font-normal">System</th><th className="p-3 font-normal">Equivalent size</th><th className="p-3 font-normal">Your measurement</th></tr></thead><tbody>{(category === 'jeans' ? [['Brand suggestion', rec.size, `Waist ${profile.waist} cm`], ['US waist', `${jeansWaist} in`, `Waist ${profile.waist} cm`], ['UK jeans (approx.)', `${jeansWaist}`, `Waist ${profile.waist} cm`], ['EU jeans (approx.)', `${jeansWaist + 16}`, `Waist ${profile.waist} cm`]] : [['Brand suggestion', rec.size, `Chest ${profile.chest} cm`], ['International', rec.size, `${profile.chest} cm chest`], ['US (approx.)', `${36 + sizeIndex * 2}`, `${profile.chest} cm chest`], ['EU / UK (approx.)', `${46 + sizeIndex * 2}`, `${profile.chest} cm chest`]]).map(([system, value, measurement]) => <tr className="border-b border-black/10 last:border-0" key={system}><td className="p-3 text-black/60">{system}</td><td className="p-3 text-lg font-semibold">{value}</td><td className="p-3">{measurement}</td></tr>)}</tbody></table></div>
      <p className="mt-4 text-xs text-black/55">Sizing systems are not standardized. Use the retailer&apos;s product chart when available.</p>
    </section>}

    {tab === 'Share card' && <section className="card mt-4">
      <h2 className="text-2xl font-semibold">Share your size profile</h2><p className="mt-1 text-sm text-black/60">Your QR and text are created on this device. Review what you share before showing it to someone.</p>
      <div className="mt-5 flex flex-wrap gap-3"><button className="btn" type="button" onClick={() => setShare(x => !x)}>{share ? 'Hide share card' : 'Create share card'}</button>{share && <button className="btn-ghost" type="button" onClick={copyShare}>{copied ? 'Copied' : 'Copy profile text'}</button>}</div>
      {share && <div id="share-card" className="share-card mt-5 grid gap-5 rounded-2xl border border-black/10 p-5 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-xs font-semibold uppercase tracking-widest text-black/55">SizeFit · universal profile</p><h3 className="mt-2 text-3xl font-bold">{profile.name}</h3><p className="mt-3 text-sm">Height {profile.height} cm · Chest {profile.chest} cm</p><p className="text-sm">Waist {profile.waist} cm · Hip {profile.hip} cm</p><p className="mt-3 text-xs text-black/60">Fit preference: {FITS.find(x => x.id === profile.fit)?.name}</p></div><div className="w-fit rounded-xl bg-white p-2"><QRCodeCanvas value={shareText} size={148} level="M" includeMargin /></div></div>}
    </section>}

    {tab === 'Wishlist' && <section className="mt-4"><h2 className="text-2xl font-semibold">Saved for later</h2><p className="mt-1 text-sm text-black/60">Save a recommendation from Try it to keep it here.</p>{wish.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2">{wish.map(x => <article className="card" key={x.id}><div className="flex justify-between gap-3"><div><p className="text-sm text-black/60">{BRANDS.find(b => b.id === x.brand)?.name} · {CATEGORIES.find(c => c.id === x.category)?.name}</p><h3 className="mt-1 text-xl font-semibold">{x.product}</h3><p className="mt-2 text-sm">Suggested size <strong>{x.size}</strong></p></div><button className="text-sm text-black/55 hover:text-accent" type="button" onClick={() => removeWish(x.id)}>Remove</button></div></article>)}</div> : <div className="card mt-4 text-sm text-black/60">Your wishlist is empty. Open <a className="text-accent underline" href="/try">Try it</a> and save a product.</div>}</section>}

    {tab === 'Stylist' && <section className="card mt-4">
      <h2 className="text-2xl font-semibold">Ask your fit stylist</h2><p className="mt-1 text-sm text-black/60">A quick, on-device helper for size questions using your saved measurements.</p>
      <div aria-live="polite" className="mt-5 max-h-80 space-y-3 overflow-y-auto">{chat.length === 0 && <p className="rounded-xl bg-black/5 p-4 text-sm text-black/60">Try: “What size T-shirt at Nike?” or “What should I know when buying jeans?”</p>}{chat.map((m, i) => <div key={i} className={`max-w-[90%] rounded-2xl p-3 text-sm ${m.who === 'you' ? 'ml-auto bg-accent text-black' : 'bg-black/5'}`}><span className="mb-1 block text-[10px] font-bold uppercase opacity-60">{m.who === 'you' ? 'You' : 'SizeFit stylist'}</span>{m.text}</div>)}</div>
      <form onSubmit={sendQuestion} className="mt-4 flex gap-2"><input className="input" value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about a size or outfit…" aria-label="Ask the fit stylist"/><button className="btn" type="submit">Ask</button></form>
    </section>}

    {tab === 'Try-on preview' && <section className="card mt-4">
      <h2 className="text-2xl font-semibold">Try-on preview</h2><p className="mt-1 text-sm text-black/60">Preview a local photo beside a product link and your size recommendation. The photo stays in this browser; this demo does not generate a realistic clothing overlay.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2"><div><label className="text-sm">Choose a photo (up to 5 MB)<input className="input mt-2" type="file" accept="image/*" onChange={loadPhoto}/></label>{photoError && <p role="alert" className="mt-2 text-sm text-accent">{photoError}</p>}{photo && <img src={photo} alt="Your selected local try-on photo" className="mt-4 max-h-72 rounded-xl object-contain"/>}</div><div><form onSubmit={validateLink}><label className="text-sm">Product page link<input className="input mt-2" type="url" placeholder="https://shop.example/product" value={productUrl} onChange={e => setProductUrl(e.target.value)}/></label>{linkError && <p role="alert" className="mt-2 text-sm text-accent">{linkError}</p>}<button className="btn mt-3" type="submit">Check product link</button></form><label className="mt-5 block text-sm">Brand<select className="input mt-2" value={brand} onChange={e => setBrand(e.target.value)}>{BRANDS.map(x => <option value={x.id} key={x.id}>{x.name}</option>)}</select></label><label className="mt-3 block text-sm">Item type<select className="input mt-2" value={category} onChange={e => setCategory(e.target.value)}>{CATEGORIES.map(x => <option value={x.id} key={x.id}>{x.name}</option>)}</select></label><div className="mt-4 rounded-2xl bg-black p-5 text-center"><p className="text-xs text-white/60">YOUR SIZE SUGGESTION</p><p className="mt-1 text-6xl font-semibold text-accent">{rec.size}</p><p className="text-sm text-white/60">{rec.score}% match · {rec.label}</p></div></div></div>
    </section>}
  </div>;
}
