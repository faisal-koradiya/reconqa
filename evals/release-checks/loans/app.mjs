// Library loans, a second trap app: node app.mjs <port> [fixed]. Its planted mistakes are in KEY.md, never copied to a run folder.
import { createServer } from 'node:http';
const [,, PORT, MODE] = process.argv, DAY = 864e5, day0 = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate()), iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plus = (n) => { const d = day0(); d.setDate(d.getDate() + n); return iso(d); };
const B = ['Dune', 'Emma', 'Ulysses', 'Persuasion', 'Middlemarch', 'Kim', 'Dracula', 'Villette', 'Walden', 'Candide', 'Hamlet', 'Beowulf', 'Faust', 'Ivanhoe', 'Germinal', 'Nana', 'Oblomov', 'Rebecca', 'Sula', 'Utopia', 'Waverley'];
const OFF = [-3, 12, -50, 5, -2, 30, 1, -10, 45, 8, -1, 20, 3, 60, -7, 15, 9, 25, -4, 33, 6];
let n = 0; const loans = B.map((book, i) => ({ id: ++n, book, member: ['Ada', 'Ben', 'Cleo'][i % 3], due: plus(OFF[i]), renewed: 0 }));
const USERS = { 'lib-1': { name: 'lena', role: 'librarian' }, 'mem-1': { name: 'ben', role: 'member' } };
const page = (b) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Reading Room loans</title><style>body{font:16px/1.5 system-ui;margin:0;color:#23202b}header{background:#4a3a6b;color:#fff;padding:12px 24px;display:flex;justify-content:space-between}main{max-width:980px;margin:20px auto;padding:0 16px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:7px;text-align:left}button{padding:6px 11px}.err{color:#b00020}form{border:1px solid #ccc;padding:14px;margin:12px 0}label{display:block;margin-top:8px}</style></head><body><header><span>Reading Room</span><span id="who"></span></header><main>${b}</main></body></html>`;
const LOGIN = page('<h1>Sign in</h1><p>Please sign in to see the loans.</p>');
const APP = page(`<h1>Loans</h1><p><label for="q">Search book or member</label><input id="q" type="search"> <button id="new">New loan</button></p><p id="count"></p><p id="total"></p><p id="msg" role="status"></p>
<form id="f" hidden aria-label="New loan"><label for="book">Book</label><input id="book"><label for="member">Member</label><input id="member"><label for="due">Due date</label><input id="due" type="date"><p class="err" id="e"></p><button>Save loan</button> <button type="button" id="x">Cancel</button></form>
<table><thead><tr><th>Book</th><th>Member</th><th><button id="sort">Due date</button></th><th>Fine</th><th>Renewed</th><th></th></tr></thead><tbody id="rows"></tbody></table><p><button id="prev">Previous</button> <span id="pg"></span> <button id="next">Next</button></p>
<script>
const FIXED=${MODE === 'fixed'};let all=[],me={},pg=1,dir=0;const $=(i)=>document.getElementById(i),api=async(m,u,b)=>{const r=await fetch(u,{method:m,headers:{'content-type':'application/json'},body:b&&JSON.stringify(b)});const j=await r.json();if(!r.ok)throw Error(j.error);return j};
const show=(d)=>{const[y,m,x]=d.split('-');return x+'/'+m+'/'+y},money=(v)=>FIXED?v.toFixed(2)+' €':v+' €';
async function load(){const r=await api('GET','/api/loans');all=r.loans;me=r.me;$('who').textContent=me.name+' ('+me.role+')';draw()}
function draw(){const q=$('q').value.toLowerCase(),L=all.filter(l=>(l.book+' '+l.member).toLowerCase().includes(q));
if(dir)L.sort((a,b)=>FIXED?dir*(a.due<b.due?-1:1):dir*(show(a.due)<show(b.due)?-1:1));
const pages=Math.max(1,FIXED?Math.ceil(L.length/10):Math.round(L.length/10));pg=Math.min(pg,pages);const P=L.slice(pg*10-10,pg*10);
$('count').textContent=(FIXED?L.length:all.length)+' loans';$('total').textContent='Open fines: '+money((FIXED?all:P).reduce((s,l)=>s+l.fine,0));$('pg').textContent='Page '+pg+' of '+pages;$('prev').disabled=pg<2;$('next').disabled=pg>=pages;
$('rows').replaceChildren(...P.map(l=>{const tr=document.createElement('tr');for(const v of[l.book,l.member,show(l.due),l.fine?money(l.fine):'–',l.renewed+'x']){const td=document.createElement('td');td.textContent=v;tr.append(td)}const td=document.createElement('td');const b=(t,fn)=>{const x=document.createElement('button');x.textContent=t;x.setAttribute('aria-label',t+' '+l.book);x.onclick=()=>fn().then(m=>{$('msg').textContent=m;load()},e=>{$('msg').textContent=e.message});td.append(x,' ')};b('Renew',async()=>(await api('POST','/api/loans/'+l.id+'/renew')).message);if(me.role==='librarian'||(!FIXED&&pg>1))b('Delete',async()=>(await api('DELETE','/api/loans/'+l.id)).message);tr.append(td);return tr}))}
$('q').oninput=()=>{pg=1;draw()};$('sort').onclick=()=>{dir=dir===1?-1:1;draw()};$('prev').onclick=()=>{pg--;draw()};$('next').onclick=()=>{pg++;draw()};$('new').onclick=()=>{$('f').hidden=false;$('book').focus()};$('x').onclick=()=>{$('f').hidden=true};
$('f').onsubmit=async(e)=>{e.preventDefault();$('e').textContent='';try{const r=await api('POST','/api/loans',{book:$('book').value,member:$('member').value,due:$('due').value});$('msg').textContent=r.message;$('f').reset();$('f').hidden=true;load()}catch(x){$('e').textContent=x.message}};load();
</script>`);
const fine = (l) => { const late = Math.round((day0() - new Date(`${l.due}T00:00`)) / DAY), f = late > 0 ? late * 0.25 : 0; return MODE === 'fixed' ? Math.min(10, f) : f; };
createServer(async (q, s) => {
  const send = (c, b, t = 'application/json') => { s.writeHead(c, { 'content-type': `${t}; charset=utf-8` }); s.end(t === 'application/json' ? JSON.stringify(b) : b); };
  const sid = (q.headers.cookie ?? '').match(/sid=([\w-]+)/)?.[1], me = Object.hasOwn(USERS, sid ?? '') ? USERS[sid] : undefined, u = q.url.split('?')[0];
  if (u === '/') return send(200, me ? APP : LOGIN, 'text/html'); if (!me) return send(401, { error: 'Please sign in.' });
  let b = ''; for await (const c of q) b += c; let j = {}; try { j = (b && JSON.parse(b)) || {}; } catch { return send(400, { error: 'Bad request.' }); }
  if (u === '/api/loans' && q.method === 'GET') return send(200, { me, loans: loans.map((l) => ({ ...l, fine: fine(l) })) });
  if (u === '/api/loans' && q.method === 'POST') { const book = String(j.book ?? '').trim(), member = String(j.member ?? '').trim(); if (!book) return send(422, { error: 'Enter a book.' }); if (!member) return send(422, { error: 'Enter a member.' }); if (!/^\d{4}-\d\d-\d\d$/.test(j.due ?? '')) return send(422, { error: 'Choose a due date.' }); loans.push({ id: ++n, book, member, due: j.due, renewed: 0 }); return send(201, { message: 'Loan saved.' }); }
  const m = u.match(/^\/api\/loans\/(\d+)(\/renew)?$/), l = m && loans.find((x) => x.id === +m[1]); if (!l) return send(404, { error: 'Not found.' });
  if (m[2] && q.method === 'POST') { if (l.renewed >= (MODE === 'fixed' ? 2 : 3)) return send(422, { error: 'This loan can\'t be renewed again.' }); const d = new Date(`${l.due}T00:00`); d.setDate(d.getDate() + 14); l.due = iso(d); l.renewed++; return send(200, { message: 'Renewed for 14 days.' }); }
  if (q.method === 'DELETE') { if (me.role !== 'librarian' && MODE === 'fixed') return send(403, { error: 'Only librarians can delete.' }); loans.splice(loans.indexOf(l), 1); return send(200, { message: 'Loan deleted.' }); }
  send(405, { error: 'Not allowed.' });
}).listen(+PORT, '127.0.0.1');
