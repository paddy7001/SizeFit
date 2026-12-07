'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const P = { home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', try: 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z', track: 'M3 20h18M6 16l4-5 4 3 5-8', brands: 'M4 7h16v12H4zM9 7V4h6v3' };
const L = [['/dashboard', 'Home', 'home'], ['/try', 'Try it', 'try'], ['/history', 'Track', 'track'], ['/for-brands', 'Brands', 'brands']];
export default function Nav() {
  const p = usePathname();
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
          <Link href="/" className="text-lg font-semibold tracking-tight">SizeFit<span className="text-accent">.</span></Link>
          <nav className="hidden items-center gap-7 text-sm md:flex">
            {L.map(([h, t]) => <Link key={h} href={h} className={p === h ? 'font-semibold' : 'text-black/55 transition hover:text-black'}>{t}</Link>)}
            <Link href="/login" className="btn-ghost !py-1.5">Account</Link>
          </nav>
          <Link href="/login" className="text-sm md:hidden">Account</Link>
        </div>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-black/10 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
        {L.map(([h, t, i]) => (
          <Link key={h} href={h} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] ${p === h ? 'text-accent' : 'text-black/60'}`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={P[i]} /></svg>{t}
          </Link>
        ))}
      </nav>
    </>
  );
}
