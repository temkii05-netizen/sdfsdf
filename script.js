// =============================================
// ДАННЫЕ — меняйте здесь товары и галерею
// =============================================

// --- Топ товары на главной (3 штуки) ---
const HOME_PRODUCTS = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    sub: "Titanium. So strong. So light.",
    price: 109990,
    oldPrice: 129990,
    badge: "Хит продаж",
    img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-blacktitanium?wid=400&hei=400&fmt=png-alpha",
    specs: ["Чип A17 Pro", "6.1\" Super Retina", "48 Мп камера"]
  },
  {
    id: 2,
    name: "MacBook Air M3",
    sub: "Невероятная мощь. Ультратонкий.",
    price: 149990,
    oldPrice: null,
    badge: "Новинка",
    img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=400&hei=400&fmt=png-alpha",
    specs: ["Чип Apple M3", "13.6\" Liquid Retina", "18 ч батарея"]
  },
  {
    id: 3,
    name: "iPad Pro 13\"",
    sub: "Магия Ultra Retina XDR дисплея.",
    price: 99990,
    oldPrice: 119990,
    badge: "Скидка",
    img: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202210?wid=400&hei=400&fmt=png-alpha",
    specs: ["Чип Apple M2", "13\" Ultra Retina", "Face ID"]
  }
];

