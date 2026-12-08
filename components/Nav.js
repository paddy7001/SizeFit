'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const P = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  latest: 'M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z',
  try: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',
  track: 'M3 20h18M6 16l4-5 4 3 5-8',
  tools: 'M4 6h16M4 12h16M4 18h16M8 4v4M15 10v4M10 16v4',
  brands: 'M4 7h16v12H4zM9 7V4h6v3',
};
const L = [['/dashboard', 'Home', 'home'], ['/latest', 'Latest', 'latest'], ['/try', 'Try it', 'try'], ['/history', 'Track', 'track'], ['/tools', 'Tools', 'tools'], ['/for-brands', 'Brands', 'brands']];

export default function Nav() {
  const path = usePathname();
  const [light, setLight] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem('sizefit.theme') === 'light';
    setLight(saved);
    document.documentElement.classList.toggle('theme-light', saved);
  }, []);
  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    localStorage.setItem('sizefit.theme', next ? 'light' : 'dark');
    document.documentElement.classList.toggle('theme-light', next);
  };
  const active = href => path === href || (href !== '/dashboard' && path.startsWith(`${href}/`));
  return <>
    <header className="site-header sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link href="/dashboard" className="text-xl font-black tracking-tight">SizeFit<span className="text-accent">.</span></Link>
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {L.map(([href, label]) => <Link key={href} href={href} className={active(href) ? 'font-semibold text-accent' : 'text-black/55 transition hover:text-black'}>{label}</Link>)}
          <button type="button" onClick={toggleTheme} className="btn-ghost !px-3 !py-1.5" aria-label="Toggle color theme">{light ? 'Dark' : 'Light'} mode</button>
          <Link href="/login" className="btn-ghost !py-1.5">Account</Link>
        </nav>
        <div className="flex items-center gap-3 md:hidden">
          <button type="button" onClick={toggleTheme} className="text-xs text-black/60" aria-label="Toggle color theme">{light ? 'Dark' : 'Light'}</button>
          <Link href="/login" className="text-sm">Account</Link>
        </div>
      </div>
    </header>
    <nav className="site-bottom-nav fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t pb-[env(safe-area-inset-bottom)] md:hidden">
      {L.map(([href, label, icon]) => <Link key={href} href={href} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] ${active(href) ? 'text-accent' : 'text-black/60'}`}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[icon]} /></svg>{label}
      </Link>)}
    </nav>
  </>;
}
