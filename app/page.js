'use client';
import Link from 'next/link';
import { useProfile } from '@/lib/useProfile';
export default function Home() {
  const { profile } = useProfile();
  return (
    <section className="rise pt-8 md:pt-20">
      <h1 className="text-6xl font-semibold leading-[0.95] md:text-8xl">Same body.<br />Every brand.</h1>
      <p className="mt-8 max-w-md text-lg text-black/60">Enter your measurements once. SizeFit tells you your size in Zara, H&M, Nike, Levi&apos;s and more.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={profile ? '/dashboard' : '/onboarding'} className="btn">{profile ? 'Open my sizes' : 'Create my size profile'}</Link>
        <Link href="/for-brands" className="btn-ghost">I&apos;m a brand</Link>
      </div>
      <div className="mt-16 grid grid-cols-3 gap-4 border-t border-black/10 pt-6 text-sm md:max-w-xl">
        {[['M', 'Zara'], ['L', 'H&M'], ['S', 'Another brand']].map(([s, b]) => (
          <div key={b}><div className="text-5xl font-semibold">{s}</div><div className="mt-1 text-black/55">{b}</div></div>
        ))}
      </div>
    </section>
  );
}
