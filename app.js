// ===== КОРЗИНА =====
const CART_KEY = 'biantica_cart';

// справочник товаров — чтобы корзина знала картинку и категорию
const PRODUCTS = {
  'candle-sheep':  { name: 'Свеча-барашек «Маршал»', price: 1900, img: 'sheep.jpg',   cat: 'Свечи' },
  'candle-terra':  { name: 'Свеча «Терра»',          price: 2200, img: 'terra.jpg',   cat: 'Свечи' },
  'candle-dune':   { name: 'Свеча «Дюна»',           price: 2000, img: 'dune.jpg',    cat: 'Свечи' },
  'planter-arch':  { name: 'Кашпо «Арха»',           price: 1600, img: 'arch.jpg',    cat: 'Кашпо' },
  'planter-svod':  { name: 'Кашпо «Свод»',           price: 1800, img: 'hero-planters.jpg', cat: 'Кашпо' },
  'diffuser-vetiver': { name: 'Диффузор «Ветивер»',  price: 2800, img: 'vetiver.jpg', cat: 'Диффузоры' },
  'gift-tishina':  { name: 'Набор «Тишина»',         price: 4900, img: 'set.jpg',     cat: 'Подарки' },
  'gift-rosa':     { name: 'Сухая роза «Роза»',      price: 600,  img: 'rosa.jpg',    cat: 'Подарки' }
};

window.bianticaCart = {
  all() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      // «лечим» старые записи: если нет id — удаляем; если нет img/cat — подставляем из PRODUCTS
      return raw.filter(i => i.id && PRODUCTS[i.id]).map(i => {
        const p = PRODUCTS[i.id];
        return {
          id: i.id,
          name: i.name || p.name,
          price: Number(i.price) || p.price,
          img: i.img || p.img,
          cat: i.cat || p.cat,
          qty: Math.max(1, Number(i.qty) || 1)
        };
      });
    } catch { return []; }
  },

  add(id, name, price) {
    const cart = this.all();
    const existing = cart.find(i => i.id === id);
    if (existing) { existing.qty++; }
    else {
      const p = PRODUCTS[id] || {};
      cart.push({ id, name: name || p.name, price: Number(price) || p.price,
                  img: p.img || 'sheep.jpg', cat: p.cat || 'Товар', qty: 1 });
    }
    this.save(cart);
    this.updateUI();
    this.toast((name || p.name) + ' — в корзине');
  },

  setQty(id, qty) {
    const cart = this.all().map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i);
    this.save(cart);
    this.updateUI();
  },

  remove(id) {
    this.save(this.all().filter(i => i.id !== id));
    this.updateUI();
  },

  clear() { localStorage.removeItem(CART_KEY); this.updateUI(); },
  count() { return this.all().reduce((s, i) => s + i.qty, 0); },
  total() { return this.all().reduce((s, i) => s + i.price * i.qty, 0); },
  save(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); },

  updateUI() {
    const n = document.querySelector('[data-cart-count]');
    if (n) n.textContent = this.count();
  },

  toast(msg) {
    const t = document.querySelector('[data-toast]');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(this._t);
    this._t = setTimeout(() => t.classList.remove('show'), 2200);
  }
};

// ===== БУРГЕР-МЕНЮ =====
document.addEventListener('click', e => {
  const t = e.target.closest('[data-menu-toggle]');
  if (t) t.closest('.site-header').classList.toggle('is-open');
});

// ===== СТАРТ =====
document.addEventListener('DOMContentLoaded', () => bianticaCart.updateUI());