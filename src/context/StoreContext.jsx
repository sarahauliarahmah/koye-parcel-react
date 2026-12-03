import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { countOf, discountOf, nowStr, subtotalOf } from '../lib/format.js';

const KEY = 'koye_v1';

const SEED_CART = [
  { id: 1, qty: 1, size: 'Reguler', ucapan: 'Selamat Idul Fitri, mohon maaf lahir dan batin. Dari keluarga Nayla.' },
  { id: 4, qty: 2, size: 'Reguler', ucapan: 'Semoga lekas sembuh dan sehat selalu.' },
];

const SEED_ORDER = {
  no: 'KP-210926-0012',
  nama: 'Rina Marlina',
  alamat: 'Jl. Contoh No. 12, Medan Johor, Kota Medan',
  jadwal: 'Senin, 22 Sep, 10.00 sampai 12.00',
  status: 2,
  times: ['21 Sep 2026, 09.12', '21 Sep 2026, 10.30', '21 Sep 2026, 13.05', ''],
  items: SEED_CART.map((it) => ({ ...it })),
  total: 835000,
  pay: 'QRIS',
  ship: 'Kurir Koye Parcel (Free delivery Medan)',
  wa: '0812-3456-7890',
};

const defaults = { cart: SEED_CART, fav: [1, 8], order: SEED_ORDER, user: null };

function loadState() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    return d ? { ...defaults, ...d } : defaults;
  } catch {
    return defaults;
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadState);
  const [promo, setPromo] = useState('');
  // pesanan yang menunggu pembayaran (tidak disimpan, hilang saat reload)
  const [pending, setPending] = useState(null);
  const [toastItem, setToastItem] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* penyimpanan tidak tersedia, abaikan */
    }
  }, [state]);

  useEffect(() => {
    if (!toastItem) return;
    const t = setTimeout(() => setToastItem(null), 2600);
    return () => clearTimeout(t);
  }, [toastItem]);

  const toast = useCallback((text) => setToastItem({ id: Date.now(), text }), []);

  const addToCart = useCallback((id, qty = 1, size = 'Reguler', ucapan = '') => {
    setState((s) => {
      const ex = s.cart.find((x) => x.id === id && x.size === size);
      const cart = ex
        ? s.cart.map((x) => (x === ex ? { ...x, qty: x.qty + qty, ucapan: ucapan || x.ucapan } : x))
        : [...s.cart, { id, qty, size, ucapan }];
      return { ...s, cart };
    });
  }, []);

  const updateCartItem = useCallback((index, patch) => {
    setState((s) => ({ ...s, cart: s.cart.map((x, i) => (i === index ? { ...x, ...patch } : x)) }));
  }, []);

  const removeCartItem = useCallback((index) => {
    setState((s) => ({ ...s, cart: s.cart.filter((_, i) => i !== index) }));
  }, []);

  const toggleFav = useCallback((id) => {
    setState((s) => ({ ...s, fav: s.fav.includes(id) ? s.fav.filter((x) => x !== id) : [...s.fav, id] }));
  }, []);

  const setUser = useCallback((user) => setState((s) => ({ ...s, user })), []);

  const reorder = useCallback(() => {
    setState((s) => ({
      ...s,
      cart: s.order.items.map((it) => ({ id: it.id, qty: it.qty, size: it.size, ucapan: it.ucapan })),
    }));
  }, []);

  // dipanggil setelah simulasi pembayaran selesai: pesanan dibuat dan keranjang dikosongkan
  const confirmPayment = useCallback((order) => {
    setState((s) => ({
      ...s,
      order: { ...order, status: 0, times: [nowStr(), '', '', ''] },
      cart: [],
    }));
    setPromo('');
    setPending(null);
  }, []);

  // naik satu tahap status pengiriman (dipanggil tiap 3 detik dari halaman lacak)
  const advanceOrder = useCallback(() => {
    setState((s) => {
      if (!s.order || s.order.status >= 3) return s;
      const status = s.order.status + 1;
      const times = [...s.order.times];
      times[status] = nowStr();
      return { ...s, order: { ...s.order, status, times } };
    });
  }, []);

  const value = useMemo(() => {
    const subtotal = subtotalOf(state.cart);
    return {
      ...state,
      promo,
      setPromo,
      subtotal,
      count: countOf(state.cart),
      discount: discountOf(subtotal, promo),
      pending,
      setPending,
      toastItem,
      toast,
      addToCart,
      updateCartItem,
      removeCartItem,
      toggleFav,
      setUser,
      reorder,
      confirmPayment,
      advanceOrder,
    };
  }, [state, promo, pending, toastItem, toast, addToCart, updateCartItem, removeCartItem, toggleFav, setUser, reorder, confirmPayment, advanceOrder]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore harus dipakai di dalam StoreProvider');
  return ctx;
}
