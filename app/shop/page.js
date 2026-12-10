'use client';

import { useMemo, useState } from 'react';
import ShopperProductCard from '../../components/ShopperProductCard';

const ASSOCIATE_TAG = 'sizefit7001-21';
const collections = [
  { id: 'women-clothing', group: 'Clothing', title: "Women's new-season looks", description: 'Dresses, tops, denim and everyday outfits.', query: "women's latest fashion clothing", icon: '✳', tone: 'from-rose-200/20 to-orange-100/5' },
  { id: 'men-clothing', group: 'Clothing', title: "Men's wardrobe refresh", description: 'T-shirts, shirts, jeans and easy layers.', query: "men's latest fashion clothing", icon: '◈', tone: 'from-sky-200/20 to-indigo-100/5' },
  { id: 'ethnicwear', group: 'Clothing', title: 'Ethnic & occasion wear', description: 'Kurtas, kurta sets and festive styles.', query: 'latest kurta sets fashion', icon: '✺', tone: 'from-amber-200/20 to-pink-100/5' },
  { id: 'denim', group: 'Clothing', title: 'Denim edit', description: 'Explore jeans, jackets and denim layers.', query: 'latest fashion denim jeans jackets', icon: '▧', tone: 'from-blue-200/20 to-cyan-100/5' },
  { id: 'footwear', group: 'Footwear', title: 'Sneakers & everyday shoes', description: 'Find casual shoes for daily wear.', query: 'latest fashion sneakers casual shoes', icon: '⌁', tone: 'from-lime-200/20 to-emerald-100/5' },
  { id: 'sandals', group: 'Footwear', title: 'Sandals & slides', description: 'Browse relaxed footwear for warmer days.', query: 'latest fashion sandals slides', icon: '⌑', tone: 'from-yellow-200/20 to-amber-100/5' },
  { id: 'bags', group: 'Accessories', title: 'Bags for every day', description: 'Totes, backpacks, crossbody bags and more.', query: 'latest fashion bags handbags backpacks', icon: '▱', tone: 'from-violet-200/20 to-fuchsia-100/5' },
  { id: 'watches', group: 'Accessories', title: 'Watches & small details', description: 'Browse watches to finish your look.', query: 'fashion watches latest styles', icon: '◷', tone: 'from-stone-200/20 to-zinc-100/5' },
  { id: 'jewelry', group: 'Accessories', title: 'Jewellery edit', description: 'Discover earrings, necklaces and bracelets.', query: 'latest fashion jewellery earrings necklaces', icon: '◇', tone: 'from-yellow-100/20 to-orange-100/5' },
  { id: 'sunglasses', group: 'Accessories', title: 'Sunglasses', description: 'Explore frames for sunny days and trips.', query: 'latest fashion sunglasses', icon: '⌐', tone: 'from-teal-200/20 to-blue-100/5' },
  { id: 'wallets-belts', group: 'Accessories', title: 'Wallets & belts', description: 'Useful finishing touches for daily outfits.', query: 'fashion wallets belts', icon: '▰', tone: 'from-orange-200/20 to-rose-100/5' },
  { id: 'hair-accessories', group: 'Accessories', title: 'Hair accessories', description: 'Clips, bands and everyday hair styling picks.', query: 'latest fashion hair accessories', icon: '⌇', tone: 'from-pink-200/20 to-purple-100/5' },
];

const groups = ['All', 'Clothing', 'Footwear', 'Accessories'];
const amazonSearch = query => `https://www.amazon.in/s?${new URLSearchParams({ k: query, tag: ASSOCIATE_TAG })}`;

