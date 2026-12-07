export const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
export const CATEGORIES = [
  { id: 'tshirt', name: 'T-Shirts' }, { id: 'shirt', name: 'Shirts' }, { id: 'jeans', name: 'Jeans' },
  { id: 'hoodie', name: 'Hoodies' }, { id: 'blazer', name: 'Blazers' }, { id: 'kurta', name: 'Kurtas' },
];
export const FITS = [
  { id: 'tight', name: 'Tight fit', tol: -2, desc: 'Close to the body' },
  { id: 'regular', name: 'Regular fit', tol: 0, desc: 'True to size' },
  { id: 'loose', name: 'Loose fit', tol: 4, desc: 'Relaxed, room to move' },
  { id: 'oversized', name: 'Oversized', tol: 7, desc: 'Drops and drapes' },
];
// id, name, chest start (size S), chest step, waist start, waist step
export const BRANDS = [
  { id: 'zara', name: 'Zara', c: 88, s: 4, w: 72, ws: 4 },
  { id: 'hm', name: 'H&M', c: 86, s: 4, w: 70, ws: 4 },
  { id: 'nike', name: 'Nike', c: 88, s: 5, w: 72, ws: 4 },
  { id: 'adidas', name: 'Adidas', c: 90, s: 4, w: 72, ws: 4 },
  { id: 'uniqlo', name: 'Uniqlo', c: 84, s: 4, w: 68, ws: 4 },
  { id: 'levis', name: "Levi's", c: 90, s: 4, w: 74, ws: 5, jeans: ['30', '32', '34', '36', '38'] },
  { id: 'myntra', name: 'Myntra Brand', c: 90, s: 5, w: 72, ws: 4 },
  { id: 'bewakoof', name: 'Bewakoof', c: 84, s: 5, w: 70, ws: 4 },
];
const OFFSET = { tshirt: 0, shirt: 2, hoodie: 4, blazer: 2, kurta: 2, jeans: 0 };

// Size chart: [{size, chest:[lo,hi], waist:[lo,hi], hip:[lo,hi]}] in cm
export function getChart(brandId, cat) {
  const b = BRANDS.find(x => x.id === brandId);
  return SIZES.map((s, i) => {
    const cl = b.c + OFFSET[cat] + i * b.s, wl = b.w + i * b.ws;
    return {
      size: cat === 'jeans' && b.jeans ? b.jeans[i] : s,
      chest: [cl, cl + b.s], waist: [wl, wl + b.ws], hip: [wl + 14, wl + 14 + b.ws],
    };
  });
}

const tolOf = fit => (FITS.find(f => f.id === fit) || FITS[1]).tol;

function fitScore(v, [lo, hi]) {
  if (v >= lo && v <= hi) {
    const off = Math.abs(v - (lo + hi) / 2) / ((hi - lo) / 2);
    return { score: 100 - 8 * off, dir: 0 };
  }
  const gap = v < lo ? lo - v : v - hi;
  return { score: Math.max(40, 92 - 6 * gap), dir: v < lo ? -1 : 1 }; // dir 1 = garment smaller than you
}

export function getRecommendedSize(user, brandId, category, fitPreference = 'regular') {
  const brand = BRANDS.find(b => b.id === brandId);
  const chart = getChart(brandId, category);
  const t = tolOf(fitPreference);
  const keys = category === 'jeans' ? ['waist', 'hip'] : ['chest'];
  const pk = keys[0];
  const eff = user[pk] + t;
  let idx = chart.findIndex(r => eff >= r[pk][0] && eff <= r[pk][1]);
  if (idx < 0) idx = eff < chart[0][pk][0] ? 0 : chart.length - 1;
  const row = chart[idx];
  const parts = keys.map(k => fitScore(user[k] + t, row[k]));
  const score = Math.round(keys.length === 2 ? parts[0].score * 0.7 + parts[1].score * 0.3 : parts[0].score);
  const dir = parts[0].dir || (parts[1] ? parts[1].dir : 0);
  let label = score >= 95 ? 'Perfect Fit' : score >= 88 ? 'Good Fit' : dir > 0 ? (score < 75 ? 'Too Tight' : 'Slightly Tight') : (score < 75 ? 'Too Loose' : 'Slightly Loose');
  const allow = t ? `, with a ${t > 0 ? '+' : ''}${t}cm ${fitPreference} allowance` : '';
  const reason = `Your ${pk} ${user[pk]}cm fits best in ${brand.name} ${row.size} (${row[pk][0]}-${row[pk][1]}cm)${allow}`;
  return { size: row.size, score, label, reason, row, idx };
}

export const completeness = p => {
  const f = ['name', 'gender', 'height', 'weight', 'chest', 'waist', 'hip', 'shoulder', 'inseam', 'arm', 'fit'];
  return Math.round((f.filter(k => p && p[k] !== '' && p[k] != null).length / f.length) * 100);
};

const PRODUCT_NAMES = {
  tshirt: ['Essential Cotton Tee', 'Heavyweight Crew Tee'], shirt: ['Oxford Button-Down Shirt', 'Linen Resort Shirt'],
  jeans: ['Straight Fit Jeans', 'Tapered Stretch Jeans'], hoodie: ['Classic Pullover Hoodie', 'Zip Fleece Hoodie'],
  blazer: ['Unstructured Blazer', 'Slim Check Blazer'], kurta: ['Cotton Straight Kurta', 'Linen Short Kurta'],
};
export function getProducts(brandId, cat) {
  const b = BRANDS.find(x => x.id === brandId);
  const base = { tshirt: 799, shirt: 1799, jeans: 2499, hoodie: 2299, blazer: 5999, kurta: 1499 }[cat];
  return PRODUCT_NAMES[cat].map((n, i) => ({ name: `${n} - ${b.name}`, price: base + i * 400 }));
}

export const DEMO_PROFILE = { name: 'Arjun', gender: 'Male', height: 170, weight: 68, chest: 96, waist: 82, hip: 98, shoulder: 44, inseam: 78, arm: 61, fit: 'regular' };
export function demoHistory() {
  const mk = (m, chest, waist, hip) => { const d = new Date(); d.setMonth(d.getMonth() - m); return { date: d.toISOString(), chest, waist, hip }; };
  return [mk(9, 88, 76, 93), mk(6, 91, 78, 95), mk(3, 94, 80, 97), mk(0, 96, 82, 98)];
}
