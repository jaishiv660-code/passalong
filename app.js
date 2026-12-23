'use strict';
// ---- Settings ----
const FEE = 0.20;       // your share of every sale
const DELIVERY = 5;     // paid by the buyer, passed on to the seller
const CATS = ['Clothes','Tech','Home','Music','Sport','Books'];

// ---- Sample item drawings ----
const N = '#10163a';
const DRAW = {
  jacket:`<path d="M70 62 88 50h24l18 12 26 18-8 72-18-2V96v60H70V96v54l-18 2-8-72z" fill="#4a6fd6"/><path d="M88 50 100 74l12-24z" fill="#fff"/><path d="M100 74v82M78 100h14v14H78zM108 100h14v14h-14z" stroke="${N}" stroke-width="3" fill="none"/>`,
  camera:`<path d="M72 66h20l6-12h28l6 12h20q8 0 8 8v62q0 8-8 8H48q-8 0-8-8V74q0-8 8-8z" fill="${N}"/><path d="M40 84h120v14H40z" fill="#e5533d"/><circle cx="104" cy="106" r="29" fill="#dfe3f5"/><circle cx="104" cy="106" r="20" fill="#3b4aa8"/><circle cx="97" cy="99" r="6" fill="#fff"/><path d="M52 58h16v8H52z" fill="#e5533d"/>`,
  lamp:`<path d="M70 44h60l22 56H48z" fill="#ff8a5c"/><path d="M96 100h8v48h-8z" fill="${N}"/><path d="M66 148h68v10H66z" fill="${N}"/><path d="M126 100v20" stroke="${N}" stroke-width="3"/><circle cx="126" cy="123" r="4" fill="${N}"/>`,
  guitar:`<g transform="rotate(38 100 100)"><path d="M94 14h12v76H94z" fill="#6b3b22"/><path d="M90 6h20v18H90z" fill="${N}"/><path d="M100 82c26-6 32 16 24 30 22 18 14 58-24 58s-46-40-24-58c-8-14-2-36 24-30z" fill="#e39a3b"/><circle cx="100" cy="116" r="12" fill="${N}"/><path d="M84 146h32v6H84z" fill="${N}"/><path d="M97 14v132M103 14v132" stroke="#fff" stroke-width="1.4"/></g>`,
  board:`<g transform="rotate(-24 100 100)"><rect x="22" y="84" width="156" height="30" rx="15" fill="#17a57c"/><path d="M60 84h14v30H60zM126 84h14v30h-14z" fill="#ffcf3a"/><circle cx="54" cy="122" r="10" fill="${N}"/><circle cx="146" cy="122" r="10" fill="${N}"/></g>`,
  books:`<path d="M46 130h108v22H46z" fill="#e5533d"/><path d="M56 106h92v24H56z" fill="#2b45ff"/><path d="M50 84h88v22H50z" fill="#17a57c"/><path d="m66 60 84 8-2 18-84-8z" fill="#ffcf3a"/><path d="M58 130v22M68 106v24M62 84v22" stroke="#fff" stroke-width="4"/>`,
  phones:`<path d="M48 116c-6-84 110-84 104 0" fill="none" stroke="${N}" stroke-width="11"/><rect x="36" y="100" width="28" height="48" rx="12" fill="#e5533d"/><rect x="136" y="100" width="28" height="48" rx="12" fill="#e5533d"/><rect x="58" y="104" width="10" height="40" rx="5" fill="${N}"/><rect x="132" y="104" width="10" height="40" rx="5" fill="${N}"/>`,
  chair:`<path d="M64 40h72q6 0 6 6v50H58V46q0-6 6-6z" fill="#17a57c"/><path d="M50 96h100v16H50z" fill="#0d7558"/><path d="M62 112 52 164M138 112l10 52M76 112l-4 36M124 112l4 36" stroke="#8a5a32" stroke-width="8" stroke-linecap="round"/>`,
  pad:`<path d="M64 72h72c28 0 40 72 22 78-14 4-22-22-34-22H76c-12 0-20 26-34 22-18-6-6-78 22-78z" fill="#5a5fd8"/><path d="M66 88h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#fff"/><circle cx="126" cy="92" r="6" fill="#ffcf3a"/><circle cx="140" cy="104" r="6" fill="#e5533d"/><circle cx="86" cy="118" r="8" fill="${N}"/><circle cx="114" cy="118" r="8" fill="${N}"/>`,
  ball:`<circle cx="100" cy="102" r="54" fill="#f0812a"/><path d="M46 102h108M100 48v108M62 64c26 20 26 56 0 76M138 64c-26 20-26 56 0 76" fill="none" stroke="${N}" stroke-width="4"/>`,
  mug:`<path d="M54 66h72v66q0 18-18 18H72q-18 0-18-18z" fill="#fff"/><path d="M126 82h10q18 0 18 18t-18 18h-10" fill="none" stroke="#fff" stroke-width="11"/><path d="M54 92h72v18H54z" fill="#2b45ff"/>`,
  keys:`<path d="M22 78h156v52H22z" fill="${N}"/><path d="M30 94h140v32H30z" fill="#fff"/><path d="M50 94v32M70 94v32M90 94v32M110 94v32M130 94v32M150 94v32" stroke="${N}" stroke-width="2"/><path d="M45 94h10v19H45zM65 94h10v19H65zM105 94h10v19h-10zM125 94h10v19h-10zM145 94h10v19h-10z" fill="${N}"/><path d="M34 83h26v6H34z" fill="#e5533d"/>`
};
const S = (id, art, t, title, cat, cond, price, seller, desc) => ({id, art, t, title, cat, cond, price, seller, desc, sample:true});
const SAMPLES = [
  S('s1','camera','#ffd3c9','Compact film camera','Tech','Good',85,'Mira','Tested and working. Light scratches on the base.'),
  S('s2','jacket','#d5e0ff','Denim jacket, medium','Clothes','Good',38,'Theo','Soft and broken in. One small mark on the left cuff.'),
  S('s3','guitar','#cfeee2','Three-quarter acoustic guitar','Music','Well used',70,'Ana','Great first guitar. New strings last month, some dents.'),
  S('s4','lamp','#fff0b8','Orange table lamp','Home','Like new',24,'Theo','Bulb included. Pull cord works.'),
  S('s5','phones','#d9dcf7','Over-ear headphones','Tech','Like new',55,'Sam','Used twice. Comes with the cable and box.'),
  S('s6','board','#ffdfb8','Complete skateboard','Sport','Good',45,'Mira','Fresh grip tape, wheels have plenty of life left.'),
  S('s7','chair','#f7d5e6','Green dining chair','Home','Good',30,'Ana','Solid wood legs. Seat has been re-covered.'),
  S('s8','books','#dcefff','Bundle of four novels','Books','Good',16,'Lee','No missing pages. Sold together.'),
  S('s9','pad','#ffe3a3','Wireless game controller','Tech','Good',28,'Sam','Holds charge well. No stick drift.'),
  S('s10','keys','#c9ece6','Mini keyboard, 25 keys','Music','Like new',48,'Lee','USB powered. Ideal for a small desk.'),
  S('s11','ball','#d6d3fa','Indoor basketball','Sport','Well used',12,'Theo','Still grippy and holds air.'),
  S('s12','mug','#ffc7b5','Striped stoneware mug','Home','Like new',9,'Ana','Big enough for a proper coffee.')
];

