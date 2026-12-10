'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const P = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  shop: 'M6 7h12l1 14H5L6 7zm3 0a3 3 0 016 0',
  try: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z',
  track: 'M3 20h18M6 16l4-5 4 3 5-8',
  tools: 'M4 6h16M4 12h16M4 18h16M8 4v4M15 10v4M10 16v4',
  brands: 'M4 7h16v12H4zM9 7V4h6v3',
};
const L = [['/dashboard', 'Home', 'home'], ['/shop', "Shopper's Bay", 'shop'], ['/try', 'Try it', 'try'], ['/history', 'Track', 'track'], ['/tools', 'Tools', 'tools'], ['/for-brands', 'Brands', 'brands']];

function ThemeIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.7 13.1A9 9 0 0 1 10.9 3.3a9 9 0 1 0 9.8 9.8Z" fill="currentColor" />
  </svg>;
}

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
  const themeAction = light ? 'Switch to dark mode' : 'Switch to light mode';
  const active = href => path === href || (href !== '/dashboard' && path.startsWith(`${href}/`));
  return <>
    <header className="site-header sticky top-0 z-30 border-b backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link href="/dashboard" className="text-xl font-black tracking-tight">SizeFit<span className="text-accent">.</span></Link>
        <nav className="hidden items-center gap-4 text-sm lg:flex">
          {L.map(([href, label]) => <Link key={href} href={href} className={active(href) ? 'font-semibold text-accent' : 'text-black/55 transition hover:text-black'}>{label}</Link>)}
          <button type="button" onClick={toggleTheme} className="btn-ghost !px-3 !py-2" aria-label={themeAction} title={themeAction}><ThemeIcon /></button>
          <Link href="/login" className="btn-ghost !py-1.5">Account</Link>
        </nav>
        <div className="flex items-center gap-3 lg:hidden">
          <button type="button" onClick={toggleTheme} className="btn-ghost !px-2.5 !py-2" aria-label={themeAction} title={themeAction}><ThemeIcon /></button>
          <Link href="/login" className="text-sm">Account</Link>
        </div>
      </div>
    </header>
    <nav aria-label="Main navigation" className="site-bottom-nav fixed inset-x-0 bottom-0 z-30 flex overflow-x-auto border-t pb-[env(safe-area-inset-bottom)] lg:hidden" style={{ scrollbarWidth: 'none' }}>
      {L.map(([href, label, icon]) => <Link key={href} href={href} className={`flex min-w-[58px] shrink-0 flex-col items-center gap-1 px-2 py-2.5 text-[10px] sm:text-[11px] ${href === '/shop' ? 'min-w-[88px]' : ''} ${active(href) ? 'text-accent' : 'text-black/60'}`}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[icon]} /></svg>{label}
      </Link>)}
    </nav>
  </>;
}
