// Utilitare comune pentru toate aplicațiile
const store = {
  get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
};
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const pad = n => String(n).padStart(2,'0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const todayIso = () => iso(new Date());
const addDays = (dateIso,n) => { const d=new Date(dateIso+'T12:00:00'); d.setDate(d.getDate()+n); return iso(d); };
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,7);
// mod aplicație (PWA): merge doar când site-ul e pus online (https), nu din fișier local
(() => {
  const root = (document.currentScript?.src || '').replace(/shared\/common\.js.*$/, '');
  if ('serviceWorker' in navigator && location.protocol === 'https:' && root)
    navigator.serviceWorker.register(root + 'sw.js', { scope: root }).catch(() => {});
})();
const fmtDate =(dateIso,opt={weekday:'long',day:'numeric',month:'long'}) => new Date(dateIso+'T12:00:00').toLocaleDateString('ro-RO',opt);