export default function ShoppersBayPage() {
  const [group, setGroup] = useState('All');
  const [search, setSearch] = useState('');
  const visibleCollections = useMemo(() => {
    const term = search.trim().toLowerCase();
    return collections.filter(item =>
      (group === 'All' || item.group === group) &&
      (!term || `${item.title} ${item.description} ${item.query}`.toLowerCase().includes(term))
    );
  }, [group, search]);

  return <div className="rise pb-8">
    <section className="shop-surface relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#17171a] px-6 py-8 sm:px-10 sm:py-12">
      <div className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[.22em] text-accent">SizeFit presents</p>
        <h1 className="mt-3 text-5xl font-semibold leading-[.94] sm:text-7xl">Shopper&apos;s<br className="sm:hidden" /> Bay<span className="text-accent">.</span></h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-white/65 sm:text-lg">Your next outfit starts here. Explore fashion and accessories, then shop directly on Amazon India.</p>
        <form action="https://www.amazon.in/s" method="get" target="_blank" rel="sponsored nofollow noopener noreferrer" className="mt-7 flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor="shop-search">Search Amazon fashion</label>
          <input id="shop-search" name="k" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clothes, shoes, accessories…" className="input min-w-0 flex-1 !border-white/10 !bg-black/30" />
          <input type="hidden" name="tag" value={ASSOCIATE_TAG} />
          <button type="submit" className="btn whitespace-nowrap">Search Amazon <span aria-hidden="true" className="ml-2">↗</span></button>
        </form>
        <p className="mt-4 text-xs text-white/45">As an Amazon Associate I earn from qualifying purchases.</p>
      </div>
    </section>

    <section className="shop-surface mt-7 grid gap-7 rounded-[2rem] border border-white/10 bg-[#17171a] p-5 sm:p-8 md:grid-cols-[260px_1fr] md:items-center">
      <ShopperProductCard />
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[.2em] text-accent">Fit-first shopping</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-5xl">Choose a size.<br />Shape your search.</h2>
        <p className="mt-4 text-sm leading-6 text-white/60 sm:text-base">Pick a size on the card to include it in your Amazon search. Amazon listings vary, so check the individual product’s size chart and availability before buying.</p>
      </div>
    </section>

    <section className="mt-9">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Find your next favorite</p><h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Browse the edit</h2></div>
        <p className="max-w-sm text-sm leading-6 text-black/55">Choose a collection to open current Amazon results. Product listings, sizes and stock are managed by Amazon.</p>
      </div>

      <div className="mt-5 flex gap-2 overflow-x-auto pb-1" aria-label="Filter collections">
        {groups.map(label => <button key={label} type="button" onClick={() => setGroup(label)} aria-pressed={group === label} className={`chip shrink-0 ${group === label ? 'chip-on' : ''}`}>{label}</button>)}
      </div>

      {visibleCollections.length ? <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCollections.map(item => <article key={item.id} className={`shop-surface group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.tone} p-5 transition hover:-translate-y-1 hover:border-accent`}>
          <div className="pointer-events-none absolute -right-5 -top-8 select-none text-[9rem] leading-none text-white/[.035] transition group-hover:text-accent/[.08]" aria-hidden="true">{item.icon}</div>
          <div className="relative">
            <div className="flex items-center justify-between"><span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.16em] text-white/55">{item.group}</span><span className="text-2xl text-accent" aria-hidden="true">{item.icon}</span></div>
            <h3 className="mt-7 max-w-xs text-2xl font-semibold leading-tight">{item.title}</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-white/55">{item.description}</p>
          </div>
          <div className="relative mt-5 flex items-center justify-between gap-3">
            <span className="text-[10px] uppercase tracking-[.12em] text-white/40">Affiliate link</span>
            <a href={amazonSearch(item.query)} target="_blank" rel="sponsored nofollow noopener noreferrer" className="btn-ghost !border-white/20 !px-4 !py-2 text-xs hover:!border-accent hover:!text-accent">Explore picks <span aria-hidden="true" className="ml-2">↗</span></a>
          </div>
        </article>)}
      </div> : <div className="card mt-5"><h3 className="text-xl font-semibold">No collection matched.</h3><p className="mt-2 text-sm text-black/55">Search Amazon for “{search}” using the button above, or try another collection filter.</p></div>}
    </section>

    <section className="shop-surface mt-9 rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
      <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-accent">A note before you shop</p><p className="mt-2 max-w-2xl text-sm leading-6 text-white/55">Shopper&apos;s Bay sends you to Amazon India to browse and purchase. Amazon controls product details, prices, sizes, delivery and availability, which can change.</p><p className="mt-2 text-xs text-white/45">As an Amazon Associate I earn from qualifying purchases.</p></div>
      <a href={amazonSearch('fashion clothing and accessories')} target="_blank" rel="sponsored nofollow noopener noreferrer" className="btn mt-4 shrink-0 sm:mt-0">Explore Amazon <span aria-hidden="true" className="ml-2">↗</span></a>
    </section>
  </div>;
}
