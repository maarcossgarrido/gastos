'use strict';
{
const ICONS = {"utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\" />", "party-popper": "<path d=\"M5.8 11.3 2 22l10.7-3.79\" /> <path d=\"M4 3h.01\" /> <path d=\"M22 8h.01\" /> <path d=\"M15 2h.01\" /> <path d=\"M22 20h.01\" /> <path d=\"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10\" /> <path d=\"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17\" /> <path d=\"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7\" /> <path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z\" />", "shopping-cart": "<circle cx=\"8\" cy=\"21\" r=\"1\" /> <circle cx=\"19\" cy=\"21\" r=\"1\" /> <path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\" />", "bus": "<path d=\"M8 6v6\" /> <path d=\"M15 6v6\" /> <path d=\"M2 12h19.6\" /> <path d=\"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" /> <path d=\"M9 18h5\" /> <circle cx=\"16\" cy=\"18\" r=\"2\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "shirt": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\" />", "heart-pulse": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" /> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />", "circle-ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M17 12h.01\" /> <path d=\"M12 12h.01\" /> <path d=\"M7 12h.01\" />", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /> <circle cx=\"7\" cy=\"17\" r=\"2\" /> <path d=\"M9 17h6\" /> <circle cx=\"17\" cy=\"17\" r=\"2\" />", "fuel": "<line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\" /> <line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\" /> <path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\" /> <path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\" />", "coffee": "<path d=\"M10 2v2\" /> <path d=\"M14 2v2\" /> <path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\" /> <path d=\"M6 2v2\" />", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\" />", "gift": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\" /> <path d=\"M12 8v13\" /> <path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\" /> <path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\" />", "dumbbell": "<path d=\"M14.4 14.4 9.6 9.6\" /> <path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\" /> <path d=\"m21.5 21.5-1.4-1.4\" /> <path d=\"M3.9 3.9 2.5 2.5\" /> <path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\" />", "book-open": "<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />", "smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" />", "paw-print": "<circle cx=\"11\" cy=\"4\" r=\"2\" /> <circle cx=\"18\" cy=\"8\" r=\"2\" /> <circle cx=\"20\" cy=\"16\" r=\"2\" /> <path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\" />", "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />", "list": "<path d=\"M3 12h.01\" /> <path d=\"M3 18h.01\" /> <path d=\"M3 6h.01\" /> <path d=\"M8 12h13\" /> <path d=\"M8 18h13\" /> <path d=\"M8 6h13\" />", "piggy-bank": "<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\" /> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\" /> <path d=\"M16 11h.01\" />", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "delete": "<path d=\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\" /> <path d=\"m12 9 6 6\" /> <path d=\"m18 9-6 6\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />", "shield-check": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />", "calendar-clock": "<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /> <path d=\"M16 2v4\" /> <path d=\"M8 2v4\" /> <path d=\"M3 10h5\" /> <path d=\"M17.5 17.5 16 16.3V14\" /> <circle cx=\"16\" cy=\"16\" r=\"6\" />", "calendar-days": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />", "banknote": "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"M6 12h.01M18 12h.01\" />", "hand-coins": "<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\" /> <path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\" /> <path d=\"m2 16 6 6\" /> <circle cx=\"16\" cy=\"9\" r=\"2.9\" /> <circle cx=\"6\" cy=\"5\" r=\"3\" />", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\" />", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\" /> <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /> <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /> <path d=\"m2 2 20 20\" />", "palette": "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\" />", "archive": "<rect width=\"20\" height=\"5\" x=\"2\" y=\"3\" rx=\"1\" /> <path d=\"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8\" /> <path d=\"M10 12h4\" />", "log-out": "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" /> <polyline points=\"16 17 21 12 16 7\" /> <line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\" />", "refresh-cw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />", "tags": "<path d=\"m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19\" /> <path d=\"M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z\" /> <circle cx=\"6.5\" cy=\"9.5\" r=\".5\" fill=\"currentColor\" />"};
const KEY = 'mis-gastos';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS['circle-ellipsis']}</svg>`;
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const sum = (a, f) => a.reduce((t, x) => t + f(x), 0);

/* ---------- Dinero: siempre en céntimos enteros ---------- */
const nf = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });
const nf0 = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
// Preferencias de este móvil: aspecto, importes ocultos y foto (no van a la nube).
const PKEY = 'mis-gastos-pref', VERSION = '6';
let pref = { theme: 'auto', accent: 0, hide: false, me: null };
try { pref = { ...pref, ...JSON.parse(localStorage.getItem(PKEY)) }; } catch {}
const setPref = o => { Object.assign(pref, o); try { localStorage.setItem(PKEY, JSON.stringify(pref)); } catch {} look(); };
const ACCENTS = [['Verde', '#0f6b4f', '#5cc7a0'], ['Azul', '#1f5fbf', '#86b6f5'], ['Morado', '#6a45b5', '#b9a0f0'], ['Rosa', '#b32c66', '#f29abc'], ['Grafito', '#2b332f', '#d5ddd8']];
const night = matchMedia('(prefers-color-scheme: dark)');
function look() {
  const dark = pref.theme === 'dark' || pref.theme !== 'light' && night.matches, e = document.documentElement, a = ACCENTS[pref.accent] || ACCENTS[0];
  e.dataset.theme = dark ? 'dark' : 'light'; e.style.setProperty('--acc', a[dark ? 2 : 1]);
  document.querySelector('meta[name=theme-color]').content = dark ? '#111412' : '#ffffff';
}
look(); night.addEventListener('change', look);
const veil = t => pref.hide ? '••• €' : t;
const eur2 = c => veil(nf.format(c / 100));
const eur = c => veil((c % 100 ? nf : nf0).format(c / 100));
const eur0 = c => veil(nf0.format(c / 100));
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
const CATICONS = Object.keys(ICONS).slice(0, 20).concat('wallet', 'piggy-bank', 'hand-coins', 'shield-check');
const RHYTHM = [[0, 'Nada'], [.5, 'Poco'], [1, 'Normal'], [1.5, 'Más'], [2, 'Mucho']];
const blank = () => ({ v: 2, ready: false, base: null, next: '', week: [1, 1, 1, 1, 1, 1, 1], plan: [], income: 0, day: 1, backup: '', cats: CATS.map(c => ({ ...c })), tx: [], fixed: [], goals: [] });

// Acepta solo datos con la forma correcta (también al restaurar una copia).
function clean(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.tx) || !Array.isArray(d.cats)) throw Error('formato');
  const int = (n, lo = 0) => Number.isSafeInteger(n) && n >= lo ? n : 0, str = (s, n = 80) => String(s ?? '').slice(0, n);
  const dt = s => /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(utc(s)), dd = n => Math.min(31, Math.max(1, int(n) || 1));
  const o = blank();
  o.ready = !!d.ready; o.income = int(d.income); o.day = dd(d.day); o.backup = dt(d.backup) ? d.backup : '';
  if (d.v >= 2) {
    o.base = Number.isSafeInteger(d.base) ? d.base : null; o.next = dt(d.next) ? d.next : '';
    if (Array.isArray(d.week) && d.week.length === 7) o.week = d.week.map(w => RHYTHM.some(x => x[0] === w) ? w : 1);
  }
  o.cats = d.cats.filter(c => c && c.id).map(c => ({ id: str(c.id), name: str(c.name) || 'Sin nombre', icon: ICONS[c.icon] ? c.icon : 'circle-ellipsis', color: /^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#6d7872', limit: int(c.limit) }));
  if (!o.cats.some(c => c.id === 'otros')) o.cats.push({ ...CATS[8] });
  const cid = x => o.cats.some(c => c.id === x) ? x : 'otros';
  o.tx = d.tx.filter(t => t && dt(t.date) && int(t.amt) > 0).map(t => ({ id: str(t.id) || uid(), date: t.date, amt: t.amt, cat: t.inc ? '' : cid(t.cat), note: str(t.note), ...(t.inc && { inc: true }), ...(t.fid && { fid: str(t.fid) }), ...(t.pid && { pid: str(t.pid) }), ...(t.pl && { pl: str(t.pl) }), ...(t.pay && { pay: true }) }));
  o.plan = (Array.isArray(d.plan) ? d.plan : []).filter(x => x && dt(x.date) && int(x.amt) > 0).map(x => ({ id: str(x.id) || uid(), name: str(x.name), date: x.date, amt: x.amt, cat: cid(x.cat), rep: !!x.rep, skip: (x.skip || []).filter(dt) }));
  o.fixed = (d.fixed || []).filter(f => f && int(f.amt) > 0 && dt(f.from)).map(f => ({ id: str(f.id) || uid(), name: str(f.name), amt: f.amt, cat: cid(f.cat), day: dd(f.day), from: f.from, done: /^\d{4}-\d\d$/.test(f.done) ? f.done : '' }));
  o.goals = (d.goals || []).filter(g => g).map(g => ({ id: str(g.id) || uid(), name: str(g.name), icon: ICONS[g.icon] ? g.icon : 'piggy-bank', color: /^#[0-9a-f]{6}$/i.test(g.color) ? g.color : '#2e7d5b', target: int(g.target), monthly: int(g.monthly), base: int(g.base), moves: (g.moves || []).filter(m => m && dt(m.date) && Number.isSafeInteger(m.amt)).map(m => ({ date: m.date, amt: m.amt, ...(m.tid && { tid: str(m.tid) }) })) }));
  return o;
}
let S = blank(), broken = false;
try { const r = localStorage.getItem(KEY); if (r) { const d = JSON.parse(r); S = clean(d); if (d.v === 1 && !localStorage.getItem(KEY + '-v1')) localStorage.setItem(KEY + '-v1', r); } } catch { broken = true; }
function save(auto) {
  if (broken) return toast('No he podido leer tus datos. Restaura una copia desde tu perfil.');
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { return toast('No se ha podido guardar. Haz una copia ahora.'); }
  if (!auto) { setMeta({ dirty: true }); later(); }
}
/* ---------- Nube: copia completa con número de versión ---------- */
const MKEY = KEY + '-nube';
let meta = { uid: '', rev: 0, dirty: false }, user = null, cloud = '', busy = false, again = false, st;
try { meta = { ...meta, ...JSON.parse(localStorage.getItem(MKEY)) }; } catch {}
function setMeta(m) { Object.assign(meta, m); try { localStorage.setItem(MKEY, JSON.stringify(meta)); } catch {} }
function later() { clearTimeout(st); if (user) st = setTimeout(sync, 1500); }
function status(t) { cloud = t; const e = $('#cloud'); if (e) e.textContent = t; }
const why = e => ({ 'permission-denied': 'Firebase no deja guardar. Revisa las reglas de Firestore.', 'not-found': 'Falta crear la base de datos en Firestore.', 'auth/popup-blocked': 'El iPhone ha bloqueado la ventana de Google. Toca otra vez.', 'auth/unauthorized-domain': 'Falta autorizar maarcossgarrido.github.io en Firebase.', 'auth/operation-not-allowed': 'Falta activar Google en Firebase.', 'auth/network-request-failed': 'No hay conexión.' })[String(e?.code).replace('firestore/', '')] || (navigator.onLine ? `No ha funcionado (${e?.code || e?.message || 'error'}).` : 'Sin conexión. Se guardará al volver.');
function adopt(r) {
  let d; try { d = clean(JSON.parse(r.data)); } catch { return status('La copia de la nube no se puede leer.'); }
  broken = false; S = d; $('#toast').hidden = true;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { return status('No cabe en este móvil.'); }
  setMeta({ uid: user.uid, rev: r.rev, dirty: false }); status('Todo guardado en la nube.'); draw();
}
async function push(rev) {
  const data = JSON.stringify(S), uid = user.uid;
  if (new Blob([data]).size > 9e5) return status('Hay demasiados datos para la nube. Usa la copia en Archivos.');
  const n = await Nube.write(uid, rev, data);
  if (!n) { again = true; return; }
  setMeta({ uid, rev: n, dirty: JSON.stringify(S) !== data }); if (meta.dirty) again = true;
  status('Todo guardado en la nube.');
}
async function sync() {
  if (!user || !window.Nube) return;
  if (busy) { again = true; return; }
  if (dlg.open) return later();
  busy = true; again = false; status('Guardando…');
  try {
    const uid = user.uid, r = await Nube.read(uid), same = meta.uid === uid;
    if (user?.uid !== uid) return;
    if (dlg.open) again = true;
    else if (!r) { if (S.ready) await push(0); else status('Conectado. Aún no hay nada guardado.'); }
    else if (!S.ready) adopt(r);
    else if (same && r.rev === meta.rev) { if (meta.dirty) await push(r.rev); else status('Todo guardado en la nube.'); }
    else if (same && !meta.dirty) adopt(r);
    else choose(r);
  } catch (e) { status(why(e)); } finally { busy = false; if (again) later(); }
}
function choose(r) {
  let d; try { d = clean(JSON.parse(r.data)); } catch { return status('La copia de la nube no se puede leer.'); }
  status('Falta elegir qué datos te quedas.');
  sheet(`${title('Hay datos distintos')}<p>Lo que tienes en este móvil no coincide con lo guardado en tu cuenta. ¿Con cuál te quedas? El otro se sustituye.</p>
  <p class="mute" style="margin-top:12px">Este móvil: ${S.tx.length} apuntes.<br>La nube: ${d.tx.length} apuntes, guardados el ${new Date(r.at).toLocaleString('es-ES', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.</p>
  <button class="btn">Usar los de la nube</button><button type="button" class="btn sec" data-a="mine">Usar los de este móvil</button>`, () => { try { localStorage.setItem(KEY + '-antes', JSON.stringify(S)); } catch {} dlg.close(); adopt(r); },
  { mine: () => { dlg.close(); setMeta({ uid: user.uid, rev: r.rev, dirty: true }); sync(); } });
}
function login() { // sin esperas antes de abrir la ventana: si no, Safari la bloquea
  if (!window.Nube) return toast('Sin conexión con Google. Prueba en unos segundos.');
  Nube.login().catch(e => { if (!/closed-by-user|cancelled/.test(e?.code)) toast(why(e)); });
}
function startCloud() {
  Nube.watch(u => {
    user = u; if (!u) cloud = ''; setPref({ me: u && { name: u.name, photo: u.photo } });
    if (!dlg.open && !/INPUT|SELECT/.test(document.activeElement?.tagName)) draw(); if (u) sync();
  });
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
  if (n) save(true);
}
/* ---------- Dinero total, pockets y agenda ---------- */
const total = () => S.base + sum(S.tx, t => t.inc ? t.amt : -t.amt);
const saved = g => g.base + sum(g.moves, m => m.amt) - sum(S.tx.filter(t => t.pid === g.id), t => t.amt);
const put = (g, p) => sum(g.moves.filter(m => inP(p, m.date)), m => m.amt);
const pocket = id => S.goals.find(g => g.id === id);
const want = g => g.target ? Math.max(0, Math.min(g.monthly, g.target - saved(g))) : g.monthly;
const weight = d => S.week[(new Date(utc(d)).getUTCDay() + 6) % 7];
function planned(x, b) { // fechas de un plan sin resolver, hasta b
  const r = [];
  for (let d = x.date, i = 0; d <= b && i < 600; d = addDays(d, 7), i++) {
    if (!x.skip.includes(d) && !S.tx.some(t => t.pl === `${x.id}|${d}`)) r.push(d);
    if (!x.rep) break;
  }
  return r;
}
const asc = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
const payAfter = d => { const [y, m] = parts(d); for (let i = 0; ; i++) { const x = dayIn(y, m + i, S.day); if (diff(d, x) >= 15) return x; } };
const horizon = () => S.next > today() ? S.next : perOf(today()).e;
function calc(end = horizon()) {
  const t = today(), y = addDays(end, -1), days = Math.max(1, diff(t, end));
  const next = S.fixed.flatMap(f => due(f, addDays(t, 1), y).map(date => ({ f, date }))).sort(asc);
  const plans = S.plan.flatMap(x => planned(x, y).map(date => ({ x, date }))).sort(asc);
  const coming = sum(next, n => n.f.amt), agenda = sum(plans, n => n.x.amt), kept = sum(S.goals, g => Math.max(0, saved(g)));
  const all = total(), left = all - kept - coming - agenda;
  const now = sum(S.tx.filter(x => !x.inc && !x.fid && !x.pid && !x.pl && x.date === t), x => x.amt);
  const ds = Array.from({ length: days }, (_, i) => addDays(t, i)), flat = !ds.some(weight), w = d => flat ? 1 : weight(d);
  const W = sum(ds, w), hoy = Math.floor((left + now) * w(t) / W) - now, rest = W - w(t);
  const unit = Math.max(0, hoy >= 0 ? (left + now) / W : rest ? left / rest : 0);
  return { end, days, next, plans, coming, agenda, kept, all, left, now, hoy, ds, on: d => Math.floor(unit * w(d)) };
}

/* ---------- Movimiento ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
// Muelle amortiguado: arranca rápido y se asienta con un rebote mínimo.
const SPRING = (() => {
  const z = .78, w = 11, wd = w * Math.sqrt(1 - z * z), pts = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40 * .9; pts.push(i === 40 ? 1 : +(1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + z * w / wd * Math.sin(wd * t))).toFixed(4)); }
  const s = `linear(${pts.join(',')})`; return CSS.supports('transition-timing-function', s) ? s : 'cubic-bezier(.2,.9,.25,1)';
})();
document.documentElement.style.setProperty('--spring', SPRING);
const go = (el, k, o) => calm.matches || !el?.animate ? null : el.animate(k, { easing: SPRING, duration: 600, fill: 'backwards', ...o });

// Cambia de pantalla: el cambio es inmediato y el contenido entra con un empujón corto.
function shift(dir, fn) {
  fn(); const x = { left: -22, right: 22, in: 44, out: -44 }[dir];
  if (x) go($('#app'), [{ transform: `translate3d(${x}px,0,0)`, opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
}
const ORDER = ['inicio', 'gastos', 'agenda', 'ahorro'], DEPTH = { resumen: 1, perfil: 1, fijos: 2, categorias: 2, ritmo: 2, copias: 2, sobre: 2 };
function open(v, set) {
  const a = DEPTH[view] || 0, b = DEPTH[v] || 0, dir = b > a ? 'in' : b < a ? 'out' : ORDER.indexOf(v) < ORDER.indexOf(view) ? 'left' : 'right';
  if (v !== view) for (const k in levels) if (v === 'ahorro' && k[0] === 'j' || v === 'resumen' && 'sm'.includes(k[0])) delete levels[k];
  const fn = () => { view = v; off = 0; q = ''; fcat = ''; pick = ''; set?.(); draw(true); };
  v === view ? fn() : shift(dir, fn);
}

// Todo lo que se llena (anillo, barras, pockets, calendario) recuerda su nivel anterior y va desde ahí.
const levels = {}, rolls = { hoy: '0 €' };
let known = null, flash = {};
const SHAPE = {
  x: v => ({ transform: `translateX(${((v - 1) * 100).toFixed(2)}%)` }),
  y: v => ({ transform: `translateY(${((1 - v) * 96).toFixed(2)}%)` }),
  j: v => ({ transform: `translateY(${((1 - v) * 100).toFixed(2)}%)` }),
  r: v => ({ strokeDashoffset: `${((1 - v) * 100).toFixed(2)}px` })
};
const lv = (k, v, m = 'x', css = '') => { v = Math.min(1, Math.max(0, v || 0)); const [p, x] = Object.entries(SHAPE[m](v))[0]; return `data-k="${esc(k)}" data-m="${m}" data-n="${v.toFixed(4)}" style="${p === 'transform' ? p : 'stroke-dashoffset'}:${x};${css}"`; };
function after() {
  document.querySelectorAll('#app [data-k]').forEach(e => {
    const { k, m, n } = e.dataset, o = levels[k] ?? 0; levels[k] = n;
    if (+o !== +n) go(e, [SHAPE[m](+o), SHAPE[m](+n)], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
  document.querySelectorAll('#app [data-roll]').forEach(e => { const k = e.dataset.roll, t = e.textContent, o = rolls[k]; rolls[k] = t; if (o && o !== t) roll(e, o, t); });
  const ids = new Set(S.tx.map(t => t.id)), add = known && [...ids].filter(i => !known.has(i)); known = ids;
  if (add?.length && add.length < 3) for (const i of add) {
    const e = document.querySelector(`#app .row[data-id="${CSS.escape(i)}"]`); if (!e) continue;
    go(e, [{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 420 });
  }
  const f = flash; flash = {};
  for (const id in f) {
    const e = document.querySelector(`#app .jar[data-id="${CSS.escape(id)}"]`), g = pocket(id); if (!e || !g) continue;
    e.querySelectorAll('.wave').forEach((w, i) => go(w, [{ transform: 'none' }, { transform: `translateX(${i ? 33 : -33}%)` }], { duration: 1500, easing: 'cubic-bezier(.2,.6,.3,1)' }));
    const c = document.createElement('span'); c.className = 'plus'; c.textContent = (f[id] > 0 ? '+' : '−') + eur(Math.abs(f[id])); e.append(c);
    const x = go(c, [{ opacity: 0, transform: 'translateY(26px) scale(.8)' }, { opacity: 1, transform: 'none', offset: .25 }, { opacity: 1, transform: 'none', offset: .75 }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 2000 });
    if (x) x.onfinish = () => c.remove(); else setTimeout(() => c.remove(), 1800);
    if (g.target && saved(g) >= g.target && saved(g) - f[id] < g.target) setTimeout(() => party(e, g), calm.matches ? 0 : 750);
  }
}
// Cifras que giran como un contador: cada dígito rueda por su cuenta hasta su sitio.
function roll(el, from, to) {
  if (calm.matches || /•/.test(from + to) || !el.animate) return;
  const D = /\d/, a = [...from].reverse(), num = s => +s.replace(/[^\d,]/g, '').replace(',', '.'), up = num(to) >= num(from), id = el._r = {}, ws = [];
  el.classList.add('rolling'); el.setAttribute('aria-label', to);
  el.innerHTML = [...to].reverse().map((ch, i) => {
    if (!D.test(ch)) return `<span>${ch.trim() ? esc(ch) : '&nbsp;'}</span>`;
    let x = D.test(a[i]) ? +a[i] : 0; const p = [x]; while (x !== +ch) p.push(x = (x + (up ? 1 : 9)) % 10);
    return `<span class="reel" data-n="${p.length - 1}"><i>${(up ? p : p.reverse()).map(n => `<b>${n}</b>`).join('')}</i></span>`;
  }).reverse().join('');
  [...el.querySelectorAll('.reel')].reverse().forEach((r, i) => { const n = +r.dataset.n; if (!n) return; const s = `translateY(${-n / (n + 1) * 100}%)`, z = 'translateY(0)'; ws.push(r.firstChild.animate(up ? [{ transform: z }, { transform: s }] : [{ transform: s }, { transform: z }], { duration: 480 + i * 50, easing: 'cubic-bezier(.16,.84,.26,1)', fill: 'both' }).finished); });
  Promise.allSettled(ws).then(() => { if (el._r === id) { el.classList.remove('rolling'); el.removeAttribute('aria-label'); el.textContent = to; } });
}
// Meta conseguida: el pocket late y suelta gotas de su propio color.
function party(e, g) {
  if (calm.matches || !e.isConnected) return;
  const r = e.getBoundingClientRect(); go(e, [{ transform: 'scale(1)' }, { transform: 'scale(1.06)', offset: .3 }, { transform: 'scale(1)' }], { duration: 800, easing: 'ease-out' });
  for (let i = 0; i < 18; i++) {
    const d = document.createElement('i'), s = 6 + Math.random() * 12, x = (Math.random() - .5) * 230, y = 70 + Math.random() * 130;
    d.className = 'drop'; d.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height * .4}px;width:${s}px;height:${s}px;background:color-mix(in srgb,${g.color} ${55 + Math.random() * 45}%,#fff)`; document.body.append(d);
    d.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: `translate(${x * .8}px,${-y}px)`, opacity: 1, offset: .4, easing: 'cubic-bezier(.5,0,.8,.5)' }, { transform: `translate(${x}px,${150 - y * .2}px) scale(.5)`, opacity: 0 }], { duration: 1200 + Math.random() * 500, easing: 'cubic-bezier(.1,.7,.4,1)' }).onfinish = () => d.remove();
  }
}

