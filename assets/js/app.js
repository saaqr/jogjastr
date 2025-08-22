// Jogja Classic Book Store - App JS
const currency = (x) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(x);

// Mock product data (max 5 for slider terlaris)
const products = [
  { id:'HIS-01', title:'Sejarah Nusantara', cat:'Sejarah', price: 120000, img:'assets/img/sejarah.svg' },
  { id:'EDU-11', title:'Matematika Dasar', cat:'Pelajaran', price: 98000, img:'assets/img/pelajaran.svg' },
  { id:'NOV-21', title:'Senja di Yogya', cat:'Novel', price: 115000, img:'assets/img/novel.svg' },
  { id:'COM-31', title:'Ksatria Komik Vol.1', cat:'Komik', price: 89000, img:'assets/img/komik.svg' },
  { id:'SPC-41', title:'Antologi Jogja', cat:'Lainnya', price: 102000, img:'assets/img/lainnya.svg' },
];

const testimonials = [
  { name: 'Raka — Sleman', text: 'Koleksinya rapi dan kurasi bagus. Pengemasan aman, pengiriman cepat!' },
  { name: 'Nia — Bantul', text: 'Desain klasiknya bikin betah. Staf responsif saat saya tanya stok.' },
  { name: 'Dewi — Kota Yogyakarta', text: 'Harga bersahabat dan banyak rekomendasi bacaan berkualitas.' },
  { name: 'Bima — Kulon Progo', text: 'Checkout mudah, keranjang tersimpan walau tutup browser. Mantap!' },
  { name: 'Sari — Gunungkidul', text: 'Testimoni real — buku datang mulus seperti baru.' },
];

// State
const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => Array.from(c.querySelectorAll(s));

const state = {
  cart: JSON.parse(localStorage.getItem('jogja_cart') || '[]'),
  get count(){ return this.cart.reduce((a,c)=>a+c.qty,0) },
  get total(){ return this.cart.reduce((a,c)=>a+(c.qty*c.price),0) }
};

function persist() {
  localStorage.setItem('jogja_cart', JSON.stringify(state.cart));
  $('#cartCount').textContent = state.count;
  $('#cartTotal').textContent = currency(state.total);
}

function addToCart(prodId){
  const p = products.find(x=>x.id===prodId);
  if(!p) return;
  const existing = state.cart.find(x=>x.id===p.id);
  if(existing) existing.qty += 1; else state.cart.push({...p, qty:1});
  renderCart();
  persist();
}

function removeFromCart(prodId){
  state.cart = state.cart.filter(x=>x.id!==prodId);
  renderCart(); persist();
}

function qtyChange(prodId, delta){
  const item = state.cart.find(x=>x.id===prodId);
  if(!item) return;
  item.qty = Math.max(1, item.qty + delta);
  renderCart(); persist();
}

function renderSlider(){
  const slider = $('#bestSellerSlider');
  slider.innerHTML = '';
  products.slice(0,5).forEach(p=>{
    const el = document.createElement('article');
    el.className = 'slide';
    el.setAttribute('role','group');
    el.innerHTML = `
      <img src="${p.img}" alt="${p.title}" loading="lazy" />
      <div class="meta">
        <h3>${p.title}</h3>
        <p class="muted">${p.cat}</p>
        <p class="price">${currency(p.price)}</p>
      </div>
      <div class="actions">
        <button class="btn" data-id="${p.id}" data-act="add">Tambah ke Keranjang</button>
        <button class="btn primary" data-id="${p.id}" data-act="checkout">Checkout</button>
      </div>
    `;
    slider.appendChild(el);
  });

  // slide controls
  $('#prevSlide').onclick = () => slider.scrollBy({left:-slider.clientWidth, behavior:'smooth'});
  $('#nextSlide').onclick = () => slider.scrollBy({left: slider.clientWidth, behavior:'smooth'});

  // delegate button actions
  slider.addEventListener('click', e=>{
    const btn = e.target.closest('button[data-act]');
    if(!btn) return;
    const id = btn.getAttribute('data-id');
    const act = btn.getAttribute('data-act');
    if(act==='add'){ addToCart(id); $('#cartDrawer').style.display='flex'; }
    if(act==='checkout'){ addToCart(id); checkout(); }
  });
}

function renderCart(){
  const wrap = $('#cartItems');
  wrap.innerHTML = '';
  if(state.cart.length===0){
    wrap.innerHTML = '<p>Keranjang kosong. Yuk mulai belanja!</p>';
    return;
  }
  state.cart.forEach(item=>{
    const row = document.createElement('div');
    row.className = 'cart-item';
    row.innerHTML = `
      <img src="${item.img}" alt="${item.title}" />
      <div>
        <div class="title">${item.title}</div>
        <div class="muted">${currency(item.price)} &middot; ${item.cat}</div>
        <div class="qty">
          <button class="btn ghost" data-id="${item.id}" data-act="dec">−</button>
          <span style="padding:0 10px">${item.qty}</span>
          <button class="btn ghost" data-id="${item.id}" data-act="inc">+</button>
        </div>
      </div>
      <div>
        <button class="btn" data-id="${item.id}" data-act="rm">Hapus</button>
      </div>
    `;
    wrap.appendChild(row);
  });

  // delegate qty/remove
  wrap.onclick = (e)=>{
    const b = e.target.closest('button[data-act]'); if(!b) return;
    const id = b.getAttribute('data-id');
    const act = b.getAttribute('data-act');
    if(act==='inc') qtyChange(id, +1);
    if(act==='dec') qtyChange(id, -1);
    if(act==='rm') removeFromCart(id);
  };
}

function checkout(){
  // simple demo checkout
  if(state.cart.length===0){ alert('Keranjang masih kosong.'); return; }
  const summary = state.cart.map(i=>`${i.title} x${i.qty}`).join('\n');
  alert('Terima kasih! Pesanan Anda:\n' + summary + '\nTotal: ' + currency(state.total) + '\n\n*Demo checkout — integrasi pembayaran bisa ditambahkan nanti.');
}

function renderTestimonials(){
  const box = $('#testiList');
  box.innerHTML = '';
  testimonials.forEach(t=>{
    const el = document.createElement('div');
    el.className = 'testi';
    el.innerHTML = `<div class="name">${t.name}</div><div>${t.text}</div>`;
    box.appendChild(el);
  });
}

function initForm(){
  const form = $('#feedbackForm');
  const note = $('#formNote');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Save to localStorage as simple inbox
    const inbox = JSON.parse(localStorage.getItem('jogja_feedback') || '[]');
    inbox.push({ ...data, date: new Date().toISOString() });
    localStorage.setItem('jogja_feedback', JSON.stringify(inbox));
    form.reset();
    note.textContent = 'Terima kasih! Pesan Anda telah tersimpan.';
    setTimeout(()=> note.textContent = '', 4000);
  });
}

function toggleCart(open){
  const drawer = $('#cartDrawer');
  drawer.style.display = open ? 'flex' : 'none';
  drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
}

window.addEventListener('DOMContentLoaded', ()=>{
  $('#year').textContent = new Date().getFullYear();
  renderSlider();
  renderCart();
  renderTestimonials();
  initForm();
  persist();

  $('#openCart').onclick = ()=> toggleCart(true);
  $('#closeCart').onclick = ()=> toggleCart(false);
  $('#checkoutBtn').onclick = checkout;
});