// ---- Helpers and saved data (this browser only) ----
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('pa-' + k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem('pa-' + k, JSON.stringify(v)); return true; } catch { return false; } };
const cash = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits:n % 1 ? 2 : 0, maximumFractionDigits:2});
const feeOf = p => Math.round(p * FEE * 100) / 100, keepOf = p => Math.round((p - feeOf(p)) * 100) / 100;
let mine = load('mine', []), sales = load('sales', []);
const all = () => [...mine, ...SAMPLES], item = id => all().find(i => i.id === id), sold = id => sales.some(s => s.item === id);
const art = i => i.photo ? `<img src="${esc(i.photo)}" alt="${esc(i.title)}">` : `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(i.title)}">${DRAW[i.art] || `<text x="100" y="106" text-anchor="middle" font-size="17" fill="${N}">No photo yet</text>`}</svg>`;
const pic = (i, tag) => `<span class="pic" style="--t:${esc(i.t || '#dfe3f5')}">${art(i)}${tag ? `<span class="tag">${cash(i.price)}</span>` : ''}</span>`;
let tt; function toast(t) { $('#toast').textContent = t; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 2600); }
const row = (a, b, c = '') => `<div class="row ${c}"><span>${a}</span><span>${b}</span></div>`;

// ---- Browse ----
let cat = 'All';
function calc() { const p = +$('#calcIn').value; $('#calcPrice').textContent = cash(p); $('#calcKeep').textContent = cash(keepOf(p)); }
$('#calcIn').oninput = calc;
$('#cats').innerHTML = ['All', ...CATS].map(c => `<button type="button" aria-pressed="${c === 'All'}">${c}</button>`).join('');
$('#cats').onclick = e => { const b = e.target.closest('button'); if (!b) return; cat = b.textContent;
  document.querySelectorAll('#cats button').forEach(x => x.setAttribute('aria-pressed', x === b)); browse(); };
