'use strict';
{
const ICONS = {"utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />", "party-popper": "<path d=\"M5.8 11.3 2 22l10.7-3.79\" /> <path d=\"M4 3h.01\" /> <path d=\"M22 8h.01\" /> <path d=\"M15 2h.01\" /> <path d=\"M22 20h.01\" /> <path d=\"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10\" /> <path d=\"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17\" /> <path d=\"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7\" /> <path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z\" />", "shopping-cart": "<circle cx=\"8\" cy=\"21\" r=\"1\" /> <circle cx=\"19\" cy=\"21\" r=\"1\" /> <path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\" />", "bus": "<path d=\"M8 6v6\" /> <path d=\"M15 6v6\" /> <path d=\"M2 12h19.6\" /> <path d=\"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" /> <path d=\"M9 18h5\" /> <circle cx=\"16\" cy=\"18\" r=\"2\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "shirt": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\" />", "heart-pulse": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" /> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />", "circle-ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M17 12h.01\" /> <path d=\"M12 12h.01\" /> <path d=\"M7 12h.01\" />", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /> <circle cx=\"7\" cy=\"17\" r=\"2\" /> <path d=\"M9 17h6\" /> <circle cx=\"17\" cy=\"17\" r=\"2\" />", "fuel": "<line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\" /> <line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\" /> <path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\" /> <path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\" />", "coffee": "<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\" />", "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\" /> <path d=\"M12 8v13\" /> <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\" /> <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\" />", "dumbbell": "<path d=\"M14.4 14.4 9.6 9.6\" /> <path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\" /> <path d=\"m21.5 21.5-1.4-1.4\" /> <path d=\"M3.9 3.9 2.5 2.5\" /> <path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\" />", "book-open": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />", "smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />", "paw-print": "<circle cx=\"11\" cy=\"4\" r=\"2\" /> <circle cx=\"18\" cy=\"8\" r=\"2\" /> <circle cx=\"20\" cy=\"16\" r=\"2\" /> <path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\" />", "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />", "list": "<path d=\"M3 12h.01\" /> <path d=\"M3 18h.01\" /> <path d=\"M3 6h.01\" /> <path d=\"M8 12h13\" /> <path d=\"M8 18h13\" /> <path d=\"M8 6h13\" />", "piggy-bank": "<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\" /> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\" /> <path d=\"M16 11h.01\" />", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "delete": "<path d=\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\" /> <path d=\"m12 9 6 6\" /> <path d=\"m18 9-6 6\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />", "calendar-clock": "<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /> <path d=\"M16 2v4\" /> <path d=\"M8 2v4\" /> <path d=\"M3 10h5\" /> <path d=\"M17.5 17.5 16 16.3V14\" /> <circle cx=\"16\" cy=\"16\" r=\"6\" />"};
const KEY = 'mis-gastos';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS['circle-ellipsis']}</svg>`;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);

/* ---------- Dinero: siempre en céntimos enteros ---------- */
const nf = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const nf0 = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const eur = c => (c % 100 ? nf : nf0).format(c / 100);
const eur0 = c => nf0.format(c / 100);
const plain = c => c ? (c / 100).toFixed(c % 100 ? 2 : 0).replace('.', ',') : '';
function cents(t) {
  t = String(t).replace(/[\s€]/g, '');
  if (!t) return 0;
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return /^\d{1,8}(\.\d{0,2})?$/.test(t) ? Math.round(+t * 100) : NaN;
}

/* ---------- Fechas: texto local AAAA-MM-DD ---------- */
const p2 = n => String(n).padStart(2, '0');
const iso = (y, m, d) => { const x = new Date(Date.UTC(y, m, d)); return `${x.getUTCFullYear()}-${p2(x.getUTCMonth() + 1)}-${p2(x.getUTCDate())}`; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; };
const parts = s => { const [y, m, d] = s.split('-').map(Number); return [y, m - 1, d]; };
const utc = s => Date.UTC(...parts(s));
const diff = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
const addDays = (s, n) => { const [y, m, d] = parts(s); return iso(y, m, d + n); };
const fmt = (s, o) => new Intl.DateTimeFormat('es-ES', { timeZone: 'UTC', ...o }).format(utc(s));
const dayIn = (y, m, d) => iso(y, m, Math.min(d, new Date(Date.UTC(y, m + 1, 0)).getUTCDate()));
const dayName = s => s === today() ? 'Hoy' : s === addDays(today(), -1) ? 'Ayer' : fmt(s, { weekday: 'long', day: 'numeric', month: 'long' });

/* ---------- Datos ---------- */
const CATS = [
  ['comer', 'Comer fuera', 'utensils', '#c2542d'], ['ocio', 'Ocio', 'party-popper', '#9a4bb0'],
  ['transporte', 'Transporte', 'bus', '#2f6fc4'], ['subs', 'Suscripción', 'repeat', '#c03a6b'],
  ['super', 'Súper', 'shopping-cart', '#4b8a2f'], ['casa', 'Casa', 'house', '#8a6a3c'],
  ['ropa', 'Compras', 'shirt', '#0f8a8f'], ['salud', 'Salud', 'heart-pulse', '#d0453f'], ['otros', 'Otros', 'circle-ellipsis', '#6d7872']
].map(([id, name, icon, color]) => ({ id, name, icon, color, limit: 0 }));
const COLORS = ['#c2542d', '#9a4bb0', '#2f6fc4', '#c03a6b', '#4b8a2f', '#8a6a3c', '#0f8a8f', '#d0453f', '#6d7872', '#b08a00', '#5a56c9', '#2e7d5b', '#a0522d', '#3b4a54'];
const CATICONS = Object.keys(ICONS).slice(0, 20).concat('wallet');
const blank = () => ({ v: 1, ready: false, income: 0, day: 1, backup: '', cats: CATS.map(c => ({ ...c })), tx: [], fixed: [], goals: [] });

// Acepta solo datos con la forma correcta (también al restaurar una copia).
function clean(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.tx) || !Array.isArray(d.cats)) throw Error('formato');
  const int = (n, lo = 0) => Number.isSafeInteger(n) && n >= lo ? n : 0, str = (s, n = 80) => String(s ?? '').slice(0, n);
  const dt = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(utc(s)), dd = n => Math.min(31, Math.max(1, int(n) || 1));
  const o = blank();
  o.ready = !!d.ready; o.income = int(d.income); o.day = dd(d.day); o.backup = dt(d.backup) ? d.backup : '';
  o.cats = d.cats.filter(c => c && c.id).map(c => ({ id: str(c.id), name: str(c.name) || 'Sin nombre', icon: ICONS[c.icon] ? c.icon : 'circle-ellipsis', color: /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#6d7872', limit: int(c.limit) }));
  if (!o.cats.some(c => c.id === 'otros')) o.cats.push({ ...CATS[8] });
  const cid = x => o.cats.some(c => c.id === x) ? x : 'otros';
  o.tx = d.tx.filter(t => t && dt(t.date) && int(t.amt) > 0).map(t => ({ id: str(t.id) || uid(), date: t.date, amt: t.amt, cat: t.inc ? '' : cid(t.cat), note: str(t.note), ...(t.inc && { inc: true }), ...(t.fid && { fid: str(t.fid) }) }));
  o.fixed = (d.fixed || []).filter(f => f && int(f.amt) > 0 && dt(f.from)).map(f => ({ id: str(f.id) || uid(), name: str(f.name), amt: f.amt, cat: cid(f.cat), day: dd(f.day), from: f.from, done: /^\d{4}-\d\d$/.test(f.done) ? f.done : '' }));
  o.goals = (d.goals || []).filter(g => g).map(g => ({ id: str(g.id) || uid(), name: str(g.name), target: int(g.target), monthly: int(g.monthly), base: int(g.base), moves: (g.moves || []).filter(m => m && dt(m.date) && Number.isSafeInteger(m.amt)).map(m => ({ date: m.date, amt: m.amt })) }));
  return o;
}
let S = blank(), broken = false;
try { const r = localStorage.getItem(KEY); if (r) S = clean(JSON.parse(r)); } catch { broken = true; }
function save() {
  if (broken) return toast('No he podido leer tus datos. Restaura una copia en Ajustes.');
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('No se ha podido guardar. Haz una copia ahora.'); }
}
const cat = id => S.cats.find(c => c.id === id) || S.cats.find(c => c.id === 'otros');

/* ---------- Periodos: de cobro a cobro ---------- */
const per = (y, m) => { const n = new Date(Date.UTC(y, m, 1)); y = n.getUTCFullYear(); m = n.getUTCMonth(); return { y, m, s: dayIn(y, m, S.day), e: dayIn(y, m + 1, S.day) }; };
const perOf = d => { const [y, m] = parts(d); return d < dayIn(y, m, S.day) ? per(y, m - 1) : per(y, m); };
const move = n => { const p = perOf(today()); return per(p.y, p.m + n); };
const inP = (p, d) => d >= p.s && d < p.e;
const pName = p => S.day === 1 ? fmt(p.s, { month: 'long', year: 'numeric' }) : `${fmt(p.s, { day: 'numeric', month: 'short' })} – ${fmt(addDays(p.e, -1), { day: 'numeric', month: 'short' })}`;
const spentIn = (a, b, c) => sum(S.tx.filter(t => !t.inc && t.date >= a && t.date < b && (!c || t.cat === c)), t => t.amt);

/* ---------- Gastos fijos ---------- */
function due(f, a, b) { // cobros pendientes de f entre a y b, ambos incluidos
  const r = []; let [y, m] = parts(a);
  for (let i = 0; i < 600; i++, m++) {
    const d = dayIn(y, m, f.day);
    if (d > b) break;
    if (d >= a && d >= f.from && d.slice(0, 7) > f.done) r.push(d);
  }
  return r;
}
function runFixed() {
  let n = 0;
  for (const f of S.fixed) for (const d of due(f, f.from, today())) {
    S.tx.push({ id: uid(), date: d, amt: f.amt, cat: f.cat, note: f.name, fid: f.id }); f.done = d.slice(0, 7); n++;
  }
  if (n) save();
}
const saved = g => g.base + sum(g.moves, m => m.amt);
const put = (g, p) => sum(g.moves.filter(m => inP(p, m.date)), m => m.amt);

function calc() {
  const t = today(), p = perOf(t), days = diff(t, p.e);
  const spent = spentIn(p.s, p.e), extra = sum(S.tx.filter(x => x.inc && inP(p, x.date)), x => x.amt);
  const next = S.fixed.flatMap(f => due(f, addDays(t, 1), addDays(p.e, -1)).map(date => ({ f, date }))).sort((a, b) => a.date < b.date ? -1 : 1);
  const coming = sum(next, x => x.f.amt), keep = sum(S.goals, g => Math.max(g.monthly, put(g, p)));
  const total = S.income + extra - keep, left = total - spent - coming;
  const now = sum(S.tx.filter(x => !x.inc && !x.fid && x.date === t), x => x.amt);
  const hoy = Math.floor((left + now) / days) - now;
  return { p, days, spent, next, coming, keep, total, left, now, hoy, tomorrow: days > 1 ? Math.floor(left / (days - 1)) : 0 };
}

/* ---------- Pantallas ---------- */
let view = 'inicio', off = 0, q = '', fcat = '', skip = false;
const row = t => `<button class="row" data-a="tx" data-id="${esc(t.id)}"><span class="dot" style="--c:${t.inc ? '#2e7d5b' : cat(t.cat).color}">${ico(t.inc ? 'wallet' : cat(t.cat).icon)}</span><span><span class="t">${esc(t.note || (t.inc ? 'Ingreso' : cat(t.cat).name))}</span><span class="small mute">${t.note ? (t.inc ? 'Ingreso' : esc(cat(t.cat).name)) : ''}${t.fid ? ' · fijo' : ''}</span></span><b>${t.inc ? '+' : ''}${nf.format(t.amt / 100)}</b></button>`;
const byDate = a => [...a].sort((x, y) => x.date < y.date ? 1 : x.date > y.date ? -1 : S.tx.indexOf(y) - S.tx.indexOf(x));
const bar = (r, c = 'var(--acc)') => `<div class="bar" style="--c:${c}"><i style="width:${Math.min(100, Math.max(0, r * 100))}%"></i></div>`;
const pnav = () => { const p = move(off); return `<div class="pnav"><button class="icon" data-a="prev" aria-label="Mes anterior">${ico('chevron-left')}</button><b>${pName(p)}</b><button class="icon" data-a="next" aria-label="Mes siguiente" ${off >= 0 ? 'disabled' : ''}>${ico('chevron-right')}</button></div>`; };

const V = {
  inicio() {
    const c = calc(), last = byDate(S.tx).slice(0, 5);
    const lim = S.cats.filter(k => k.limit).map(k => ({ k, s: spentIn(c.p.s, c.p.e, k.id) })).filter(x => x.s >= x.k.limit * .8);
    const msg = c.left < 0 ? `<span class="bad">Este mes te has pasado ${eur(-c.left)}. Quedan ${c.days} ${c.days > 1 ? 'días' : 'día'} para cobrar.</span>`
      : c.hoy < 0 ? `<span class="warn">Hoy te has pasado ${eur(-c.hoy)}. ${c.days > 1 ? `Desde mañana, ${eur0(c.tomorrow)} al día.` : 'Mañana empieza otro mes.'}</span>`
      : `<span class="mute">${c.now ? `Hoy llevas ${eur(c.now)}. ` : ''}${c.days > 1 ? `Quedan ${c.days} días hasta que cobres.` : 'Mañana empieza otro mes.'}</span>`;
    const old = S.tx.length > 20 && (!S.backup || diff(S.backup, today()) > 30);
    return `<header><h1>Inicio</h1><button class="icon" data-a="go" data-v="ajustes" aria-label="Ajustes">${ico('settings')}</button></header>
    <div class="hero"><span>Puedes gastar hoy</span><b>${eur0(Math.floor(Math.max(0, c.hoy) / 100) * 100)}</b>${msg}</div>
    <section>${bar(c.total > 0 ? (c.spent + c.coming) / c.total : 1, c.left < 0 ? 'var(--bad)' : 'var(--acc)')}
    <div class="pair"><span class="small mute">Te quedan<b style="color:var(--ink)">${eur0(c.left)}</b></span><span class="small mute">Gastado<b style="color:var(--ink)">${eur0(c.spent)}</b></span><span class="small mute">Para ahorrar<b style="color:var(--ink)">${eur0(c.keep)}</b></span></div></section>
    ${lim.length ? `<section><h2>Ojo con esto</h2>${lim.map(({ k, s }) => `<div class="cat"><div><span>${esc(k.name)}</span><b class="${s > k.limit ? 'bad' : 'warn'}">${eur(s)} de ${eur(k.limit)}</b></div>${bar(s / k.limit, s > k.limit ? 'var(--bad)' : 'var(--warn)')}</div>`).join('')}</section>` : ''}
    ${!S.fixed.length ? `<div class="box"><h2>Añade tus gastos fijos</h2><p class="mute">Suscripciones, alquiler, abono transporte… Se apuntan solos y la cifra de hoy sale bien.</p><button class="btn sec" data-a="fixed">Añadir gasto fijo</button></div>` : ''}
    ${old ? `<div class="box"><h2>Guarda una copia</h2><p class="mute">Tus gastos solo están en este móvil.</p><button class="btn sec" data-a="backup">Hacer copia</button></div>` : ''}
    ${c.next.length ? `<section><h2>Próximos cobros</h2>${c.next.slice(0, 3).map(({ f, date }) => `<button class="row" data-a="fixed" data-id="${esc(f.id)}"><span class="dot" style="--c:${cat(f.cat).color}">${ico(cat(f.cat).icon)}</span><span><span class="t">${esc(f.name)}</span><span class="small mute">${fmt(date, { day: 'numeric', month: 'long' })}</span></span><b>${nf.format(f.amt / 100)}</b></button>`).join('')}</section>` : ''}
    <section><div class="head"><h2>Últimos gastos</h2>${last.length ? '<button class="link" data-a="go" data-v="gastos">Ver todos</button>' : ''}</div>${last.map(row).join('') || '<p class="mute">Todavía nada. Toca el botón + para apuntar el primero.</p>'}</section>`;
  },
  gastos() {
    return `<header><h1>Gastos</h1></header>${pnav()}<input id="q" type="search" placeholder="Buscar en todos los meses" aria-label="Buscar" autocomplete="off" value="${esc(q)}">
    <div class="chips"><button data-a="fcat" data-id="" aria-pressed="${!fcat}">Todo</button>${S.cats.map(c => `<button data-a="fcat" data-id="${esc(c.id)}" aria-pressed="${fcat === c.id}">${esc(c.name)}</button>`).join('')}</div><div id="list">${list()}</div>`;
  },
  ahorro() {
    const p = perOf(today()), all = sum(S.goals, saved);
    return `<header><h1>Ahorro</h1><button class="link" data-a="goal">Nueva meta</button></header>
    <div class="hero"><span>Tienes ahorrado</span><b>${eur0(all)}</b></div>
    ${S.goals.map(g => {
      const s = saved(g), done = g.target && s >= g.target, n = g.monthly && !done ? Math.ceil((g.target - s) / g.monthly) : 0, pt = put(g, p), [y, m] = parts(today());
      return `<div class="box"><div class="head"><h2>${esc(g.name)}</h2><button class="link" data-a="goal" data-id="${esc(g.id)}">Editar</button></div>
      <p style="margin-bottom:10px"><b>${eur(s)}</b> <span class="mute">de ${eur(g.target)}</span></p>${bar(g.target ? s / g.target : 0)}
      <p class="small mute" style="margin-top:10px">${done ? 'Meta conseguida.' : n ? (n > 600 ? 'A este ritmo tardarías más de 50 años.' : `Apartando ${eur(g.monthly)} al mes, llegas en ${fmt(iso(y, m + n, 1), { month: 'long', year: 'numeric' })}.`) : 'Pon una cantidad al mes para ver cuándo llegas.'}${g.monthly && !done ? ` Este mes llevas ${eur(pt)}.` : ''}</p>
      <button class="btn" data-a="put" data-id="${esc(g.id)}">Apuntar ahorro</button></div>`;
    }).join('') || '<p class="mute">Crea una meta para empezar.</p>'}
    <section><h2>Límites por categoría</h2><p class="small mute">Te avisa al llegar al 80 %. Toca una para ponerle límite.</p>${S.cats.map(c => { const s = spentIn(p.s, p.e, c.id); return `<button class="cat" data-a="cat" data-id="${esc(c.id)}"><div><span>${esc(c.name)}</span><span class="${c.limit && s > c.limit ? 'bad' : 'mute'}">${c.limit ? `${eur(s)} de ${eur(c.limit)}` : 'Sin límite'}</span></div>${c.limit ? bar(s / c.limit, s > c.limit ? 'var(--bad)' : s >= c.limit * .8 ? 'var(--warn)' : 'var(--acc)') : ''}</button>`; }).join('')}</section>`;
  },
  resumen() {
    const p = move(off), pr = per(p.y, p.m - 1), t = today(), cur = off === 0;
    const cut = cur ? [addDays(pr.s, diff(p.s, t) + 1), pr.e].sort()[0] : pr.e;
    const tot = spentIn(p.s, p.e), before = spentIn(pr.s, cut), d = tot - before;
    const cs = S.cats.map(c => ({ c, s: spentIn(p.s, p.e, c.id), b: spentIn(pr.s, cut, c.id) })).filter(x => x.s).sort((a, b) => b.s - a.s);
    const ms = [-5, -4, -3, -2, -1, 0].map(i => { const o = off + i, x = move(o); return { o, x, s: spentIn(x.s, x.e) }; }), max = Math.max(1, ...ms.map(m => m.s));
    const fx = sum(S.fixed, f => f.amt), when = cur ? 'el mes pasado a estas alturas' : 'el mes anterior';
    return `<header><h1>Resumen</h1></header>${pnav()}<div class="hero"><span>Has gastado</span><b>${eur0(tot)}</b><span class="mute">${!before ? 'Aún no hay mes anterior con el que comparar.' : d ? `${eur0(Math.abs(d))} ${d > 0 ? 'más' : 'menos'} que ${when}.` : `Igual que ${when}.`}</span></div>
    <section><h2>${cs.length ? `En lo que más: ${esc(cs[0].c.name.toLowerCase())}` : 'En qué se te va'}</h2>${cs.map(({ c, s, b }) => `<button class="cat" data-a="see" data-id="${esc(c.id)}"><div><span>${esc(c.name)}</span><b>${eur(s)}</b></div>${bar(s / cs[0].s, c.color)}<div class="small mute">${Math.round(s / tot * 100)} % del total${before ? ` · ${s === b ? 'igual' : `${eur0(Math.abs(s - b))} ${s > b ? 'más' : 'menos'}`} que antes` : ''}</div></button>`).join('') || '<p class="mute">No hay gastos en este mes.</p>'}</section>
    <section><h2>Mes a mes</h2><div class="months">${ms.map(m => `<button data-a="month" data-o="${m.o}" ${m.o === off ? 'aria-current="true"' : ''} aria-label="${pName(m.x)}: ${eur0(m.s)}"><span>${m.s ? eur0(m.s) : ''}</span><i style="height:${m.s / max * 130}px"></i><span>${fmt(m.x.s, { month: 'short' })}</span></button>`).join('')}</div></section>
    ${fx ? `<div class="box"><h2>Tus fijos: ${eur(fx)} al mes</h2><p class="mute">Son ${eur0(fx * 12)} al año. Revisa si los usas todos.</p><button class="btn sec" data-a="go" data-v="ajustes">Ver gastos fijos</button></div>` : ''}`;
  },
  ajustes() {
    return `<header><h1>Ajustes</h1><button class="link" data-a="go" data-v="inicio">Listo</button></header>
    <button class="row" data-a="pay"><span class="dot" style="--c:#2e7d5b">${ico('wallet')}</span><span>Nómina<span class="small mute" style="display:block">Cobras el día ${S.day}</span></span><b>${eur(S.income)}</b></button>
    <section><div class="head"><h2>Gastos fijos</h2><button class="link" data-a="fixed">Añadir</button></div>${[...S.fixed].sort((a, b) => a.day - b.day).map(f => `<button class="row" data-a="fixed" data-id="${esc(f.id)}"><span class="dot" style="--c:${cat(f.cat).color}">${ico(cat(f.cat).icon)}</span><span><span class="t">${esc(f.name)}</span><span class="small mute">Día ${f.day} de cada mes</span></span><b>${nf.format(f.amt / 100)}</b></button>`).join('') || '<p class="mute">Aún no tienes ninguno.</p>'}</section>
    <section><div class="head"><h2>Categorías</h2><button class="link" data-a="cat">Añadir</button></div>${S.cats.map(c => `<button class="row" data-a="cat" data-id="${esc(c.id)}"><span class="dot" style="--c:${c.color}">${ico(c.icon)}</span><span class="t">${esc(c.name)}</span>${ico('chevron-right')}</button>`).join('')}</section>
    <section><h2>Tus datos</h2><p class="mute" style="margin-bottom:14px">Solo están en este móvil. Si borras la app, se pierden. ${S.backup ? `Última copia: ${fmt(S.backup, { day: 'numeric', month: 'long', year: 'numeric' })}.` : 'Todavía no has hecho ninguna copia.'}</p>
    <button class="btn" data-a="backup">Guardar copia de seguridad</button><button class="btn sec" data-a="restore">Restaurar una copia</button><button class="btn sec" data-a="csv">Exportar para Excel</button></section>`;
  }
};
function list() {
  const p = move(off), s = norm(q), a = byDate(S.tx.filter(t => (s ? norm(`${t.note} ${t.inc ? 'ingreso' : cat(t.cat).name}`).includes(s) : inP(p, t.date)) && (!fcat || t.cat === fcat)));
  if (!a.length) return `<p class="mute" style="margin-top:28px">${s ? 'No encuentro nada con eso.' : 'No hay gastos aquí.'}</p>`;
  const show = a.slice(0, 400); let day = '', h = `<p class="mute" style="margin-top:18px">Total gastado: <b style="color:var(--ink)">${eur(sum(a.filter(t => !t.inc), t => t.amt))}</b></p>`;
  for (const t of show) { if (t.date !== day) { day = t.date; h += `<div class="day"><span>${dayName(day)}${s ? ' ' + day.slice(0, 4) : ''}</span><span>${eur(sum(a.filter(x => x.date === day && !x.inc), x => x.amt))}</span></div>`; } h += row(t); }
  return h + (a.length > 400 ? '<p class="mute">Se muestran los 400 más recientes. Afina la búsqueda para ver otros.</p>' : '');
}
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
function welcome() {
  if (ios && !standalone && !skip) return `<header><h1>Primero, instálala</h1></header><p>Así tendrás su icono y funcionará sin internet.</p><ol class="steps"><li>Toca el botón <b>Compartir</b> de Safari (puede estar dentro del menú <b>···</b>).</li><li>Elige <b>Añadir a pantalla de inicio</b>.</li><li>Abre <b>Mis gastos</b> desde su icono.</li></ol><p class="mute">Hazlo antes de apuntar nada: lo que guardes aquí en Safari no pasa a la app instalada.</p><button class="btn sec" style="margin-top:22px" data-a="skip">Seguir en Safari</button>`;
  return `<header><h1>Vamos a prepararla</h1></header><p class="mute">Es un minuto. Podrás cambiarlo todo después.</p><form id="start" novalidate>
  <label>¿Cuánto cobras al mes?<input id="w-inc" inputmode="decimal" placeholder="Neto, en euros" autocomplete="off"></label>
  <label>¿Qué día cobras?<input id="w-day" inputmode="numeric" placeholder="Del 1 al 31" autocomplete="off"><em>Tu mes irá de cobro a cobro.</em></label>
  <label>¿Cuánto quieres ahorrar al mes?<input id="w-sav" inputmode="decimal" placeholder="Por ejemplo, 100" autocomplete="off"></label>
  <label>¿Cuánto tienes ya ahorrado?<input id="w-base" inputmode="decimal" placeholder="Opcional" autocomplete="off"></label>
  <label>¿Cuánto has gastado desde el último cobro?<input id="w-old" inputmode="decimal" placeholder="Opcional, a ojo" autocomplete="off"><em>No cuentes los gastos fijos: esos los añades después.</em></label>
  <button class="btn">Empezar</button></form>${broken ? '<button class="btn sec" style="margin-top:10px" data-a="restore">Restaurar una copia</button><p class="bad">No he podido leer los datos guardados.</p>' : '<button class="btn sec" style="margin-top:10px" data-a="restore">Ya tengo una copia</button>'}`;
}
function draw(top) {
  if (S.ready) runFixed();
  $('#nav').hidden = !S.ready;
  $('#app').innerHTML = S.ready ? V[view]() : welcome();
  $('#nav').innerHTML = S.ready ? `<div>${[['inicio', 'Inicio', 'house'], ['gastos', 'Gastos', 'list'], 0, ['ahorro', 'Ahorro', 'piggy-bank'], ['resumen', 'Resumen', 'chart-column']].map(n => n ? `<button data-a="go" data-v="${n[0]}" ${view === n[0] ? 'aria-current="page"' : ''}>${ico(n[2])}${n[1]}</button>` : `<button class="add" data-a="tx" aria-label="Apuntar gasto">${ico('plus')}</button>`).join('')}</div>` : '';
  if (top) scrollTo(0, 0);
}

/* ---------- Avisos y hojas ---------- */
let tt;
function toast(m, undo) {
  clearTimeout(tt); const t = $('#toast'); t.textContent = m; t.hidden = false;
  if (undo) { const b = document.createElement('button'); b.textContent = 'Deshacer'; b.onclick = () => { t.hidden = true; undo(); }; t.append(b); }
  tt = setTimeout(() => t.hidden = true, undo ? 6000 : 3500);
}
const dlg = $('#dlg');
let acts = {};
function sheet(html, submit, a = {}) {
  acts = a; dlg.innerHTML = `<form novalidate>${html}</form>`;
  dlg.firstChild.onsubmit = e => { e.preventDefault(); submit(); };
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
const done = m => { save(); dlg.close(); draw(); if (m) toast(m); };
const title = t => `<div class="head"><h2>${t}</h2><button type="button" class="link" data-a="close">Cancelar</button></div>`;
const catOpts = v => S.cats.map(c => `<option value="${esc(c.id)}" ${c.id === v ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
const undoable = (m, fn) => { const old = JSON.stringify(S); fn(); save(); dlg.close(); draw(); toast(m, () => { S = clean(JSON.parse(old)); save(); draw(); }); };
const val = i => $('#' + i).value.trim();
function money(i, min = 0) { const c = cents(val(i)); if (Number.isNaN(c) || c < min) { toast(min ? 'Pon un importe válido.' : 'Revisa el importe.'); $('#' + i).focus(); return null; } return c; }
function dayNum(i) { const n = +val(i); if (!Number.isInteger(n) || n < 1 || n > 31) { toast('El día va del 1 al 31.'); $('#' + i).focus(); return null; } return n; }

function txSheet(id) {
  const t = S.tx.find(x => x.id === id);
  let raw = t ? plain(t.amt) : '', c = t ? t.cat : '', inc = !!t?.inc;
  const paint = () => {
    $('#amt').textContent = `${raw || '0'} €`;
    dlg.querySelectorAll('.cats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === c));
    dlg.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.v === '1') === inc));
    dlg.querySelector('.cats').hidden = inc; dlg.querySelector('.cats').style.display = inc ? 'none' : '';
    $('#ok').disabled = !(cents(raw) > 0) || (!inc && !c);
    $('#ok').textContent = t ? 'Guardar cambios' : inc ? 'Apuntar ingreso' : c || !cents(raw) ? 'Apuntar gasto' : 'Elige una categoría';
  };
  sheet(`<div class="fast"><div class="head"><div class="seg"><button type="button" data-a="seg" data-v="0">Gasto</button><button type="button" data-a="seg" data-v="1">Ingreso</button></div><button type="button" class="link" data-a="close">Cancelar</button></div>
  <div class="amt" id="amt" aria-live="polite"></div>
  <div class="cats">${S.cats.map(k => `<button type="button" data-a="pick" data-id="${esc(k.id)}"><span class="dot" style="--c:${k.color}">${ico(k.icon)}</span><span>${esc(k.name)}</span></button>`).join('')}</div>
  <div class="cols"><input id="note" maxlength="80" placeholder="Nota (opcional)" aria-label="Nota" autocomplete="off" value="${esc(t?.note)}"><input id="date" type="date" aria-label="Fecha" max="${today()}" value="${t ? t.date : today()}"></div>
  <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, ',', 0, 'x'].map(k => `<button type="button" data-a="key" data-k="${k}" aria-label="${k === 'x' ? 'Borrar cifra' : k === ',' ? 'Coma' : k}">${k === 'x' ? ico('delete') : k}</button>`).join('')}</div></div>
  <button class="btn" id="ok" style="margin-top:8px"></button>${t ? '<button type="button" class="btn del" data-a="rm">Borrar</button>' : ''}`, () => {
    const amt = cents(raw), date = val('date');
    if (!(amt > 0) || (!inc && !c)) return;
    if (!date || date > today()) return toast('Pon una fecha de hoy o anterior.');
    const p = perOf(date), k = !inc && cat(c), b = k ? spentIn(p.s, p.e, c) : 0;
    const n = { id: t?.id || uid(), date, amt, cat: inc ? '' : c, note: val('note'), ...(inc && { inc: true }), ...(t?.fid && !inc && { fid: t.fid }) };
    if (t) S.tx[S.tx.indexOf(t)] = n; else S.tx.push(n);
    const s = k ? spentIn(p.s, p.e, c) : 0;
    done(k && k.limit && s > b && p.s === perOf(today()).s && s >= k.limit * .8 ? (s > k.limit ? `Te has pasado ${eur(s - k.limit)} en ${k.name}.` : `Te quedan ${eur(k.limit - s)} en ${k.name}.`) : t ? 'Cambios guardados.' : inc ? 'Ingreso apuntado.' : 'Gasto apuntado.');
  }, {
    seg: e => { inc = e.v === '1'; paint(); }, pick: e => { c = e.id; paint(); },
    key: e => {
      const k = e.k;
      if (k === 'x') raw = raw.slice(0, -1);
      else if (k === ',') { if (!raw.includes(',')) raw = (raw || '0') + ','; }
      else if (raw.includes(',') ? raw.split(',')[1].length < 2 : raw.length < 6) raw = raw === '0' ? k : raw + k;
      paint();
    },
    rm: () => undoable('Borrado.', () => S.tx = S.tx.filter(x => x !== t))
  });
  paint();
}
function fixedSheet(id) {
  const f = S.fixed.find(x => x.id === id);
  sheet(`${title(f ? 'Gasto fijo' : 'Nuevo gasto fijo')}<label>Nombre<input id="f-name" maxlength="80" placeholder="Netflix, alquiler, abono…" autocomplete="off" value="${esc(f?.name)}"></label>
  <div class="cols"><label>Importe al mes<input id="f-amt" inputmode="decimal" placeholder="0,00" autocomplete="off" value="${f ? plain(f.amt) : ''}"></label><label>Día de cobro<input id="f-day" inputmode="numeric" placeholder="1 a 31" autocomplete="off" value="${f ? f.day : ''}"></label></div>
  <label>Categoría<select id="f-cat">${catOpts(f ? f.cat : 'subs')}</select></label>
  <p class="small mute" style="margin-top:14px">${f ? 'Los cambios valen desde el próximo cobro.' : 'Si ya te lo han cobrado este mes, se apunta ahora.'}</p><button class="btn">Guardar</button>${f ? '<button type="button" class="btn del" data-a="rm">Quitar gasto fijo</button>' : ''}`, () => {
    const name = val('f-name'); if (!name) { toast('Ponle un nombre.'); return $('#f-name').focus(); }
    const amt = money('f-amt', 1); if (amt === null) return;
    const day = dayNum('f-day'); if (day === null) return;
    const n = { name, amt, day, cat: val('f-cat') };
    if (f) Object.assign(f, n); else S.fixed.push({ id: uid(), ...n, from: perOf(today()).s, done: '' });
    done('Gasto fijo guardado.');
  }, { rm: () => undoable('Quitado. Lo ya cobrado se queda.', () => S.fixed = S.fixed.filter(x => x !== f)) });
}
function catSheet(id) {
  const c = S.cats.find(x => x.id === id); let ic = c?.icon || 'gift', co = c?.color || COLORS[10];
  const paint = () => dlg.querySelectorAll('.icons button').forEach(b => b.setAttribute('aria-pressed', b.dataset.i ? b.dataset.i === ic : b.dataset.c === co));
  sheet(`${title(c ? 'Categoría' : 'Nueva categoría')}<label>Nombre<input id="c-name" maxlength="24" autocomplete="off" value="${esc(c?.name)}"></label>
  <label>Límite al mes<input id="c-lim" inputmode="decimal" placeholder="Sin límite" autocomplete="off" value="${c ? plain(c.limit) : ''}"></label>
  <label>Color</label><div class="icons">${COLORS.map((k, i) => `<button type="button" data-a="col" data-c="${k}" aria-label="Color ${i + 1}"><i style="background:${k}"></i></button>`).join('')}</div>
  <label>Icono</label><div class="icons">${CATICONS.map((k, i) => `<button type="button" data-a="ic" data-i="${k}" aria-label="Icono ${i + 1}">${ico(k)}</button>`).join('')}</div>
  <button class="btn">Guardar</button>${c && c.id !== 'otros' ? '<button type="button" class="btn del" data-a="rm">Borrar categoría</button>' : ''}`, () => {
    const name = val('c-name'); if (!name) { toast('Ponle un nombre.'); return $('#c-name').focus(); }
    const limit = money('c-lim'); if (limit === null) return;
    const n = { name, limit, icon: ic, color: co };
    if (c) Object.assign(c, n); else S.cats.splice(-1, 0, { id: uid(), ...n });
    done('Categoría guardada.');
  }, {
    col: e => { co = e.c; paint(); }, ic: e => { ic = e.i; paint(); },
    rm: () => undoable('Borrada. Sus gastos pasan a Otros.', () => { for (const x of [...S.tx, ...S.fixed]) if (x.cat === c.id) x.cat = 'otros'; S.cats = S.cats.filter(x => x !== c); if (fcat === c.id) fcat = ''; })
  });
  paint();
}
function goalSheet(id) {
  const g = S.goals.find(x => x.id === id);
  sheet(`${title(g ? 'Editar meta' : 'Nueva meta')}<label>Nombre<input id="g-name" maxlength="40" autocomplete="off" value="${esc(g?.name)}"></label>
  <label>¿Cuánto quieres juntar?<input id="g-tar" inputmode="decimal" autocomplete="off" value="${g ? plain(g.target) : ''}">${g?.id === 'colchon' ? '<em>Lo habitual es entre 3 y 6 meses de gastos.</em>' : ''}</label>
  <label>¿Cuánto apartas al mes?<input id="g-mon" inputmode="decimal" autocomplete="off" value="${g ? plain(g.monthly) : ''}"><em>Se resta de lo que puedes gastar.</em></label>
  ${g ? '' : '<label>¿Cuánto tienes ya?<input id="g-base" inputmode="decimal" placeholder="Opcional" autocomplete="off"></label>'}
  <button class="btn">Guardar</button>${g ? '<button type="button" class="btn del" data-a="rm">Borrar meta</button>' : ''}`, () => {
    const name = val('g-name'); if (!name) { toast('Ponle un nombre.'); return $('#g-name').focus(); }
    const target = money('g-tar', 1); if (target === null) return;
    const monthly = money('g-mon'); if (monthly === null) return;
    const base = g ? g.base : money('g-base'); if (base === null) return;
    if (g) Object.assign(g, { name, target, monthly }); else S.goals.push({ id: uid(), name, target, monthly, base, moves: [] });
    done('Meta guardada.');
  }, { rm: () => undoable('Meta borrada.', () => S.goals = S.goals.filter(x => x !== g)) });
}
function putSheet(id) {
  const g = S.goals.find(x => x.id === id), rest = Math.max(0, g.monthly - put(g, perOf(today())));
  const go = k => { const c = money('p-amt', 1); if (c === null) return; if (k < 0 && c > saved(g)) return toast(`Solo hay ${eur(saved(g))}.`); undoable(k > 0 ? `${eur(c)} más para ${g.name}.` : `Has sacado ${eur(c)}.`, () => S.goals.find(x => x.id === id).moves.push({ date: today(), amt: k * c })); };
  sheet(`${title(esc(g.name))}<p class="mute">Apunta aquí lo que hayas apartado de verdad, por ejemplo a otra cuenta.</p><label>Cantidad<input id="p-amt" inputmode="decimal" autocomplete="off" value="${plain(rest)}"></label><button class="btn">He apartado esto</button><button type="button" class="btn sec" data-a="out">He sacado esto</button>`, () => go(1), { out: () => go(-1) });
}
function paySheet() {
  sheet(`${title('Nómina')}<label>¿Cuánto cobras al mes?<input id="n-inc" inputmode="decimal" autocomplete="off" value="${plain(S.income)}"></label><label>¿Qué día cobras?<input id="n-day" inputmode="numeric" autocomplete="off" value="${S.day}"><em>Tu mes va de cobro a cobro.</em></label><button class="btn">Guardar</button>`, () => {
    const i = money('n-inc', 1); if (i === null) return; const d = dayNum('n-day'); if (d === null) return; S.income = i; S.day = d; done('Nómina guardada.');
  });
}

