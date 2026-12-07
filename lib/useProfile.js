'use client';
import { useEffect, useState } from 'react';
import { loadAll, saveAll } from './store';
export function useProfile() {
  const [s, set] = useState({ loading: true, profile: null, history: [] });
  useEffect(() => { let on = true; loadAll().then(d => on && set({ loading: false, ...d })); return () => { on = false; }; }, []);
  const update = async (profile, history) => { set({ loading: false, profile, history }); await saveAll({ profile, history }); };
  return { ...s, update };
}