/* ---------- Pantallas ---------- */
const floor = c => Math.floor(c / 100) * 100;
const planBox = ({ x, date }) => `<div class="box"><p><b>${esc(x.name)}</b>: ${eur(x.amt)}${date < today() ? ` <span class="mute">(${fmt(date, { day: 'numeric', month: 'long' })})</span>` : ''}</p><p class="small mute">Va aparte de lo que puedes gastar hoy.</p><div class="cols"><button class="btn" data-a="did" data-id="${esc(x.id)}" data-d="${date}">Ya pagado</button><button class="btn sec" data-a="nope" data-id="${esc(x.id)}" data-d="${date}">No ha pasado</button></div></div>`;
const rhythm = () => `<section><h2>Tu ritmo de la semana</h2><p class="small mute">Toca un día para darle más o menos dinero.</p><div class="week">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((n, i) => `<button data-a="week" data-i="${i}" aria-label="${['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'][i]}: ${RHYTHM.find(x => x[0] === S.week[i])[1]}"><span class="wb"><i style="height:${S.week[i] * 50}%"></i></span><b>${n}</b><span>${RHYTHM.find(x => x[0] === S.week[i])[1]}</span></button>`).join('')}</div></section>`;
let view = 'inicio', off = 0, q = '', fcat = '', skip = false;
const face = big => { const m = user || pref.me, n = m?.name || m?.email || ''; return `<span class="face ${big ? 'lg' : ''}">${n ? esc(n[0].toUpperCase()) : ico('user')}${/^https:\/\//.test(m?.photo) ? `<img src="${esc(m.photo)}" alt="" referrerpolicy="no-referrer">` : ''}</span>`; };
const me = () => `<button class="icon" data-a="go" data-v="perfil" aria-label="Mi perfil">${face()}</button>`;
const top = (t, x = '') => `<header><h1>${t}</h1><span class="hr">${x}${me()}</span></header>`;
const back = (t, x = '') => `<header><span class="hr"><button class="icon" style="margin-left:-12px" data-a="go" data-v="perfil" aria-label="Volver al perfil">${ico('chevron-left')}</button><h1>${t}</h1></span>${x}</header>`;
const item = (i, t, d, a, v = '') => `<button class="row" ${a}><span class="dot" style="--c:var(--acc)">${ico(i)}</span><span><span class="t">${t}</span>${d ? `<span class="small mute">${d}</span>` : ''}</span>${v ? `<b>${v}</b>` : ''}${ico('chevron-right')}</button>`;
const row = t => `<button class="row" data-a="tx" data-id="${esc(t.id)}"><span class="dot" style="--c:${t.inc ? '#2e7d5b' : cat(t.cat).color}">${ico(t.inc ? 'wallet' : cat(t.cat).icon)}</span><span><span class="t">${esc(t.note || (t.inc ? 'Ingreso' : cat(t.cat).name))}</span><span class="small mute">${t.note ? (t.inc ? 'Ingreso' : esc(cat(t.cat).name)) : ''}${t.fid ? ' · fijo' : ''}${pocket(t.pid) ? ` · de ${esc(pocket(t.pid).name)}` : ''}</span></span><b>${t.inc ? '+' : ''}${eur2(t.amt)}</b></button>`;
const byDate = a => [...a].sort((x, y) => x.date < y.date ? 1 : x.date > y.date ? -1 : S.tx.indexOf(y) - S.tx.indexOf(x));
const bar = (r, c = 'var(--acc)', k = '') => `<div class="bar" style="--c:${c}"><i ${lv('b' + k, r)}></i></div>`;
const full = g => { const n = g.target || g.monthly; return n ? saved(g) / n : saved(g) > 0 ? 1 : 0; };
const pnav = () => { const p = move(off); return `<div class="pnav"><button class="icon" data-a="prev" aria-label="Mes anterior">${ico('chevron-left')}</button><b>${pName(p)}</b><button class="icon" data-a="next" aria-label="Mes siguiente" ${off >= 0 ? 'disabled' : ''}>${ico('chevron-right')}</button></div>`; };