// --- Все товары каталога ---
const CATALOG = [
  { id:10, name:"iPhone 15 Pro Max", cat:"iPhone", storage:"256 GB", price:129990, img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-blacktitanium?wid=300&hei=300&fmt=png-alpha", specs:["Чип A17 Pro","6.7\" Super Retina","48 Мп","Titanium"] },
  { id:11, name:"iPhone 15",         cat:"iPhone", storage:"128 GB", price:89990,  img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=300&hei=300&fmt=png-alpha",                   specs:["Чип A16 Bionic","6.1\" Super Retina","48 Мп","Dynamic Island"] },
  { id:12, name:"MacBook Air M3",    cat:"Mac",    storage:"512 GB", price:139990, img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=300&hei=300&fmt=png-alpha",                             specs:["Чип Apple M3","13.6\" Liquid Retina","18 ч","8 ГБ RAM"] },
  { id:13, name:"MacBook Pro M3",    cat:"Mac",    storage:"1 TB",   price:219990, img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202301?wid=300&hei=300&fmt=png-alpha",                                   specs:["Чип M3 Pro","14\" Liquid Retina XDR","22 ч","18 ГБ RAM"] },
  { id:14, name:"iPad Pro 11\"",     cat:"iPad",   storage:"256 GB", price:109990, img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202210?wid=300&hei=300&fmt=png-alpha",                        specs:["Чип Apple M2","11\" Ultra Retina","Wi-Fi 6E","Face ID"] },
  { id:15, name:"iPad Air",          cat:"iPad",   storage:"128 GB", price:74990,  img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202210?wid=300&hei=300&fmt=png-alpha",                        specs:["Чип Apple M1","10.9\" Liquid Retina","Touch ID","5G"] },
  { id:16, name:"AirPods Pro 2",     cat:"AirPods",storage:"-",      price:24990,  img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=300&hei=300&fmt=png-alpha",                                                           specs:["Адаптивный ANC","6 ч воспр.","MagSafe","IP54"] },
  { id:17, name:"AirPods 3",         cat:"AirPods",storage:"-",      price:16990,  img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=300&hei=300&fmt=png-alpha",                                                           specs:["Прост. звук","6 ч воспр.","Lightning","IPX4"] },
  { id:18, name:"Apple Watch S9",    cat:"Watch",  storage:"32 GB",  price:45990,  img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQDY3ref_VW_34FR+watch-45-alum-midnight-nc-9s_VW_34FR_WF_CO?wid=300&hei=300&fmt=png-alpha",    specs:["Чип S9 SiP","Always-On","ЭКГ + SpO2","WR50"] },
  { id:19, name:"Watch Ultra 2",     cat:"Watch",  storage:"64 GB",  price:89990,  img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQDY3ref_VW_34FR+watch-45-alum-midnight-nc-9s_VW_34FR_WF_CO?wid=300&hei=300&fmt=png-alpha",    specs:["49 мм","60 ч батарея","100 м вода","Titanium"] },
  { id:20, name:"iMac 24\" M3",      cat:"Mac",    storage:"512 GB", price:159990, img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/imac-24-blue-selection-hero-202104?wid=300&hei=300&fmt=png-alpha",                              specs:["Чип Apple M3","24\" 4.5K Retina","8 ГБ RAM","1080p"] }
];

// --- Галерея ---
const GALLERY = [
  { name:"iPhone 15 Pro",     year:"2023", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch-blacktitanium?wid=600&hei=600&fmt=png-alpha" },
  { name:"MacBook Air M3",    year:"2024", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=600&hei=600&fmt=png-alpha" },
  { name:"iPad Pro",          year:"2024", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-13-select-wifi-spacegray-202210?wid=600&hei=600&fmt=png-alpha" },
  { name:"AirPods Pro 2",     year:"2023", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=600&hei=600&fmt=png-alpha" },
  { name:"Apple Watch S9",    year:"2023", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQDY3ref_VW_34FR+watch-45-alum-midnight-nc-9s_VW_34FR_WF_CO?wid=600&hei=600&fmt=png-alpha" },
  { name:"iMac 24\"",         year:"2024", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/imac-24-blue-selection-hero-202104?wid=600&hei=600&fmt=png-alpha" },
  { name:"MacBook Pro M3",    year:"2024", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp14-spacegray-select-202301?wid=600&hei=600&fmt=png-alpha" },
  { name:"iPhone 15",         year:"2023", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-finish-select-202309-6-1inch-blue?wid=600&hei=600&fmt=png-alpha" },
  { name:"Watch Ultra 2",     year:"2023", img:"https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQDY3ref_VW_34FR+watch-45-alum-midnight-nc-9s_VW_34FR_WF_CO?wid=600&hei=600&fmt=png-alpha" }
];

// =============================================
// НАВИГАЦИЯ
// =============================================
function goTo(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('show'));
  document.querySelectorAll('.nav-links button').forEach(b => b.classList.remove('act'));
  document.getElementById('page-' + name).classList.add('show');
  document.getElementById('nav-' + name).classList.add('act');
  window.scrollTo(0, 0);
}

// =============================================
// КОРЗИНА
// =============================================
let cart = [];

function fmt(n) { return n.toLocaleString('ru-RU'); }
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function cartTotal() { return cart.reduce((s, i) => s + i.price * i.qty, 0); }

function updateBadge() {
  const c = cartCount();
  ['cart-badge', 'cart-badge2'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = c > 9 ? '9+' : c;
    el.style.display = c > 0 ? 'flex' : 'none';
  });
}

function openCart() {
  document.getElementById('cart-back').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
  renderCart();
}

function closeCart() {
  document.getElementById('cart-back').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
}

function cartAdd(id, name, price, img) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx >= 0) cart[idx].qty++;
  else cart.push({ id, name, price, img, qty: 1 });
  updateBadge();
  openCart();
}

function cartRemove(id) { cart = cart.filter(i => i.id !== id); updateBadge(); renderCart(); }

function cartSetQty(id, qty) {
  if (qty < 1) { cartRemove(id); return; }
  const item = cart.find(x => x.id === id);
  if (item) item.qty = qty;
  updateBadge();
  renderCart();
}

function cartClear() { cart = []; updateBadge(); renderCart(); }

function renderCart() {
  const el = document.getElementById('cart-items');
  const ft = document.getElementById('cart-ft');
  if (!cart.length) {
    el.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.932-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/>
        </svg>
        <p>Корзина пуста</p>
      </div>`;
    ft.classList.remove('show');
    return;
  }
  ft.classList.add('show');
  document.getElementById('cart-total').textContent = fmt(cartTotal()) + ' ₽';
  el.innerHTML = cart.map(i => `
    <div class="c-item">
      <img src="${i.img}" alt="${i.name}" onerror="this.style.opacity='.3'">
      <div class="c-info">
        <div class="c-name">${i.name}</div>
        <div class="c-price">${fmt(i.price)} ₽</div>
        <div class="c-qty">
          <button class="qty-b" onclick="cartSetQty(${i.id}, ${i.qty - 1})">−</button>
          <span class="qty-n">${i.qty}</span>
          <button class="qty-b" onclick="cartSetQty(${i.id}, ${i.qty + 1})">+</button>
        </div>
      </div>
      <button class="c-del" onclick="cartRemove(${i.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/>
        </svg>
      </button>
    </div>`).join('');
}

// =============================================
// ФОРМА ЗАКАЗА
// =============================================
function openOrder() {
  document.getElementById('ord-rows').innerHTML = cart.map(i =>
    `<div class="ord-row"><span>${i.name} × ${i.qty}</span><span>${fmt(i.price * i.qty)} ₽</span></div>`
  ).join('');
  document.getElementById('ord-total').textContent = fmt(cartTotal()) + ' ₽';
  document.getElementById('btn-sub').textContent = 'Подтвердить заказ — ' + fmt(cartTotal()) + ' ₽';
  document.getElementById('order-back').classList.add('open');
}

function closeOrder() {
  document.getElementById('order-back').classList.remove('open');
  document.getElementById('order-form-wrap').style.display = 'flex';
  document.getElementById('order-ok').classList.remove('show');
  ['on', 'op', 'oe', 'oa', 'oc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  ['on', 'op', 'oe', 'oa'].forEach(id => {
    document.getElementById(id).classList.remove('err');
    document.getElementById(id + '-e').textContent = '';
  });
}

function submitOrder(e) {
  e.preventDefault();
  const fields = [
    { id: 'on', msg: 'Введите имя' },
    { id: 'op', msg: 'Введите телефон' },
    { id: 'oe', msg: 'Введите email' },
    { id: 'oa', msg: 'Введите адрес' }
  ];
  let ok = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    const er = document.getElementById(f.id + '-e');
    el.classList.remove('err');
    er.textContent = '';
    if (!el.value.trim()) { el.classList.add('err'); er.textContent = f.msg; ok = false; }
  });
  const ee = document.getElementById('oe');
  if (ee.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ee.value)) {
    ee.classList.add('err');
    document.getElementById('oe-e').textContent = 'Неверный email';
    ok = false;
  }
  if (!ok) return;
  document.getElementById('ok-phone').textContent = document.getElementById('op').value;
  document.getElementById('order-form-wrap').style.display = 'none';
  document.getElementById('order-ok').classList.add('show');
  cartClear();
  closeCart();
}

// =============================================
// РЕНДЕР КАРТОЧКИ
// =============================================
function cardHTML(p, small) {
  const sz = small ? 'width:130px;height:130px' : 'width:180px;height:180px';
  return `
    <div class="card">
      ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
      <div class="card-stars">★★★★★</div>
      <div class="card-img">
        <img src="${p.img}" alt="${p.name}" style="${sz}" onerror="this.style.opacity='.3'">
      </div>
      <div class="card-body">
        <div class="card-name">${p.name}</div>
        <div class="card-sub">${p.sub || p.storage || ''}</div>
        <div class="tags">${p.specs.map(s => `<span class="tag">${s}</span>`).join('')}</div>
        <div class="card-price">
          <span class="price">${fmt(p.price)} ₽</span>
          ${p.oldPrice ? `<span class="price-old">${fmt(p.oldPrice)} ₽</span>` : ''}
        </div>
        <button class="btn-buy" id="buy-${p.id}" onclick="buy(${p.id})">🛒 Купить</button>
      </div>
    </div>`;
}

function buy(id) {
  const p = [...HOME_PRODUCTS, ...CATALOG].find(x => x.id === id);
  if (!p) return;
  cartAdd(p.id, p.name, p.price, p.img);
  const btn = document.getElementById('buy-' + id);
  if (btn) {
    btn.textContent = '✓ Добавлено!';
    btn.classList.add('done');
    setTimeout(() => { btn.innerHTML = '🛒 Купить'; btn.classList.remove('done'); }, 1200);
  }
}

// =============================================
// РЕНДЕР СТРАНИЦ
// =============================================
function renderHome() {
  document.getElementById('home-grid').innerHTML = HOME_PRODUCTS.map(p => cardHTML(p, false)).join('');
}

const CAT_CATS = ['Все', 'iPhone', 'Mac', 'iPad', 'Watch', 'AirPods'];
let activeCat = 'Все';

function renderCatalog() {
  document.getElementById('cat-list').innerHTML = CAT_CATS.map(c =>
    `<li><button class="${c === activeCat ? 'act' : ''}" onclick="setCat('${c}')">${c}</button></li>`
  ).join('');
  const filtered = activeCat === 'Все' ? CATALOG : CATALOG.filter(p => p.cat === activeCat);
  document.getElementById('cat-grid').innerHTML = filtered.map(p => cardHTML(p, true)).join('');
}

function setCat(c) { activeCat = c; renderCatalog(); }

function renderGallery() {
  document.getElementById('gal-grid').innerHTML = GALLERY.map((g, i) => `
    <div class="gal-item" onclick="openLb(${i})">
      <img src="${g.img}" alt="${g.name}" onerror="this.style.opacity='.3'">
      <div class="gal-cap">
        <span class="gal-cap-name">${g.name}</span>
        <span class="gal-cap-year">${g.year}</span>
      </div>
    </div>`).join('');
}

// =============================================
// ЛАЙТБОКС
// =============================================
function openLb(i) {
  const g = GALLERY[i];
  document.getElementById('lb-img').src = g.img;
  document.getElementById('lb-cap').textContent = g.name + ' · ' + g.year;
  document.getElementById('lb').classList.add('open');
}

function closeLb() { document.getElementById('lb').classList.remove('open'); }

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLb(); closeOrder(); closeCart(); }
});

// =============================================
// ФОРМА КОНТАКТОВ
// =============================================
function sendContact(e) {
  e.preventDefault();
  document.getElementById('con-form').style.display = 'none';
  document.getElementById('sent-ok').style.display = 'block';
}

// =============================================
// ЗАПУСК
// =============================================
renderHome();
renderCatalog();
renderGallery();
