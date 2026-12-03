import { P, WA } from '../data/products.js';

export const money = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

export const findProduct = (id) => P.find((p) => p.id === Number(id));

export const unitPrice = (item) => {
  const p = findProduct(item.id);
  return p.price + (item.size === 'Premium' ? 60000 : 0);
};

export const subtotalOf = (cart) => cart.reduce((a, it) => a + unitPrice(it) * it.qty, 0);
export const countOf = (cart) => cart.reduce((a, it) => a + it.qty, 0);
export const discountOf = (subtotal, promo) => (promo === 'KOYE10' ? Math.round(subtotal * 0.1) : 0);

export const tomorrow = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10);

export const fmtTanggal = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short' });

export const nowStr = () =>
  new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export const waLink = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