$('#q').oninput = $('#sort').onchange = () => browse();
function browse() {
  const q = $('#q').value.trim().toLowerCase(), s = $('#sort').value;
  const list = all().filter(i => !sold(i.id) && (cat === 'All' || i.cat === cat) && (i.title + ' ' + i.desc).toLowerCase().includes(q));
  if (s !== 'new') list.sort((a, b) => s === 'low' ? a.price - b.price : b.price - a.price);
  $('#grid').innerHTML = list.map(i => `<button type="button" class="card" data-id="${esc(i.id)}">${pic(i, true)}<b>${esc(i.title)}</b><span class="meta">${esc(i.cond)}, from ${esc(i.seller)}</span></button>`).join('')
    || '<p>Nothing matches that. Try another word or category.</p>';
}
$('#grid').onclick = e => { const c = e.target.closest('.card'); if (c) openItem(c.dataset.id); };

// ---- Item and buying ----
const dlg = $('#dlg');
function openItem(id) {
  const i = item(id), own = !i.sample;
  dlg.innerHTML = `<div class="item">${pic(i)}<div class="body"><button type="button" class="close">Close</button><h3>${esc(i.title)}</h3><p class="big">${cash(i.price)}</p>
    <p class="meta">${esc(i.cond)}, sold by ${esc(i.seller)}</p><p class="desc">${esc(i.desc)}</p>
    <div class="acts">${own ? '<a class="btn" href="#shop">This is yours. Open my shop</a>' : '<button type="button" class="btn buy">Buy now</button><button type="button" class="btn ghost report">Report item</button>'}</div></div></div>`;
  dlg.querySelector('.buy')?.addEventListener('click', () => confirmBuy(i));
  dlg.querySelector('.report')?.addEventListener('click', () => { dlg.close(); toast('In the real version, this report goes to you to review.'); });
  if (!dlg.open) dlg.showModal();
}
function confirmBuy(i) {
  dlg.querySelector('.body').innerHTML = `<button type="button" class="close">Close</button><h3>Check your order</h3><div style="margin:18px 0">${row(esc(i.title), cash(i.price))}${row('Tracked delivery', cash(DELIVERY))}${row('Total', cash(i.price + DELIVERY), 'total')}</div>
    <p class="hint">Address and card payment get connected before launch. Nothing is charged in this preview.</p><button type="button" class="btn">Place preview order</button>`;
  dlg.querySelector('.body .btn').onclick = () => { record(i, 'you'); dlg.close(); location.hash = 'orders'; toast('Preview order placed'); };
}
function record(i, buyer) { sales.unshift({item:i.id, title:i.title, price:i.price, seller:i.seller, buyer, step:0, art:i.art, t:i.t}); save('sales', sales); render(); }
dlg.onclick = e => { if (e.target === dlg || e.target.closest('.close') || e.target.closest('a')) dlg.close(); };

// ---- Selling ----
$('#sellCat').innerHTML = CATS.map(c => `<option>${c}</option>`).join('');
const form = $('#sellForm'); let photo = '';
function split() { const p = Math.max(0, +form.elements.price.value || 0); $('#split').innerHTML = row('Sale price', cash(p)) + row('Passalong fee (20%)', '−' + cash(feeOf(p))) + row('You get', cash(keepOf(p)), 'total'); }
form.elements.price.oninput = split;
function clearPhoto() { photo = ''; $('#photoBox').style.backgroundImage = ''; $('#photoText').textContent = 'Add a photo you took yourself'; }
$('#photo').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try { const b = await createImageBitmap(f), k = Math.min(1, 700 / Math.max(b.width, b.height)), c = document.createElement('canvas');
    c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
    photo = c.toDataURL('image/jpeg', .8); $('#photoBox').style.backgroundImage = `url(${photo})`; $('#photoText').textContent = 'Change photo';
  } catch { clearPhoto(); toast('That file didn’t open. Try a JPG or PNG photo.'); }
};
form.onsubmit = e => {
  e.preventDefault(); const d = form.elements;
  if (!d.title.value.trim()) { d.title.focus(); return toast('Give your item a name first.'); }
  mine.unshift({id:'m' + Date.now(), title:d.title.value.trim(), cat:d.cat.value, cond:d.cond.value, price:Math.round(+d.price.value * 100) / 100, desc:d.desc.value.trim(), seller:'You', photo});
  if (!save('mine', mine)) { mine.shift(); return toast('This browser is out of space. Remove a listing or use a smaller photo.'); }
  form.reset(); clearPhoto(); split(); render(); location.hash = 'shop'; toast('Your listing is up');
};

