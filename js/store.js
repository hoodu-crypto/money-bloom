const KEY='money-bloom-v1';
export function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.records))return s}catch{}return {records:[],goal:0}}
export function save(s){localStorage.setItem(KEY,JSON.stringify(s))}
export const sorted=r=>[...r].sort((a,b)=>a.date.localeCompare(b.date)||a.created-b.created||a.id.localeCompare(b.id));
export const delta=r=>r.kind==='deposit'?r.amount:-r.amount;
export const balance=r=>r.reduce((s,x)=>s+delta(x),0);
export function valid(r){let n=0;return sorted(r).every(x=>{n+=delta(x);return Number.isSafeInteger(n)&&n>=0})}
export function totals(r){return {in:r.filter(x=>x.kind==='deposit').reduce((s,x)=>s+x.amount,0),out:r.filter(x=>x.kind==='withdraw').reduce((s,x)=>s+x.amount,0)}}
export function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
