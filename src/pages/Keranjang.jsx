import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import StepBar from '../components/StepBar.jsx';
import { IMG, } from '../data/products.js';
import { findProduct, money, unitPrice } from '../lib/format.js';
import { useStore } from '../context/StoreContext.jsx';

const SERING_BERSAMA = [2, 3, 7, 9];

export default function Keranjang() {
  const { cart, count, subtotal, discount, promo, setPromo, updateCartItem, removeCartItem, toast } = useStore();
  const navigate = useNavigate();
  const [editIndex, setEditIndex] = useState(-1);
  const [draftNote, setDraftNote] = useState('');
  const [promoInput, setPromoInput] = useState('');

  const total = subtotal - discount;

  const applyPromo = () => {
    const v = promoInput.trim().toUpperCase();
    if (v === 'KOYE10') {
      setPromo(v);
      toast('Kode dipakai: diskon 10%');
    } else {
      setPromo('');
      toast('Kode promo tidak valid. Coba KOYE10');
    }
  };

  const saveNote = (i) => {
    updateCartItem(i, { ucapan: draftNote.trim() });
    setEditIndex(-1);
    toast('Kartu ucapan disimpan');
  };

  if (!cart.length) {
    return (
      <div className="wrap">
        <StepBar current={0} />
        <h1 className="pg-h">Keranjang belanja</h1>
        <div className="card empty" style={{ padding: '60px 20px' }}>
          <p style={{ marginBottom: 18 }}>Keranjang kamu masih kosong.</p>
          <Link to="/katalog" className="btn btn-p">Mulai belanja</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <StepBar current={0} />
      <h1 className="pg-h">Keranjang belanja</h1>
      <p style={{ color: 'var(--muted)', marginTop: -14, marginBottom: 22 }}>
        {cart.length} produk, {count} paket
      </p>

      <div className="cart-g">
        <div>
          {cart.map((it, i) => {
            const p = findProduct(it.id);
            const u = unitPrice(it);
            return (
              <div className="card ci" key={`${it.id}-${it.size}-${i}`}>
                <div className="im"><img src={IMG[p.img]} alt={p.name} /></div>
                <div>
                  <div className="ci-top">
                    <div>
                      <div className="cat">{p.cat}</div>
                      <h3>{p.name}</h3>
                      <div className="sb">Keranjang {it.size}</div>
                    </div>
                    <div className="ci-price">
                      <div className="sm">{money(u)}/paket</div>
                      <div className="lg">{money(u * it.qty)}</div>
                    </div>
                  </div>

                  {editIndex === i ? (
                    <div className="edit">
                      <textarea className="in" value={draftNote} onChange={(e) => setDraftNote(e.target.value)} />
                      <button type="button" className="btn btn-p btn-sm" onClick={() => saveNote(i)}>Simpan</button>
                    </div>
                  ) : (
                    <div className="note">
                      <Icon name="pen" size={14} />
                      <span>Kartu ucapan: {it.ucapan || '-'}</span>
                    </div>
                  )}

                  <div className="ci-act">
                    <div className="qty">
                      <button type="button" onClick={() => updateCartItem(i, { qty: Math.max(1, it.qty - 1) })} aria-label="Kurangi">
                        <Icon name="minus" size={14} />
                      </button>
                      <span>{it.qty}</span>
                      <button type="button" onClick={() => updateCartItem(i, { qty: it.qty + 1 })} aria-label="Tambah">
                        <Icon name="plus" size={14} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="link red"
                      onClick={() => {
                        removeCartItem(i);
                        setEditIndex(-1);
                        toast('Dihapus dari keranjang');
                      }}
                    >
                      <Icon name="trash" size={14} /> Hapus
                    </button>
                    <button
                      type="button"
                      className="link"
                      onClick={() => {
                        setEditIndex(i);
                        setDraftNote(it.ucapan);
                      }}
                    >
                      Ubah ucapan
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          <Link to="/katalog" className="link" style={{ marginTop: 6 }}>Lanjutkan belanja</Link>
        </div>

        <aside className="card sum">
          <h3>Ringkasan belanja</h3>
          <div className="srow"><span>Subtotal ({count} paket)</span><span>{money(subtotal)}</span></div>
          <div className="srow"><span>Ongkos kirim (Medan)</span><span className="g">Gratis</span></div>
          <div className="srow"><span>Diskon</span><span>{discount ? '- ' + money(discount) : 'Rp 0'}</span></div>
          <span className="lbl-s" style={{ display: 'block', marginTop: 14 }}>Kode promo</span>
          <div className="promo">
            <input className="in" placeholder="Masukkan kode" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} />
            <button type="button" onClick={applyPromo}>Pakai</button>
          </div>
          <div style={{ borderTop: '1px solid #EEE3D3', marginTop: 10 }} />
          <div className="srow tot"><span>Total</span><b>{money(total)}</b></div>
          <button type="button" className="btn btn-p btn-w" style={{ marginTop: 16 }} onClick={() => navigate('/checkout')}>
            Lanjut ke checkout
          </button>
          <div className="secure"><Icon name="lock" size={14} /> Pembayaran aman lewat payment gateway</div>
        </aside>
      </div>

      <section className="sec-x">
        <div className="sec-h"><h2>Sering dibeli bersama</h2></div>
        <div className="grid4">
          {SERING_BERSAMA.map((id) => <ProductCard key={id} p={findProduct(id)} variant="plus" />)}
        </div>
      </section>
    </div>
  );
}