// ---- Orders, shop, owner ----
const STEPS = ['Order placed','Posted by the seller','Out for delivery','Delivered'];
const thumb = s => pic(item(s.item) || {title:s.title, art:s.art, t:s.t});
function orders() {
  const l = sales.map((s, n) => ({s, n})).filter(x => x.s.buyer === 'you');
  $('#orders').innerHTML = l.length ? `<div class="list">${l.map(({s, n}) => `<div class="li">${thumb(s)}<div><b>${esc(s.title)}</b><span class="meta">${STEPS[s.step]}, step ${s.step + 1} of ${STEPS.length}</span></div><div class="acts">${s.step < STEPS.length - 1 ? `<button type="button" class="btn ghost" data-n="${n}">Preview next update</button>` : ''}</div></div>`).join('')}</div>`
    : '<p>You haven’t bought anything yet.</p><a class="btn" href="#browse">Browse items</a>';
}
$('#orders').onclick = e => { const b = e.target.closest('[data-n]'); if (b) { sales[b.dataset.n].step++; save('sales', sales); orders(); } };
const sum = (l, f) => Math.round(l.reduce((a, s) => a + f(s.price), 0) * 100) / 100;
function shop() {
  const my = sales.filter(s => s.seller === 'You');
  $('#shop').innerHTML = `<div class="money"><div class="main">You’ve earned<strong>${cash(sum(my, keepOf))}</strong></div><div>Items sold<strong>${my.length}</strong></div></div>` + (mine.length
    ? `<div class="list">${mine.map(i => `<div class="li">${pic(i)}<div><b>${esc(i.title)}</b><span class="meta">${cash(i.price)}, you get ${cash(keepOf(i.price))}</span></div><div class="acts">${sold(i.id) ? '<b>Sold</b>' : `<button type="button" class="btn" data-sell="${i.id}">Pretend it sold</button><button type="button" class="btn ghost" data-del="${i.id}">Remove</button>`}</div></div>`).join('')}</div>`
    : '<p>You haven’t listed anything yet.</p><a class="btn" href="#sell">List your first item</a>');
}
$('#shop').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.sell) { const i = item(b.dataset.sell); record(i, 'a buyer'); toast(`Sold. You get ${cash(keepOf(i.price))}`); }
  if (b.dataset.del) { mine = mine.filter(i => i.id !== b.dataset.del); save('mine', mine); render(); } };
function owner() {
  $('#owner').innerHTML = `<div class="money"><div class="main">Your 20%<strong>${cash(sum(sales, feeOf))}</strong></div><div>Total sales<strong>${cash(sum(sales, p => p))}</strong></div><div>Paid to sellers<strong>${cash(sum(sales, keepOf))}</strong></div></div>` + (sales.length
    ? `<div class="wrap"><table><thead><tr><th>Item</th><th>Seller</th><th>Price</th><th>Seller gets</th><th>You get</th></tr></thead><tbody>${sales.map(s => `<tr><td>${esc(s.title)}</td><td>${esc(s.seller)}</td><td>${cash(s.price)}</td><td>${cash(keepOf(s.price))}</td><td><b>${cash(feeOf(s.price))}</b></td></tr>`).join('')}</tbody></table></div>`
    : '<p>No sales yet. Buy a sample item and your 20% shows up here.</p><a class="btn" href="#browse">Browse items</a>');
}
function render() { browse(); orders(); shop(); owner(); }

// ---- Pages ----
function route() {
  const h = location.hash.slice(1), v = ['sell','orders','shop','owner'].includes(h) ? h : 'browse';
  for (const n of ['browse','sell','orders','shop','owner']) $('#v-' + n).hidden = n !== v;
  document.querySelectorAll('.top nav a').forEach(a => a.getAttribute('href') === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
calc(); split(); render(); route();
