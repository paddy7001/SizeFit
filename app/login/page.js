'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { getUser, resetLocal } from '@/lib/store';

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState('in');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');
  const [user, setUser] = useState(null);
  useEffect(() => { getUser().then(setUser); }, []);

  const submit = async e => {
    e.preventDefault(); setMsg('');
    if (pw.length < 6) return setMsg('Password needs at least 6 characters.');
    const { error } = mode === 'up' ? await supabase.auth.signUp({ email, password: pw }) : await supabase.auth.signInWithPassword({ email, password: pw });
    if (error) return setMsg(error.message);
    if (mode === 'up') return setMsg('Check your inbox to confirm your email, then sign in.');
    router.push('/dashboard');
  };
  const out = async () => { await supabase.auth.signOut(); resetLocal(); setUser(null); setMsg('Signed out.'); };

  return (
    <div className="rise mx-auto max-w-md pt-6">
      <h1 className="text-5xl font-semibold">Account</h1>
      {!supabase ? (
        <div className="mt-6 space-y-4">
          <p className="rounded-xl bg-black/5 p-4 text-sm">Demo mode: Supabase isn&apos;t configured, so your profile is saved in this browser. Add your keys to <code>.env.local</code> to enable sign-in and cloud sync.</p>
          <button className="btn-ghost" type="button" onClick={() => { resetLocal(); setMsg('Local data cleared.'); }}>Clear my local data</button>
          {msg && <p className="text-sm font-medium text-accent">{msg}</p>}
        </div>
      ) : user ? (
        <div className="mt-6 space-y-4"><p>Signed in as <b>{user.email}</b>. Your profile syncs automatically.</p><button className="btn" type="button" onClick={out}>Sign out</button>{msg && <p className="text-sm">{msg}</p>}</div>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-3">
          <input className="input" type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input className="input" type="password" required placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} />
          {msg && <p role="alert" className="text-sm font-medium text-accent">{msg}</p>}
          <button className="btn w-full" type="submit">{mode === 'up' ? 'Create account' : 'Sign in'}</button>
          <button type="button" className="w-full text-sm underline underline-offset-4" onClick={() => { setMode(mode === 'up' ? 'in' : 'up'); setMsg(''); }}>{mode === 'up' ? 'Have an account? Sign in' : 'New here? Create an account'}</button>
        </form>
      )}
    </div>
  );
}