const V = {
  inicio() {
    if (S.base === null) return `${top('Inicio')}<div class="box"><h2>¿Cuánto dinero tienes?</h2><p class="mute">Dime el total una vez y la app lo va actualizando. Lo que ya tenías apuntado sigue aquí.</p><button class="btn" data-a="total">Poner mi dinero</button></div>`;
    const c = calc(), t = today(), p = perOf(t), last = byDate(S.tx).slice(0, 5), late = S.next && S.next <= t, B = c.hoy + c.now, hero = eur0(floor(Math.max(0, c.hoy)));
    const lim = S.cats.filter(k => k.limit).map(k => ({ k, s: spentIn(p.s, p.e, k.id) })).filter(x => x.s >= x.k.limit * .8);
    const msg = c.left < 0 ? `<p class="mid bad">Te faltan ${eur(-c.left)}: tienes guardado o por pagar más de lo que hay. <button class="link" data-a="how">Ver por qué</button></p>`
      : c.hoy < 0 ? `<p class="mid warn">Hoy te has pasado ${eur(-c.hoy)}.${c.days > 1 ? ` No pasa nada: mañana te tocan ${eur0(floor(c.on(addDays(t, 1))))}.` : ''}</p>` : '';
    const ev = c.plans.filter(n => n.date <= t), none = S.goals.some(g => want(g) > 0) && !S.goals.some(g => g.moves.some(m => inP(p, m.date)));
    // una sola sugerencia cada vez
    const tip = !S.fixed.length ? ['¿Pagas algo todos los meses?', 'Alquiler, Netflix, el abono… Añádelo y la app lo aparta antes de decirte cuánto puedes gastar.', 'fixed', 'Añadir gasto fijo']
      : none && !late ? ['Aún no has guardado nada este mes', 'Pasa a tus pockets lo que no quieras gastar.', 'split', 'Guardar dinero']
      : !user && S.tx.length > 20 && (!S.backup || diff(S.backup, t) > 30) ? ['Guarda una copia', 'Tus gastos solo están en este móvil.', 'backup', 'Hacer copia'] : null;
    return `${top('Inicio', `<button class="icon" data-a="hide" aria-label="${pref.hide ? 'Mostrar' : 'Ocultar'} importes">${ico(pref.hide ? 'eye-off' : 'eye')}</button>`)}
    <div class="ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="90"/>${B > 0 && c.hoy > 0 ? `<circle cx="100" cy="100" r="90" pathLength="100" ${lv('ring', c.hoy / B, 'r')}/>` : ''}</svg>
    <div class="hero"><span>${c.now ? 'Hoy te quedan' : 'Hoy puedes gastar'}</span><b data-roll="hoy" style="font-size:${hero.length > 7 ? 40 : hero.length > 5 ? 50 : 62}px">${hero}</b><span class="small mute">${c.now && B > 0 ? `de ${eur0(floor(B))}` : c.now ? `llevas ${eur(c.now)}` : 'aún no has gastado'}</span></div></div>
    ${msg}${c.left + c.now > 0 ? strip(c) : ''}
    ${late ? `<p class="mid"><b>${S.next === t ? 'Hoy te toca cobrar.' : `Te tocaba cobrar el ${fmt(S.next, { day: 'numeric', month: 'long' })}.`}</b> Cuando llegue, apúntalo.</p>` : ''}
    <button class="btn ${late ? '' : 'sec'}" style="margin-top:12px" data-a="paid">He cobrado</button>
    ${ev.length ? `<section><h2>En tu agenda</h2>${ev.map(planBox).join('')}</section>` : ''}
    ${lim.length ? `<section><h2>Cerca del límite</h2>${lim.map(({ k, s }) => `<div class="cat"><div><span>${esc(k.name)}</span><b class="${s > k.limit ? 'bad' : 'warn'}">${eur(s)} de ${eur(k.limit)}</b></div>${bar(s / k.limit, s > k.limit ? 'var(--bad)' : 'var(--warn)', 'o' + k.id)}</div>`).join('')}</section>` : ''}
    ${tip ? `<div class="box" style="margin-top:24px"><h2>${tip[0]}</h2><p class="mute">${tip[1]}</p><button class="btn sec" data-a="${tip[2]}">${tip[3]}</button></div>` : ''}
    <section><div class="head"><h2>Últimos movimientos</h2>${last.length ? '<button class="link" data-a="go" data-v="gastos">Ver todos</button>' : ''}</div>${last.map(row).join('') || '<p class="mute">Todavía nada. Toca el botón + para apuntar tu primer gasto.</p>'}</section>`;
  },
  agenda() {
    if (S.base === null) return V.inicio();
    if (!sel) sel = today();
    const over = calc().plans.filter(n => n.date < today());
    return `${top('Agenda', '<button class="link" data-a="plan">Añadir</button>')}
    ${over.length ? `<section style="margin:0 0 24px"><h2>¿Al final pasó?</h2>${over.map(planBox).join('')}</section>` : ''}
    <p class="mute" style="margin-bottom:8px">Lo que puedes gastar cada día. Si apuntas un plan, su dinero se guarda y el resto se reparte.</p>
    <div id="cal">${cal()}</div><div id="day" aria-live="polite">${dayInfo()}</div>`;
  },
  gastos() {
    return `${top('Gastos', '<button class="link" data-a="go" data-v="resumen">Resumen</button>')}${pnav()}<input id="q" type="search" placeholder="Buscar en todos los meses" aria-label="Buscar" autocomplete="off" value="${esc(q)}">
    <div class="chips"><button data-a="fcat" data-id="" aria-pressed="${!fcat}">Todo</button>${S.cats.map(c => `<button data-a="fcat" data-id="${esc(c.id)}" aria-pressed="${fcat === c.id}">${esc(c.name)}</button>`).join('')}</div><div id="list">${list()}</div>`;
  },
  ahorro() {
    const all = sum(S.goals, g => Math.max(0, saved(g)));
    return `${top('Pockets', '<button class="link" data-a="goal">Nuevo</button>')}
    <p class="mute">Dinero que guardas aparte. No cuenta en lo que puedes gastar cada día.</p>
    <div class="hero"><span>Tienes guardado</span><b data-roll="pk">${eur0(all)}</b></div>
    ${S.goals.length ? `<div class="jars">${S.goals.map(g => {
      const s = saved(g);
      return `<button class="jar" data-a="put" data-id="${esc(g.id)}" style="--c:${g.color}"><span class="liq" ${lv('j' + g.id, full(g), 'j')}><svg class="wave" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10Q25 0 50 10T100 10T150 10T200 10T250 10T300 10T350 10T400 10V20H0Z"/></svg><svg class="wave" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10Q25 20 50 10T100 10T150 10T200 10T250 10T300 10T350 10T400 10V20H0Z"/></svg></span>
      <span class="jt"><span class="dot">${ico(g.icon)}</span>${g.target ? `<span>${Math.min(100, Math.max(0, Math.floor(s / g.target * 100)))} %</span>` : ''}</span><span class="jn">${esc(g.name)}</span><b class="${s < 0 ? 'bad' : ''}" data-roll="p${esc(g.id)}">${eur(s)}</b><span class="small">${g.target ? `de ${eur(g.target)}` : g.monthly ? `${eur(g.monthly)} por cobro` : 'sin objetivo'}</span></button>`;
    }).join('')}</div>` : '<p class="mute">Crea un pocket para apartar dinero: coche, viaje, pagar a alguien…</p>'}`;
  },
  resumen() {
    const p = move(off), pr = per(p.y, p.m - 1), t = today(), cur = off === 0;
    const cut = cur ? [addDays(pr.s, diff(p.s, t) + 1), pr.e].sort()[0] : pr.e;
    const tot = spentIn(p.s, p.e), before = spentIn(pr.s, cut), d = tot - before;
    const cs = S.cats.map(c => ({ c, s: spentIn(p.s, p.e, c.id), b: spentIn(pr.s, cut, c.id) })).filter(x => x.s).sort((a, b) => b.s - a.s);
    const ms = [-5, -4, -3, -2, -1, 0].map(i => { const o = off + i, x = move(o); return { o, x, s: spentIn(x.s, x.e) }; }), max = Math.max(1, ...ms.map(m => m.s));
    const fx = sum(S.fixed, f => f.amt), when = cur ? 'el mes pasado a estas alturas' : 'el mes anterior', on = cs.find(x => x.c.id === pick), txt = eur0(on ? on.s : tot);
    let acc = 0;
    return `<header><h1>Resumen</h1><button class="link" data-a="go" data-v="gastos">Volver</button></header>${pnav()}
    <div class="donut"><svg viewBox="0 0 200 200" role="img" aria-label="Reparto del gasto por categorías"><circle cx="100" cy="100" r="82"/>${cs.map(({ c, s }) => { const w = s / tot * 100, at = acc; acc += w; return `<circle cx="100" cy="100" r="82" pathLength="100" data-a="pick" data-id="${esc(c.id)}" style="stroke:${c.color};stroke-dasharray:${Math.max(.4, w - (cs.length > 1 ? .9 : 0)).toFixed(2)}px 200px;stroke-dashoffset:${-at}px"/>`; }).join('')}</svg>
    <div class="hero"><span>${on ? esc(on.c.name) : 'Has gastado'}</span><b data-roll="sum" style="font-size:${txt.length > 7 ? 36 : 46}px">${txt}</b><span class="small mute">${on ? `${Math.round(on.s / tot * 100)} % del total` : cs.length ? 'Toca un color' : 'Nada este mes'}</span></div></div>
    <p class="mid mute">${!before ? 'Aún no hay mes anterior con el que comparar.' : d ? `<b class="${d > 0 ? 'warn' : 'good'}">${eur0(Math.abs(d))} ${d > 0 ? 'más' : 'menos'}</b> que ${when}.` : `Igual que ${when}.`}</p>
    <section>${cs.map(({ c, s, b }) => `<div class="pk" data-id="${esc(c.id)}"><button class="row" data-a="pick" data-id="${esc(c.id)}"><span class="dot" style="--c:${c.color}">${ico(c.icon)}</span><span><span class="t">${esc(c.name)}</span><span class="small mute">${Math.round(s / tot * 100)} % del total</span></span><b>${eur(s)}</b></button><div class="more"><div><p>${!b ? before ? 'El mes anterior no gastaste nada en esto.' : 'Aún no hay con qué comparar.' : s === b ? `Igual que ${when}.` : `<b class="${s > b ? 'warn' : 'good'}">${eur0(Math.abs(s - b))} ${s > b ? 'más' : 'menos'}</b> que ${when}.`}</p><button class="link" data-a="see" data-id="${esc(c.id)}">Ver gastos</button></div></div></div>`).join('') || '<p class="mute">No hay gastos en este mes.</p>'}</section>
    <section><h2>Mes a mes</h2><div class="months">${ms.map((m, i) => `<button data-a="month" data-o="${m.o}" ${m.o === off ? 'aria-current="true"' : ''} aria-label="${pName(m.x)}: ${eur0(m.s)}" style="--i:${i}"><span>${m.s ? eur0(m.s) : ''}</span><i><u ${lv('m' + i, m.s / max, 'y')}></u></i><span>${fmt(m.x.s, { month: 'short' })}</span></button>`).join('')}</div></section>
    ${fx ? `<div class="box"><h2>Tus fijos: ${eur(fx)} al mes</h2><p class="mute">Son ${eur0(fx * 12)} al año. Revisa si los usas todos.</p><button class="btn sec" data-a="go" data-v="fijos">Ver gastos fijos</button></div>` : ''}`;
  },
  perfil() {
    const seg = (k, t, i) => `<button data-a="theme" data-t="${k}" aria-pressed="${pref.theme === k}">${ico(i)}${t}</button>`;
    return `<header><h1>Perfil</h1><button class="link" data-a="go" data-v="inicio">Listo</button></header>
    <div class="who">${face(true)}<div><h2>${user ? esc(user.name || 'Mi cuenta') : 'Sin cuenta'}</h2><p class="small mute">${user ? `${esc(user.email)}<br><span id="cloud" role="status">${esc(cloud)}</span>` : 'Entra para guardar tus datos en la nube y ver aquí tu foto.'}</p></div></div>
    ${user ? '' : '<button class="btn" data-a="login">Entrar con Google</button>'}
    <section><h2>Mi dinero</h2>
    ${item('banknote', 'Total', 'Lo que tienes ahora mismo', 'data-a="total"', S.base === null ? 'Sin poner' : eur(total()))}
    ${item('wallet', 'Nómina', `Sueles cobrar el día ${S.day}`, 'data-a="pay"', eur(S.income))}
    ${item('repeat', 'Gastos fijos', S.fixed.length ? `${S.fixed.length} al mes` : 'Aún no tienes ninguno', 'data-a="go" data-v="fijos"', S.fixed.length ? eur(sum(S.fixed, f => f.amt)) : '')}
    ${item('calendar-days', 'Más dinero algunos días', even() ? 'Ahora todos los días tocan igual' : 'Lo has cambiado a tu gusto', 'data-a="go" data-v="ritmo"')}
    ${item('tags', 'Categorías', 'Nombres, colores, iconos y límites', 'data-a="go" data-v="categorias"')}</section>
    <section><h2>Apariencia</h2><div class="seg3" role="group" aria-label="Modo">${seg('auto', 'Automático', 'smartphone')}${seg('light', 'Claro', 'sun')}${seg('dark', 'Oscuro', 'moon')}</div>
    <div class="acc" role="group" aria-label="Color de la app">${ACCENTS.map((a, i) => `<button data-a="accent" data-i="${i}" aria-pressed="${pref.accent === i}"><i style="background:${a[document.documentElement.dataset.theme === 'dark' ? 2 : 1]}"></i>${a[0]}</button>`).join('')}</div>
    <button class="row" data-a="hide" role="switch" aria-checked="${pref.hide}"><span class="dot" style="--c:var(--acc)">${ico(pref.hide ? 'eye-off' : 'eye')}</span><span><span class="t">Ocultar importes</span><span class="small mute">Para mirar la app con gente delante</span></span><span class="sw"></span></button></section>
    <section><h2>Datos y app</h2>
    ${user ? item('cloud', 'Sincronizar ahora', 'Se guarda solo, esto lo fuerza', 'data-a="sync"') : ''}
    ${item('archive', 'Copias y Excel', 'Guardar, restaurar o exportar', 'data-a="go" data-v="copias"')}
    ${item('refresh-cw', 'Buscar actualizaciones', `Tienes la versión ${VERSION}`, 'data-a="update"')}
    ${item('info', 'Cómo funciona', 'La app explicada en cuatro pasos', 'data-a="guide"')}
    ${item('shield-check', 'Sobre la app', 'Versión y dónde están tus datos', 'data-a="go" data-v="sobre"')}</section>
    ${user ? '<button class="btn sec" style="margin-top:28px" data-a="logout">Cerrar sesión</button>' : ''}`;
  },
  fijos() {
    const n = sum(S.fixed, f => f.amt);
    return `${back('Gastos fijos', '<button class="link" data-a="fixed">Añadir</button>')}${n ? `<p class="mute">${eur(n)} al mes, ${eur0(n * 12)} al año.</p>` : ''}${[...S.fixed].sort((a, b) => a.day - b.day).map(f => `<button class="row" data-a="fixed" data-id="${esc(f.id)}"><span class="dot" style="--c:${cat(f.cat).color}">${ico(cat(f.cat).icon)}</span><span><span class="t">${esc(f.name)}</span><span class="small mute">Día ${f.day} de cada mes</span></span><b>${eur2(f.amt)}</b></button>`).join('') || '<p class="mute">Suscripciones, alquiler, abono transporte… Se apuntan solos cada mes.</p>'}`;
  },
  categorias() {
    const p = perOf(today());
    return `${back('Categorías', '<button class="link" data-a="cat">Añadir</button>')}<p class="mute">Toca una para cambiarla o ponerle un límite al mes. Te avisa cuando llegas al 80 %.</p>${S.cats.map(c => { const s = spentIn(p.s, p.e, c.id); return `<button class="row" data-a="cat" data-id="${esc(c.id)}"><span class="dot" style="--c:${c.color}">${ico(c.icon)}</span><span><span class="t">${esc(c.name)}</span><span class="small ${c.limit && s > c.limit ? 'bad' : 'mute'}">${c.limit ? `${eur(s)} de ${eur(c.limit)} este mes` : 'Sin límite'}</span></span>${ico('chevron-right')}</button>`; }).join('')}`;
  },
  ritmo: () => `${back('Días')}<p class="mute">Si gastas más los fines de semana, dales más dinero. Los demás días bajan un poco.</p>${rhythm()}`,
  copias: () => `${back('Copias')}<p class="mute" style="margin-bottom:18px">${user ? 'Tus datos ya se guardan en la nube. Esto es una copia extra en Archivos.' : 'Tus datos solo están en este móvil. Si borras la app, se pierden.'} ${S.backup ? `Última copia: ${fmt(S.backup, { day: 'numeric', month: 'long', year: 'numeric' })}.` : 'Todavía no has hecho ninguna.'}</p>
    <button class="btn" data-a="backup">Guardar copia de seguridad</button><button class="btn sec" data-a="restore">Restaurar una copia</button><button class="btn sec" data-a="csv">Exportar para Excel</button>`,
  sobre: () => `${back('Sobre la app')}<div class="who"><img class="logo" src="icono-180.png" alt=""><div><h2>Mis gastos</h2><p class="small mute">Versión ${VERSION}</p></div></div>
    <section><h2>Dónde están tus datos</h2><p class="mute">En este móvil y, si has entrado con Google, también en tu proyecto de Firebase. La app no tiene anuncios ni mide lo que haces.</p></section>
    <section><h2>Hecha con</h2><p class="mute">Iconos de Lucide y conexión de Firebase.</p></section>`
};
/* ---------- De dónde sale la cifra ---------- */
const even = () => S.week.every(w => w === S.week[0]);
const strip = c => `<button class="how" data-a="how" aria-label="Ver de dónde sale"><span><b>${eur0(floor(c.left + c.now))}</b>libres</span><i>${even() ? '÷' : '·'}</i><span><b>${c.days}</b>${c.days > 1 ? 'días hasta cobrar' : 'día hasta cobrar'}</span><i>${even() ? '=' : '·'}</i><span><b>${eur0(floor(c.hoy + c.now))}</b>${even() ? 'cada día' : 'para hoy'}</span></button><button class="link why" data-a="how">¿De dónde sale?</button>`;
function howSheet() {
  const c = calc(), f = c.left + c.now, l = (a, b, k = '') => `<div class="ln ${k}"><span>${a}</span><b>${b}</b></div>`;
  sheet(`<div class="head"><h2>De dónde sale tu cifra</h2><button type="button" class="link" data-a="close">Cerrar</button></div>
  ${l(c.now ? 'Tenías antes de gastar hoy' : 'Tienes en total', eur(c.all + c.now))}
  ${c.kept ? l('Guardado en tus pockets', '− ' + eur(c.kept)) : ''}${c.coming ? l('Gastos fijos que faltan por pagar', '− ' + eur(c.coming)) : ''}${c.agenda ? l('Planes de tu agenda', '− ' + eur(c.agenda)) : ''}
  ${l('Libre para gastar', eur(f), 'tot')}
  ${f > 0 ? `${l(`Repartido entre los días hasta el ${fmt(c.end, { day: 'numeric', month: 'long' })}`, `÷ ${c.days}`)}${even() ? '' : l('De media, cada día', eur0(floor(f / c.days)))}${l(even() ? 'Te toca cada día' : 'Hoy te toca', eur0(floor(c.hoy + c.now)), 'tot')}${c.now ? l('Ya has gastado hoy', '− ' + eur(c.now)) + l(c.hoy < 0 ? 'Hoy te has pasado' : 'Te quedan hoy', eur0(floor(Math.abs(c.hoy))), 'tot') : ''}` : '<p class="bad" style="margin-top:12px">No queda nada para repartir. Saca dinero de un pocket o quita algún plan.</p>'}
  ${f > 0 && !even() ? '<p class="mute" style="margin-top:14px">No todos los días tocan lo mismo, porque has dado más dinero a unos que a otros.</p><button type="button" class="btn sec" style="margin-top:10px" data-a="same">Repartir igual todos los días</button>' : ''}
  ${c.left > 0 && c.days > 1 ? `<div class="box"><h2>¿Y si hoy no gasto más?</h2><p class="mute">Lo que sobra no se pierde: se reparte entre los días que quedan. Mañana ${even() ? `te tocarían ${eur(Math.floor(c.left / (c.days - 1)))}` : 'te tocaría un poco más'}. Si te pasas, te tocará un poco menos.</p></div>` : ''}
  <button type="button" class="btn sec" style="margin-top:14px" data-a="total">Corregir mi dinero total</button>`, () => dlg.close(), { same: () => { S.week = [1, 1, 1, 1, 1, 1, 1]; save(); draw(); howSheet(); } });
}
function guideSheet() {
  const st = [['banknote', 'Le dices cuánto tienes', 'Todo: cuenta, efectivo y ahorros.'], ['piggy-bank', 'Aparta lo que no debes tocar', 'Lo de tus pockets, los pagos fijos que faltan y los planes de tu agenda.'], ['calendar-days', 'Reparte el resto', 'Lo divide entre los días que quedan hasta que cobres. Eso es lo que puedes gastar hoy.'], ['plus', 'Tú apuntas lo que gastas', 'Con el botón +. Cada mañana se vuelve a repartir lo que quede.']];
  sheet(`<div class="head"><h2>Cómo funciona</h2><button type="button" class="link" data-a="close">Cerrar</button></div>${st.map(([i, a, b]) => `<div class="stp"><span class="dot" style="--c:var(--acc)">${ico(i)}</span><p><b>${a}</b><br><span class="mute">${b}</span></p></div>`).join('')}<button class="btn">Entendido</button><button type="button" class="btn sec" data-a="how">Ver mi cálculo</button>`, () => dlg.close());
}

