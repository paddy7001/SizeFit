import { supabase } from './supabase';
const K = 'sizefit.v1';
const readLocal = () => { try { return JSON.parse(localStorage.getItem(K)) || null; } catch { return null; } };
export async function getUser() {
  if (!supabase) return null;
  try { const { data } = await supabase.auth.getUser(); return data.user || null; } catch { return null; }
}
export async function loadAll() {
  const local = readLocal();
  const user = await getUser();
  if (user) {
    try {
      const { data } = await supabase.from('profiles').select('data,history').eq('user_id', user.id).maybeSingle();
      if (data?.data) { const s = { profile: data.data, history: data.history || [] }; localStorage.setItem(K, JSON.stringify(s)); return s; }
      if (local?.profile) await saveAll(local);
    } catch {}
  }
  return local || { profile: null, history: [] };
}
export async function saveAll(s) {
  localStorage.setItem(K, JSON.stringify(s));
  const user = await getUser();
  if (user) { try { await supabase.from('profiles').upsert({ user_id: user.id, data: s.profile, history: s.history, updated_at: new Date().toISOString() }); } catch {} }
}
export const resetLocal = () => localStorage.removeItem(K);