/* ---------- Copias ---------- */
async function send(name, text, type) {
  const f = new File([text], name, { type });
  try {
    if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f] }); return true; }
  } catch (e) { if (e.name === 'AbortError') return false; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
  return true;
}
async function backup() { if (await send(`mis-gastos-${today()}.json`, JSON.stringify(S), 'application/json')) { S.backup = today(); save(); draw(); toast('Copia lista.'); } }
function csv() {
  const f = s => { s = String(s); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const r = byDate(S.tx).map(t => [t.date.split('-').reverse().join('/'), t.inc ? 'Ingreso' : 'Gasto', f(t.inc ? '' : cat(t.cat).name), f(t.note), (t.amt / 100).toFixed(2).replace('.', ',')].join(';'));
  send(`mis-gastos-${today()}.csv`, '\ufeff' + ['Fecha;Tipo;Categoría;Nota;Importe', ...r].join('\r\n'), 'text/csv');
}
function restore() {
  const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
  i.onchange = async () => {
    let d; try { d = clean(JSON.parse(await i.files[0].text())); } catch { return toast('Ese archivo no es una copia de Mis gastos.'); }
    const ok = () => { broken = false; S = d; S.ready = true; view = 'inicio'; off = 0; done('Copia restaurada.'); };
    if (!S.ready) return ok();
    sheet(`${title('¿Restaurar esta copia?')}<p>Tiene ${d.tx.length} apuntes. Sustituye todo lo que hay ahora en la app (${S.tx.length} apuntes).</p><button class="btn">Restaurar</button>`, ok);
  };
  i.click();
}

/* ---------- Toques ---------- */
const A = {
  go: e => { view = e.v; off = 0; q = ''; fcat = ''; draw(true); }, tx: e => txSheet(e.id), fixed: e => fixedSheet(e.id), cat: e => catSheet(e.id), goal: e => goalSheet(e.id), put: e => putSheet(e.id), pay: paySheet,
  prev: () => { off--; draw(); }, next: () => { if (off < 0) off++; draw(); }, month: e => { off = Math.min(0, +e.o); draw(); },
  fcat: e => { fcat = e.id; $('#list').innerHTML = list(); document.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === fcat)); },
  see: e => { view = 'gastos'; fcat = e.id; q = ''; draw(true); }, close: () => dlg.close(), backup, csv, restore, skip: () => { skip = true; draw(true); }
};
document.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-a]'); if (b) (dlg.contains(b) && acts[b.dataset.a] || A[b.dataset.a])?.(b.dataset);
});
document.addEventListener('input', e => { if (e.target.id === 'q') { q = e.target.value; $('#list').innerHTML = list(); } });
document.addEventListener('submit', e => {
  if (e.target.id !== 'start') return; e.preventDefault();
  const inc = money('w-inc', 1); if (inc === null) return; const day = dayNum('w-day'); if (day === null) return;
  const sav = money('w-sav'); if (sav === null) return; const base = money('w-base'); if (base === null) return; const old = money('w-old'); if (old === null) return;
  if (sav >= inc) return toast('El ahorro tiene que ser menor que lo que cobras.');
  broken = false; S = blank(); Object.assign(S, { ready: true, income: inc, day });
  S.goals = [{ id: 'colchon', name: 'Colchón', target: Math.ceil((inc - sav) * 3 / 10000) * 10000, monthly: sav, base, moves: [] }];
  const y = addDays(today(), -1), p = perOf(today());
  if (old) S.tx.push({ id: uid(), date: y >= p.s ? y : today(), amt: old, cat: 'otros', note: 'Antes de usar la app' });
  save(); draw(true); navigator.storage?.persist?.();
});
let last = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== last) { last = today(); if (!dlg.open) draw(); } });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
draw();
}