/* ---------- Calendario ---------- */
let cm = 0, sel = '', pick = '';
const first = n => { const [y, m] = parts(today()); return iso(y, m + n, 1); };
const spentOn = d => sum(S.tx.filter(t => !t.inc && t.date === d), t => t.amt);
function cal() {
  const c = calc(), t = today(), f = first(cm), [y, m] = parts(f), last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(), lead = (new Date(utc(f)).getUTCDay() + 6) % 7;
  // a final de mes enseña también los primeros días del siguiente, que son los que importan
  const n = cm === 0 && last - parts(t)[2] < 10 ? Math.ceil((lead + last) / 7) * 7 - lead + 7 : last, end = iso(y, m, n);
  const pl = {}, fx = new Set(), sp = {}, tm = addDays(t, 1);
  for (const x of S.plan) for (const d of planned(x, end)) (pl[d] ||= []).push(cat(x.cat).color);
  for (const x of S.fixed) for (const d of due(x, tm > f ? tm : f, end)) fx.add(d);
  for (const x of S.tx) if (!x.inc && x.date >= f && x.date <= end) sp[x.date] = (sp[x.date] || 0) + x.amt;
  const val = d => d === t ? Math.max(0, c.hoy) : c.on(d);
  return `<div class="pnav"><button class="icon" data-a="mon" data-n="-1" aria-label="Mes anterior">${ico('chevron-left')}</button><b>${fmt(f, { month: 'long', year: 'numeric' })}</b><button class="icon" data-a="mon" data-n="1" aria-label="Mes siguiente">${ico('chevron-right')}</button></div>
  <div class="dow" aria-hidden="true">${[...'LMXJVSD'].map(x => `<span>${x}</span>`).join('')}</div>
  <div class="grid"><i class="mk"></i>${Array.from({ length: n }, (_, i) => {
    const d = iso(y, m, i + 1), past = d < t, live = !past && d < c.end, pay = d === c.end;
    const txt = past ? sp[d] ? '−' + eur0(sp[d]) : '' : live ? eur0(floor(val(d))) : pay ? 'Cobras' : '';
    return `<button class="cd ${past ? 'past' : ''} ${d === t ? 'now' : ''} ${pay ? 'pay' : ''} ${live ? 'live' : ''}" data-a="day" data-d="${d}" aria-pressed="${d === sel}" aria-label="${fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })}${txt ? ': ' + (past ? 'gastaste ' : live ? 'puedes gastar ' : '') + txt.replace('−', '') : ''}${pl[d] ? ', con planes' : ''}" ${i ? '' : `style="grid-column-start:${lead + 1}"`}><b>${i < last ? i + 1 : i === last ? `1 ${fmt(d, { month: 'short' })}` : i - last + 1}</b><span>${txt}</span><em>${(pl[d] || []).slice(0, 3).map(k => `<u style="background:${k}"></u>`).join('')}${fx.has(d) ? '<u></u>' : ''}</em></button>`;
  }).join('')}</div>
  <p class="key"><span><b class="good">12 €</b> puedes gastar</span><span><b>−12 €</b> gastaste</span><span><i class="k2"></i>plan</span><span><i class="k3"></i>gasto fijo</span></p>`;
}
function dayInfo() {
  const c = calc(), t = today(), d = sel, past = d < t, live = !past && d < c.end, v = d === t ? Math.max(0, c.hoy) : live ? c.on(d) : 0;
  const ps = past ? [] : S.plan.flatMap(x => planned(x, d).filter(y => y === d).map(() => x)), fs = past || d === t ? [] : S.fixed.filter(f => due(f, d, d).length), tx = d <= t ? byDate(S.tx.filter(x => x.date === d)) : [], sp = spentOn(d);
  const big = past ? eur(sp) : live ? eur0(floor(v)) : '';
  const line = past ? (sp ? 'gastaste este día' : 'No gastaste nada este día.') : live ? (d === t ? 'puedes gastar hoy' : 'podrás gastar') : d === c.end ? 'Este día te toca cobrar.' : 'Se calcula cuando apuntes el próximo cobro.';
  const extra = sum(ps, x => x.amt);
  return `<div class="card"><h2>${dayName(d)}</h2><p class="say">${big && !(past && !sp) ? `<b>${big}</b> ` : ''}<span class="mute">${line}</span></p>${live && extra ? `<p class="small mute">Aparte, ya hay ${eur(extra)} guardados para tus planes.</p>` : ''}
  ${d === t ? ps.map(x => planBox({ x, date: d })).join('') : ps.map(x => `<button class="row" data-a="plan" data-id="${esc(x.id)}"><span class="dot" style="--c:${cat(x.cat).color}">${ico(cat(x.cat).icon)}</span><span><span class="t">${esc(x.name)}</span><span class="small mute">Plan${x.rep ? ' · cada semana' : ''}</span></span><b>${eur2(x.amt)}</b></button>`).join('')}
  ${fs.map(f => `<button class="row" data-a="fixed" data-id="${esc(f.id)}"><span class="dot" style="--c:${cat(f.cat).color}">${ico(cat(f.cat).icon)}</span><span><span class="t">${esc(f.name)}</span><span class="small mute">Gasto fijo</span></span><b>${eur2(f.amt)}</b></button>`).join('')}${tx.map(row).join('')}
  ${past ? '' : `<button class="btn sec" data-a="plan" data-d="${d}">Añadir un plan este día</button>`}</div>`;
}
function mark(slide) { // el marco del día elegido viaja de una casilla a otra
  const m = $('.mk'); if (!m) return; const e = document.querySelector(`.cd[data-d="${sel}"]`); m.style.opacity = e ? 1 : 0; if (!e) return;
  if (!slide) m.style.transition = 'none';
  m.style.width = e.offsetWidth + 'px'; m.style.height = e.offsetHeight + 'px'; m.style.transform = `translate(${e.offsetLeft}px,${e.offsetTop}px)`;
  if (!slide) { m.offsetWidth; m.style.transition = ''; }
}
function chooseDay(d) {
  if (d === sel) return; const x = d > sel ? 1 : -1; sel = d;
  document.querySelectorAll('.cd').forEach(b => b.setAttribute('aria-pressed', b.dataset.d === d)); mark(true);
  $('#day').innerHTML = dayInfo(); go($('#day').firstElementChild, [{ transform: `translateX(${x * 28}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300 });
}
function month(n) {
  cm += n; $('#cal').innerHTML = cal(); after(); mark();
  go($('.grid'), [{ transform: `translateX(${n * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300 });
}
/* Rosco del resumen: al tocar un trozo, el centro cuenta lo suyo */
function applyPick() {
  document.querySelectorAll('.donut circle[data-id]').forEach(e => e.classList.toggle('dim', !!pick && e.dataset.id !== pick));
  document.querySelectorAll('.pk').forEach(e => { const on = e.dataset.id === pick; e.classList.toggle('on', on); e.firstElementChild.setAttribute('aria-expanded', on); e.lastElementChild.inert = !on; });
}

function list() {
  const p = move(off), s = norm(q), a = byDate(S.tx.filter(t => (s ? norm(`${t.note} ${t.inc ? 'ingreso' : cat(t.cat).name}`).includes(s) : inP(p, t.date)) && (!fcat || t.cat === fcat)));
  if (!a.length) return `<p class="mute" style="margin-top:28px">${s ? 'No encuentro nada con eso.' : 'No hay gastos aquí.'}</p>`;
  const show = a.slice(0, 400); let day = '', h = `<p class="mute" style="margin-top:18px">Total gastado: <b style="color:var(--ink)">${eur(sum(a.filter(t => !t.inc), t => t.amt))}</b></p>${s ? '' : daily(p, a)}`;
  for (const t of show) { if (t.date !== day) { day = t.date; h += `<div class="day" data-day="${day}"><span>${dayName(day)}${s ? ' ' + day.slice(0, 4) : ''}</span><span>${eur(sum(a.filter(x => x.date === day && !x.inc), x => x.amt))}</span></div>`; } h += row(t); }
  return h + (a.length > 400 ? '<p class="mute">Se muestran los 400 más recientes. Afina la búsqueda para ver otros.</p>' : '');
}
function daily(p, a) { // una barra por día; al tocarla, baja hasta ese día
  const ds = Array.from({ length: diff(p.s, p.e) }, (_, i) => addDays(p.s, i)), v = ds.map(d => sum(a.filter(t => !t.inc && t.date === d), t => t.amt)), m = Math.max(1, ...v), f = d => fmt(d, { day: 'numeric', month: 'short' });
  return `<div class="days">${ds.map((d, i) => `<button class="${v[i] ? 'has' : ''}" ${v[i] ? `data-a="jump" data-d="${d}" aria-label="${f(d)}: ${eur(v[i])}"` : 'tabindex="-1" aria-hidden="true"'} style="--i:${i}"><i><u ${lv('d' + i, v[i] / m, 'y')}></u></i></button>`).join('')}</div><div class="axis"><span>${f(ds[0])}</span><span>${f(ds[ds.length - 1])}</span></div>`;
}
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent);
function welcome() {
  if (ios && !standalone && !skip) return `<header><h1>Primero, instálala</h1></header><p>Así tendrás su icono y funcionará sin internet.</p><ol class="steps"><li>Toca el botón <b>Compartir</b> de Safari (puede estar dentro del menú <b>···</b>).</li><li>Elige <b>Añadir a pantalla de inicio</b>.</li><li>Abre <b>Mis gastos</b> desde su icono.</li></ol><p class="mute">Hazlo antes de apuntar nada: lo que guardes aquí en Safari no pasa a la app instalada.</p><button class="btn sec" style="margin-top:22px" data-a="skip">Seguir en Safari</button>`;
  return `<header><h1>Vamos a prepararla</h1></header><div class="prog" aria-hidden="true"><i></i><i></i><i></i></div><form id="start" novalidate>
  <div class="st"><h2>¿Cuánto dinero tienes ahora?</h2><p class="mute">Suma lo de tus cuentas, el efectivo y los ahorros. A ojo vale.</p><label>Total<input id="w-tot" inputmode="decimal" placeholder="0,00" autocomplete="off"></label></div>
  <div class="st" hidden><h2>¿Hay una parte que no quieres tocar?</h2><p class="mute">La app la guarda aparte y no la cuenta para gastar.</p><label>No tocar<input id="w-base" inputmode="decimal" placeholder="0,00" autocomplete="off"><em>Si no hay, déjalo vacío.</em></label></div>
  <div class="st" hidden><h2>¿Cuándo cobras?</h2><p class="mute">Lo que te quede se reparte entre los días que faltan hasta ese día.</p><div class="cols"><label>Día del mes<input id="w-day" inputmode="numeric" placeholder="1 a 31" autocomplete="off"></label><label>Cuánto, más o menos<input id="w-inc" inputmode="decimal" placeholder="0,00" autocomplete="off"></label></div><label>¿Cuánto quieres guardar cada vez que cobres?<input id="w-sav" inputmode="decimal" placeholder="Opcional" autocomplete="off"></label></div>
  <button class="btn" id="w-go">Siguiente</button></form>${user ? `<p class="mute" style="margin-top:14px">${esc(user.email)}<br><span id="cloud">${esc(cloud)}</span></p>` : '<button class="btn sec" style="margin-top:10px" data-a="login">Recuperar mis datos con Google</button>'}${broken ? '<button class="btn sec" style="margin-top:10px" data-a="restore">Restaurar una copia</button><p class="bad">No he podido leer los datos guardados.</p>' : '<button class="btn sec" style="margin-top:10px" data-a="restore">Ya tengo una copia</button>'}`;
}
function draw(top) {
  if (S.ready) runFixed();
  $('#nav').hidden = !S.ready;
  $('#app').innerHTML = S.ready ? V[view]() : welcome();
  tabs();
  if (top) scrollTo(0, 0);
  after(); mark(); applyPick();
}
function tabs() { // la barra no se redibuja: así la pastilla viaja de una pestaña a otra
  const n = $('#nav'); if (!S.ready) return;
  if (!n.firstChild) n.innerHTML = `<div><i class="pill"></i>${[['inicio', 'Inicio', 'house'], ['gastos', 'Gastos', 'list'], 0, ['agenda', 'Agenda', 'calendar-days'], ['ahorro', 'Pockets', 'piggy-bank']].map(x => x ? `<button data-a="go" data-v="${x[0]}">${ico(x[2])}${x[1]}</button>` : `<button class="add" data-a="tx" aria-label="Apuntar gasto">${ico('plus')}</button>`).join('')}</div>`;
  const cur = view === 'resumen' ? 'gastos' : view; let at = null;
  n.querySelectorAll('[data-v]').forEach(b => { if (b.dataset.v === cur) { b.setAttribute('aria-current', 'page'); at = b; } else b.removeAttribute('aria-current'); });
  const l = $('.pill'); l.style.opacity = at ? 1 : 0; if (at) l.style.transform = `translateX(${at.offsetLeft + at.offsetWidth / 2 - 28}px)`;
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
const shut = dlg.close.bind(dlg);
dlg.close = () => { // la hoja real se cierra ya; lo que se ve bajar es una copia que no estorba
  if (dlg.open && !calm.matches && dlg.animate) {
    const g = dlg.cloneNode(true), v = document.createElement('div'), y = dlg.style.transform || 'none', top = dlg.scrollTop, src = dlg.querySelectorAll('input,select');
    g.removeAttribute('id'); g.className = 'ghost'; g.inert = true; g.setAttribute('aria-hidden', 'true'); g.style.transform = ''; v.className = 'veil';
    g.querySelectorAll('input,select').forEach((e, i) => { e.value = src[i].value; e.checked = src[i].checked; }); g.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    document.body.append(v, g); g.scrollTop = top;
    v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, fill: 'forwards' }).onfinish = () => v.remove();
    g.animate([{ transform: y }, { transform: 'translateY(105%)' }], { duration: 340, easing: 'cubic-bezier(.4,0,.7,.4)', fill: 'forwards' }).onfinish = () => g.remove();
  }
  dlg.style.transform = ''; shut();
};
let drag = null;
dlg.addEventListener('touchstart', e => { const t = e.touches[0]; drag = dlg.scrollTop <= 0 && !e.target.closest('input,select') ? { x: t.clientX, y: t.clientY, at: e.timeStamp, d: 0 } : null; }, { passive: true });
dlg.addEventListener('touchmove', e => {
  if (!drag) return; const t = e.touches[0], d = t.clientY - drag.y;
  if (!drag.on) { if (d < 0 || Math.abs(t.clientX - drag.x) > Math.abs(d) + 4) { drag = null; return; } if (d < 8) return; drag.on = true; }
  e.preventDefault(); drag.d = Math.max(0, d - 8); drag.t = e.timeStamp; dlg.style.transform = `translateY(${drag.d}px)`;
}, { passive: false });
const drop = e => {
  const g = drag; drag = null; if (!g?.on) return;
  if (e.type === 'touchend' && (g.d > 130 || g.d > 30 && g.d / Math.max(1, g.t - g.at) > .55)) return dlg.close();
  dlg.style.transform = ''; go(dlg, [{ transform: `translateY(${g.d}px)` }, { transform: 'none' }], { duration: 550 });
};
dlg.addEventListener('touchend', drop); dlg.addEventListener('touchcancel', drop);
function sheet(html, submit, a = {}) {
  acts = a; dlg.oninput = null; dlg.innerHTML = `<form novalidate>${html}</form>`;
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

function txSheet(id, pre) {
  const t = S.tx.find(x => x.id === id);
  const o = t || pre || {}; let raw = plain(o.amt), c = o.cat || '', inc = !!o.inc, fresh = !!pre;
  const paint = () => {
    const n = `${raw || '0'} €`, m = $('#amt'), was = m.dataset.t; m.dataset.t = n;
    if (was !== n) { m.innerHTML = [...n].map(x => `<span>${x}</span>`).join(''); if (was && n.length >= was.length) go(m.children[Math.max(0, raw.length - 1)], [{ transform: 'translateY(.45em) scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380 }); }
    dlg.querySelectorAll('.cats button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === c));
    dlg.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.v === '1') === inc));
    dlg.querySelector('.cats').hidden = inc; dlg.querySelector('.cats').style.display = inc ? 'none' : ''; if ($('#from')) $('#from').style.display = inc ? 'none' : '';
    $('#ok').disabled = !(cents(raw) > 0) || (!inc && !c);
    $('#ok').textContent = t ? 'Guardar cambios' : inc ? 'Apuntar ingreso' : c || !cents(raw) ? 'Apuntar gasto' : 'Elige una categoría';
  };
  sheet(`<div class="fast"><div class="head"><div class="seg"><button type="button" data-a="seg" data-v="0">Gasto</button><button type="button" data-a="seg" data-v="1">Ingreso</button></div><button type="button" class="link" data-a="close">Cancelar</button></div>
  <div class="amt" id="amt" aria-live="polite"></div>
  <div class="cats">${S.cats.map(k => `<button type="button" data-a="pick" data-id="${esc(k.id)}"><span class="dot" style="--c:${k.color}">${ico(k.icon)}</span><span>${esc(k.name)}</span></button>`).join('')}</div>
  <div class="cols"><input id="note" maxlength="80" placeholder="Nota (opcional)" aria-label="Nota" autocomplete="off" value="${esc(o.note)}"><input id="date" type="date" aria-label="Fecha" max="${today()}" value="${o.date || today()}"></div>
  ${S.goals.length ? `<select id="from" aria-label="De dónde sale"><option value="">Lo pago con mi dinero del día</option>${S.goals.map(g => `<option value="${esc(g.id)}" ${g.id === o.pid ? 'selected' : ''}>Lo pago con el pocket ${esc(g.name)} (${eur(saved(g))})</option>`).join('')}</select>` : ''}
  <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, ',', 0, 'x'].map(k => `<button type="button" data-a="key" data-k="${k}" aria-label="${k === 'x' ? 'Borrar cifra' : k === ',' ? 'Coma' : k}">${k === 'x' ? ico('delete') : k}</button>`).join('')}</div></div>
  <button class="btn" id="ok" style="margin-top:8px"></button>${t ? '<button type="button" class="btn del" data-a="rm">Borrar</button>' : ''}`, () => {
    const amt = cents(raw), date = val('date');
    if (!(amt > 0) || (!inc && !c)) return;
    if (!date || date > today()) return toast('Pon una fecha de hoy o anterior.');
    const p = perOf(date), k = !inc && cat(c), b = k ? spentIn(p.s, p.e, c) : 0;
    const n = { id: t?.id || uid(), date, amt, cat: inc ? '' : c, note: val('note'), ...(inc && { inc: true }), ...(o.fid && !inc && { fid: o.fid }), ...(!inc && $('#from')?.value && { pid: val('from') }), ...(o.pl && !inc && { pl: o.pl }), ...(o.pay && inc && { pay: true }) };
    if (t) S.tx[S.tx.indexOf(t)] = n; else S.tx.push(n);
    const s = k ? spentIn(p.s, p.e, c) : 0;
    done(k && k.limit && s > b && p.s === perOf(today()).s && s >= k.limit * .8 ? (s > k.limit ? `Te has pasado ${eur(s - k.limit)} en ${k.name}.` : `Te quedan ${eur(k.limit - s)} en ${k.name}.`) : t ? 'Cambios guardados.' : inc ? 'Ingreso apuntado.' : 'Gasto apuntado.');
  }, {
    seg: e => { inc = e.v === '1'; paint(); }, pick: e => { c = e.id; paint(); },
    key: e => {
      const k = e.k; if (fresh) { fresh = false; if (k !== 'x') raw = ''; }
      if (k === 'x') raw = raw.slice(0, -1);
      else if (k === ',') { if (!raw.includes(',')) raw = (raw || '0') + ','; }
      else if (raw.includes(',') ? raw.split(',')[1].length < 2 : raw.length < 6) raw = raw === '0' ? k : raw + k;
      paint();
    },
    rm: () => undoable('Borrado.', () => { S.tx = S.tx.filter(x => x !== t); if (t.pay) for (const g of S.goals) g.moves = g.moves.filter(m => m.tid !== t.id); })
  });
  paint();
}
function fixedSheet(id) {
  const f = S.fixed.find(x => x.id === id);
  sheet(`${title(f ? 'Gasto fijo' : 'Nuevo gasto fijo')}<label>Nombre<input id="f-name" maxlength="80" placeholder="Netflix, alquiler, abono…" autocomplete="off" value="${esc(f?.name)}"></label>
  <div class="cols"><label>Importe al mes<input id="f-amt" inputmode="decimal" placeholder="0,00" autocomplete="off" value="${f ? plain(f.amt) : ''}"></label><label>Día de cobro<input id="f-day" inputmode="numeric" placeholder="1 a 31" autocomplete="off" value="${f ? f.day : ''}"></label></div>
  <label>Categoría<select id="f-cat">${catOpts(f ? f.cat : 'subs')}</select></label>
  <p class="small mute" style="margin-top:14px">${f ? 'Los cambios valen desde el próximo cobro.' : 'Si ya te lo han cobrado este mes, se apunta ahora y se resta de tu dinero.'}</p><button class="btn">Guardar</button>${f ? '<button type="button" class="btn del" data-a="rm">Quitar gasto fijo</button>' : ''}`, () => {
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
    rm: () => undoable('Borrada. Sus gastos pasan a Otros.', () => { for (const x of [...S.tx, ...S.fixed, ...S.plan]) if (x.cat === c.id) x.cat = 'otros'; S.cats = S.cats.filter(x => x !== c); if (fcat === c.id) fcat = ''; })
  });
  paint();
}
function goalSheet(id) {
  const g = pocket(id); let ic = g?.icon || 'piggy-bank', co = g?.color || COLORS[(S.goals.length * 3 + 1) % COLORS.length];
  const paint = () => dlg.querySelectorAll('.icons button').forEach(b => b.setAttribute('aria-pressed', b.dataset.i ? b.dataset.i === ic : b.dataset.c === co));
  sheet(`${title(g ? 'Editar pocket' : 'Nuevo pocket')}<label>Nombre<input id="g-name" maxlength="40" placeholder="Coche, pagar a mamá…" autocomplete="off" value="${esc(g?.name)}"></label>
  <div class="cols"><label>En cada cobro<input id="g-mon" inputmode="decimal" placeholder="Opcional" autocomplete="off" value="${g ? plain(g.monthly) : ''}"></label><label>Objetivo<input id="g-tar" inputmode="decimal" placeholder="Opcional" autocomplete="off" value="${g ? plain(g.target) : ''}"></label></div>
  ${g ? '' : '<label>¿Cuánto metes ahora?<input id="g-base" inputmode="decimal" placeholder="Opcional" autocomplete="off"><em>Sale de tu dinero libre.</em></label>'}
  <label>Color</label><div class="icons">${COLORS.map((k, i) => `<button type="button" data-a="col" data-c="${k}" aria-label="Color ${i + 1}"><i style="background:${k}"></i></button>`).join('')}</div>
  <label>Icono</label><div class="icons">${CATICONS.map((k, i) => `<button type="button" data-a="ic" data-i="${k}" aria-label="Icono ${i + 1}">${ico(k)}</button>`).join('')}</div>
  <button class="btn">Guardar</button>${g ? '<button type="button" class="btn del" data-a="rm">Borrar pocket</button>' : ''}`, () => {
    const name = val('g-name'); if (!name) { toast('Ponle un nombre.'); return $('#g-name').focus(); }
    const monthly = money('g-mon'); if (monthly === null) return;
    const target = money('g-tar'); if (target === null) return;
    const base = g ? 0 : money('g-base'); if (base === null) return;
    const n = { name, target, monthly, icon: ic, color: co };
    if (g) Object.assign(g, n); else S.goals.push({ id: uid(), ...n, base: 0, moves: base ? [{ date: today(), amt: base }] : [] });
    done('Pocket guardado.');
  }, { col: e => { co = e.c; paint(); }, ic: e => { ic = e.i; paint(); }, rm: () => undoable('Borrado. Su dinero vuelve a estar libre.', () => S.goals = S.goals.filter(x => x !== g)) });
  paint();
}
const prime = () => S.goals.forEach(g => { levels['j' + g.id] = Math.min(1, Math.max(0, full(g))).toFixed(4); rolls['p' + g.id] = eur(saved(g)); }); // de dónde sale cada nivel
function putSheet(id) {
  const g = pocket(id), s = saved(g), [y, m] = parts(today()), n = g.target && g.monthly && s < g.target ? Math.ceil((g.target - s) / g.monthly) : 0;
  const move = k => { const c = money('p-amt', 1); if (c === null) return; if (k < 0 && c > saved(g)) return toast(`Solo hay ${eur(Math.max(0, saved(g)))}.`); prime(); flash = { [id]: k * c }; undoable(k > 0 ? `${eur(c)} más en ${g.name}.` : `${eur(c)} vuelven a tu dinero libre.`, () => pocket(id).moves.push({ date: today(), amt: k * c })); };
  sheet(`<div class="head"><button type="button" class="link" data-a="goal" data-id="${esc(id)}">Editar</button><button type="button" class="link" data-a="close">Cerrar</button></div>
  <div class="who"><span class="dot" style="--c:${g.color};width:60px;height:60px;border-radius:20px">${ico(g.icon)}</span><div><h2>${esc(g.name)}</h2><p class="say"><b>${eur(s)}</b>${g.target ? ` <span class="mute">de ${eur(g.target)}</span>` : ''}</p></div></div>
  <p class="mute">${g.target && s >= g.target ? 'Completo.' : `${g.monthly ? `Recibe ${eur(g.monthly)} en cada cobro.` : 'Sin cantidad fija en cada cobro.'}${n && n <= 600 ? ` Lo completas en ${fmt(iso(y, m + n, 1), { month: 'long', year: 'numeric' })}.` : ''}`}</p>
  <label>Mover dinero<input id="p-amt" inputmode="decimal" autocomplete="off" placeholder="0,00"><em>Entre este pocket y tu dinero libre.</em></label>
  <div class="cols"><button class="btn">Meter</button><button type="button" class="btn sec" data-a="out">Sacar</button></div><button type="button" class="btn sec" style="margin-top:12px" data-a="use" data-id="${esc(id)}">Pagar algo con este pocket</button>`, () => move(1), { out: () => move(-1) });
}
function totalSheet() {
  sheet(`${title('Mi dinero')}<p class="mute">Suma lo que tienes en cuentas, en efectivo y en ahorros. Desde aquí, cada gasto y cada cobro lo actualizan solo. Si se descuadra, vuelve y corrígelo.</p><label>Total ahora mismo<input id="t-amt" inputmode="decimal" autocomplete="off" placeholder="0,00" value="${S.base === null || total() < 0 ? '' : plain(total())}"></label>${S.goals.length ? `<p class="small mute" style="margin-top:12px">Incluye lo de tus pockets: ${eur(sum(S.goals, g => Math.max(0, saved(g))))}.</p>` : ''}<button class="btn">Guardar</button>`, () => {
    if (!val('t-amt')) { toast('Pon un importe.'); return $('#t-amt').focus(); }
    const c = money('t-amt'); if (c === null) return; if (S.base === null) S.base = 0; S.base += c - total(); if (!S.next) S.next = perOf(today()).e; done('Total actualizado.');
  });
}
// Cobro con reparto. Con split = true reparte dinero que ya está en el total.
function paidSheet(split) {
  const t = today(); let extra = 0;
  sheet(`${title(split ? 'Repartir mi dinero' : 'He cobrado')}
  ${split ? '' : `<label>¿Cuánto has cobrado exactamente?<input id="h-amt" class="xl" inputmode="decimal" autocomplete="off" placeholder="${plain(S.income) || '0,00'}"></label>
  <div class="cols"><label>Día del cobro<input id="h-date" type="date" max="${t}" value="${t}"></label><label>Próximo cobro<input id="h-next" type="date" min="${addDays(t, 1)}" value="${payAfter(t)}"></label></div>`}
  <div class="head" style="margin-top:18px"><h2>¿A qué pockets va?</h2><button type="button" class="link" data-a="more">Nuevo</button></div>
  <div id="h-rows">${S.goals.map((g, i) => `<div class="sp"><span class="dot" style="--c:${g.color}">${ico(g.icon)}</span><span>${esc(g.name)}</span><input id="h-${i}" data-g="${esc(g.id)}" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Euros para ${esc(g.name)}" value="${plain(want(g))}"></div>`).join('')}</div>
  <div class="box" id="h-sum" aria-live="polite"></div>
  <label class="ck"><input type="checkbox" id="h-keep" checked> Recordar este reparto para el próximo cobro</label>
  <button class="btn">${split ? 'Repartir' : 'Apuntar cobro'}</button>`, () => {
    const amt = split ? 0 : money('h-amt', 1); if (amt === null) return;
    const date = split ? t : val('h-date'), next = split ? S.next : val('h-next');
    if (!date || date > t) return toast('Revisa el día del cobro.');
    if (!split && !(next > t)) return toast('El próximo cobro tiene que ser más adelante.');
    const rows = [];
    for (const i of dlg.querySelectorAll('[data-g]')) {
      const c = money(i.id); if (c === null) return;
      const nm = i.dataset.g ? '' : val(i.id + 'n');
      if (!i.dataset.g && c && !nm) { toast('Ponle nombre al pocket nuevo.'); return $('#' + i.id + 'n').focus(); }
      if (i.dataset.g || nm) rows.push({ id: i.dataset.g, nm, c });
    }
    const spare = total() + amt - sum(S.goals, g => Math.max(0, saved(g))), all = sum(rows, x => x.c);
    if (all > spare) return toast(`Has repartido ${eur(all - spare)} más de lo que tienes.`);
    const keep = $('#h-keep').checked; prime(); flash = Object.fromEntries(rows.filter(x => x.id && x.c).map(x => [x.id, x.c]));
    undoable(split ? 'Repartido.' : `Cobro de ${eur(amt)} apuntado.`, () => {
      const tid = uid();
      if (!split) { S.tx.push({ id: tid, date, amt, cat: '', note: 'Nómina', inc: true, pay: true }); S.income = amt; S.next = next; }
      for (const x of rows) {
        let g = pocket(x.id);
        if (!g) S.goals.push(g = { id: uid(), name: x.nm, icon: 'piggy-bank', color: COLORS[(S.goals.length * 3 + 1) % COLORS.length], target: 0, monthly: 0, base: 0, moves: [] });
        if (keep && x.c !== want(g)) g.monthly = x.c;
        if (x.c) flash[g.id] = x.c;
        if (x.c) g.moves.push({ date, amt: x.c, ...(!split && { tid }) });
      }
      view = all ? 'ahorro' : 'inicio';
    });
    scrollTo(0, 0);
  }, { more: () => { const i = 'x' + extra++; $('#h-rows').insertAdjacentHTML('beforeend', `<div class="sp"><input id="h-${i}n" maxlength="40" placeholder="Nombre" aria-label="Nombre del pocket" autocomplete="off"><input id="h-${i}" data-g="" inputmode="decimal" autocomplete="off" placeholder="0" aria-label="Euros"></div>`); $(`#h-${i}n`).focus(); } });
  const upd = () => {
    const nx = split ? horizon() : val('h-next'), c = calc(nx > t ? nx : undefined), n = i => cents(i.value) || 0;
    const amt = split ? 0 : n($('#h-amt')), all = sum([...dlg.querySelectorAll('[data-g]')], n), left = c.left + amt - all;
    $('#h-sum').innerHTML = `<div class="leg"><span>A pockets</span><b>${eur(all)}</b></div>${c.coming + c.agenda ? `<div class="leg"><span>Fijos y agenda</span><b>${eur(c.coming + c.agenda)}</b></div>` : ''}<div class="leg"><span>Te queda libre</span><b class="${left < 0 ? 'bad' : ''}">${eur(left)}</b></div><p class="small mute">${left > 0 ? `Unos ${eur0(floor(left / c.days))} al día durante ${c.days} ${c.days > 1 ? 'días' : 'día'}, contando lo que ya tenías.` : 'No te quedaría nada para el día a día.'}</p>`;
  };
  dlg.oninput = upd; upd();
}
function planSheet(id, d) {
  const x = S.plan.find(y => y.id === id);
  sheet(`${title(x ? 'Editar plan' : 'Nuevo plan')}<label>¿Qué es?<input id="l-name" maxlength="80" placeholder="Cena, regalo, gasolina…" autocomplete="off" value="${esc(x?.name)}"></label>
  <div class="cols"><label>¿Cuánto será?<input id="l-amt" inputmode="decimal" placeholder="0,00" autocomplete="off" value="${x ? plain(x.amt) : ''}"></label><label>¿Qué día?<input id="l-date" type="date" value="${x?.date || d || today()}"></label></div>
  <label>Categoría<select id="l-cat">${catOpts(x ? x.cat : 'ocio')}</select></label><label class="ck"><input type="checkbox" id="l-rep" ${x?.rep ? 'checked' : ''}> Se repite cada semana</label>
  <button class="btn">Guardar</button>${x ? '<button type="button" class="btn del" data-a="rm">Borrar plan</button>' : ''}`, () => {
    const name = val('l-name'); if (!name) { toast('Ponle un nombre.'); return $('#l-name').focus(); }
    const amt = money('l-amt', 1); if (amt === null) return;
    const date = val('l-date'); if (!date || (!x && date < today())) return toast('Pon una fecha de hoy en adelante.');
    const n = { name, amt, date, cat: val('l-cat'), rep: $('#l-rep').checked };
    if (x) Object.assign(x, n); else S.plan.push({ id: uid(), ...n, skip: [] });
    done(date >= horizon() ? 'Guardado. Contará a partir del próximo cobro.' : 'Plan guardado.');
  }, { rm: () => undoable('Plan borrado.', () => S.plan = S.plan.filter(y => y !== x)) });
}
function paySheet() {
  sheet(`${title('Nómina')}<label>¿Cuánto sueles cobrar?<input id="n-inc" inputmode="decimal" autocomplete="off" value="${plain(S.income)}"></label><div class="cols"><label>¿Qué día sueles cobrar?<input id="n-day" inputmode="numeric" autocomplete="off" value="${S.day}"></label><label>Próximo cobro<input id="n-next" type="date" min="${addDays(today(), 1)}" value="${horizon()}"></label></div><button class="btn">Guardar</button>`, () => {
    const i = money('n-inc', 1); if (i === null) return; const d = dayNum('n-day'); if (d === null) return; const n = val('n-next');
    if (!(n > today())) return toast('El próximo cobro tiene que ser más adelante.'); S.income = i; S.day = d; S.next = n; done('Nómina guardada.');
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
  go: e => { if (e.v === 'agenda' && view !== 'agenda') { cm = 0; sel = today(); } open(e.v); },
  goday: e => { const [y, m] = parts(today()), [Y, M] = parts(e.d); cm = (Y - y) * 12 + M - m; sel = e.d; open('agenda'); },
  how: howSheet, guide: guideSheet, day: e => chooseDay(e.d), mon: e => month(+e.n), jump: e => document.querySelector(`.day[data-day="${e.d}"]`)?.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }),
  pick: e => { pick = pick === e.id ? '' : e.id; draw(); }, tx: e => txSheet(e.id), fixed: e => fixedSheet(e.id), cat: e => catSheet(e.id), goal: e => goalSheet(e.id), put: e => putSheet(e.id), pay: paySheet, total: totalSheet,
  paid: () => S.base === null ? totalSheet() : paidSheet(), split: () => paidSheet(true), plan: e => planSheet(e.id, e.d),
  use: e => { const g = pocket(e.id); txSheet(null, { pid: g.id, amt: Math.max(0, saved(g)), note: g.name, cat: 'otros' }); },
  did: e => { const x = S.plan.find(y => y.id === e.id); txSheet(null, { amt: x.amt, note: x.name, cat: x.cat, date: e.d, pl: `${x.id}|${e.d}` }); },
  nope: e => undoable('Quitado. Ese dinero vuelve a estar libre.', () => S.plan.find(y => y.id === e.id).skip.push(e.d)),
  week: e => { const i = RHYTHM.findIndex(x => x[0] === S.week[e.i]); S.week[e.i] = RHYTHM[(i + 1) % 5][0]; save(); draw(); },
  prev: () => { off--; pick = ''; draw(); }, next: () => { if (off < 0) off++; pick = ''; draw(); }, month: e => { off = Math.min(0, +e.o); pick = ''; draw(); },
  fcat: e => { fcat = e.id; $('#list').innerHTML = list(); after(); document.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === fcat)); },
  see: e => { const o = off; open('gastos', () => { fcat = e.id; off = o; }); }, close: () => dlg.close(), backup, csv, restore, login, sync, update,
  theme: e => { setPref({ theme: e.t }); draw(); }, accent: e => { setPref({ accent: +e.i }); draw(); }, hide: () => { setPref({ hide: !pref.hide }); draw(); }, logout: () => Nube.logout().then(() => toast('Sesión cerrada. Tus datos siguen en este móvil.')), skip: () => { skip = true; draw(true); }
};
document.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-a]'); if (b) (dlg.contains(b) && acts[b.dataset.a] || A[b.dataset.a])?.(b.dataset);
});
let sw0 = null; // deslizar el calendario cambia de mes
document.addEventListener('touchstart', e => { const t = e.touches[0]; sw0 = e.target.closest?.('#cal') ? [t.clientX, t.clientY] : null; }, { passive: true });
document.addEventListener('touchend', e => { if (!sw0) return; const t = e.changedTouches[0], x = t.clientX - sw0[0]; if (Math.abs(x) > 55 && Math.abs(x) > 2 * Math.abs(t.clientY - sw0[1])) month(x < 0 ? 1 : -1); sw0 = null; }, { passive: true });
document.addEventListener('input', e => { if (e.target.id === 'q') { q = e.target.value; $('#list').innerHTML = list(); after(); } });
document.addEventListener('submit', e => {
  if (e.target.id !== 'start') return; e.preventDefault();
  const st = [...document.querySelectorAll('.st')], at = st.findIndex(x => !x.hidden);
  const tot = money('w-tot', 1); if (tot === null) return; const base = at > 0 ? money('w-base') : 0; if (base === null) return;
  if (base > tot) return toast('No puede ser más que tu dinero total.');
  if (at < 2) {
    st[at].hidden = true; st[at + 1].hidden = false; document.querySelector('.prog').dataset.at = at + 1; $('#w-go').textContent = at ? 'Empezar' : 'Siguiente';
    go(st[at + 1], [{ transform: 'translateX(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 280 }); return st[at + 1].querySelector('input').focus({ preventScroll: true });
  }
  const day = dayNum('w-day'); if (day === null) return; const inc = money('w-inc', 1); if (inc === null) return;
  const sav = money('w-sav'); if (sav === null) return;
  if (sav >= inc) return toast('El ahorro tiene que ser menor que lo que cobras.');
  broken = false; S = blank(); Object.assign(S, { ready: true, income: inc, day, base: tot }); S.next = perOf(today()).e;
  S.goals = [{ id: 'colchon', name: 'Ahorros', icon: 'shield-check', color: '#2f6fc4', target: Math.ceil((inc - sav) * 3 / 10000) * 10000, monthly: sav, base, moves: [] }];
  save(); draw(true); guideSheet(); navigator.storage?.persist?.();
});
let last = today();
document.addEventListener('visibilitychange', () => { if (user) { clearTimeout(st); sync(); } if (!document.hidden && today() !== last) { last = today(); if (!dlg.open) draw(); } });
document.addEventListener('error', e => { if (e.target.matches?.('.face img')) e.target.remove(); }, true); // sin conexión, queda la inicial
const sw = navigator.serviceWorker, had = !!sw?.controller; let fresh = false;
const renew = () => { if (fresh && S.ready && !dlg.open) location.reload(); };
if (sw) {
  sw.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  sw.addEventListener('controllerchange', () => { if (had) { fresh = true; renew(); } });
  dlg.addEventListener('close', () => setTimeout(renew, 1800));
}
async function update() {
  toast('Buscando…');
  try {
    const g = await sw.getRegistration(); await g.update();
    if (g.installing || g.waiting) toast('Hay versión nueva. Se abrirá sola.'); else toast('Ya tienes la última versión.');
  } catch { toast('No he podido buscar. Comprueba la conexión.'); }
}
draw();
addEventListener('online', () => sync());
if (window.Nube) startCloud(); else addEventListener('nube', startCloud, { once: true });
}
