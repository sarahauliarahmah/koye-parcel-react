import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import StepBar from '../components/StepBar.jsx';
import { IMG, KEC, JAM, PAYN, SHIPN } from '../data/products.js';
import { findProduct, fmtTanggal, money, tomorrow, unitPrice } from '../lib/format.js';
import { useStore } from '../context/StoreContext.jsx';

const SHIP_OPTS = [
  { v: 'kurir', t: 'Kurir Koye Parcel (Free delivery Medan)', d: 'Estimasi tiba hari ini atau besok', p: 'Gratis', cls: 'g', biaya: 0 },
  { v: 'grab', t: 'GrabExpress atau GoSend', d: 'Antar instan 1 sampai 3 jam', p: 'Rp 25.000', cls: '', biaya: 25000 },
  { v: 'jnt', t: 'J&T atau SiCepat (luar kota)', d: 'Estimasi 2 sampai 4 hari', p: 'Mulai Rp 35.000', cls: '', biaya: 35000 },
];

const PAY_OPTS = [
  { v: 'qris', t: 'QRIS', d: 'Scan dari aplikasi bank atau e-wallet apa pun' },
  { v: 'ewallet', t: 'E-wallet', d: 'GoPay, OVO, DANA, ShopeePay' },
  { v: 'va', t: 'Virtual account', d: 'BCA, BNI, BRI, Mandiri' },
  { v: 'card', t: 'Kartu kredit atau debit', d: 'Visa dan Mastercard' },
];

export default function Checkout() {
  const { cart, subtotal, discount, setPending, toast } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama: 'Rina Marlina',
    wa: '0812-3456-7890',
    alamat: 'Jl. Contoh No. 12, Perumahan Asri, dekat masjid',
    kec: 'Medan Johor',
    kota: 'Medan',
    pos: '20146',
    catatan: '',
    tgl: tomorrow(),
    jam: '10.00 sampai 12.00',
    ucapan: 'Selamat Idul Fitri, mohon maaf lahir dan batin. Semoga keluarga selalu sehat dan bahagia.',
    dari: 'Keluarga Nayla',
    agree: false,
  });
  const [ship, setShip] = useState('kurir');
  const [pay, setPay] = useState('qris');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const shipCost = SHIP_OPTS.find((s) => s.v === ship).biaya;
  const total = subtotal - discount + shipCost;

  if (!cart.length) {
    return (
      <div className="wrap">
        <StepBar current={0} />
        <h1 className="pg-h">Checkout</h1>
        <div className="card empty" style={{ padding: '60px 20px' }}>
          <p style={{ marginBottom: 18 }}>Keranjang kamu kosong, tidak ada yang bisa dibayar.</p>
          <Link to="/katalog" className="btn btn-p">Belanja sekarang</Link>
        </div>
      </div>
    );
  }

  const place = () => {
    if (!form.nama.trim() || !form.wa.trim() || !form.alamat.trim()) {
      return toast('Lengkapi nama, WhatsApp, dan alamat penerima');
    }
    if (!form.agree) return toast('Centang persetujuan syarat dan ketentuan dulu');

    // pesanan belum dibuat; baru dibuat setelah simulasi pembayaran selesai
    setPending({
      no: 'KP-' + String(Math.floor(100000 + Math.random() * 900000)),
      nama: form.nama.trim(),
      alamat: `${form.alamat.trim()}, ${form.kec}, ${form.kota} ${form.pos}`.trim(),
      jadwal: `${fmtTanggal(form.tgl)}, ${form.jam}`,
      items: cart.map((it) => ({ ...it })),
      total,
      payKey: pay,
      pay: PAYN[pay],
      ship: SHIPN[ship],
      wa: form.wa,
    });
    navigate('/pembayaran');
  };

  return (
    <div className="wrap">
      <StepBar current={1} />
      <h1 className="pg-h">Checkout</h1>

      <div className="co-g">
        <div>
          <section className="card co-sec">
            <h2><span className="num">1</span>Data penerima</h2>
            <div className="g2">
              <label className="fld"><span>Nama penerima</span><input className="in" value={form.nama} onChange={set('nama')} /></label>
              <label className="fld"><span>No. WhatsApp penerima</span><input className="in" value={form.wa} onChange={set('wa')} /></label>
            </div>
            <label className="fld"><span>Alamat lengkap</span><input className="in" value={form.alamat} onChange={set('alamat')} /></label>
            <div className="g3">
              <label className="fld">
                <span>Kecamatan</span>
                <select className="in" value={form.kec} onChange={set('kec')}>
                  {KEC.map((k) => <option key={k}>{k}</option>)}
                </select>
              </label>
              <label className="fld"><span>Kota</span><input className="in" value={form.kota} onChange={set('kota')} /></label>
              <label className="fld"><span>Kode pos</span><input className="in" value={form.pos} onChange={set('pos')} /></label>
            </div>
            <label className="fld">
              <span>Catatan untuk kurir (opsional)</span>
              <input className="in" placeholder="Titip ke satpam jika rumah kosong" value={form.catatan} onChange={set('catatan')} />
            </label>
          </section>

          <section className="card co-sec">
            <h2><span className="num">2</span>Pengiriman</h2>
            {SHIP_OPTS.map((s) => (
              <button key={s.v} type="button" className={`opt-r ${ship === s.v ? 'on' : ''}`} onClick={() => setShip(s.v)}>
                <span className="l">
                  <span className="dot" />
                  <span>
                    <span className="t" style={{ display: 'block' }}>{s.t}</span>
                    <span className="d" style={{ display: 'block' }}>{s.d}</span>
                  </span>
                </span>
                <span className={`p ${s.cls}`}>{s.p}</span>
              </button>
            ))}
            <div className="g2" style={{ marginTop: 6 }}>
              <label className="fld"><span>Tanggal kirim</span><input className="in" type="date" min={tomorrow()} value={form.tgl} onChange={set('tgl')} /></label>
              <label className="fld">
                <span>Jam kirim</span>
                <select className="in" value={form.jam} onChange={set('jam')}>
                  {JAM.map((j) => <option key={j}>{j}</option>)}
                </select>
              </label>
            </div>
          </section>

          <section className="card co-sec">
            <h2><span className="num">3</span>Kartu ucapan</h2>
            <label className="fld">
              <span>Isi kartu ucapan</span>
              <textarea className="in" style={{ minHeight: 110 }} value={form.ucapan} onChange={set('ucapan')} />
            </label>
            <label className="fld"><span>Dari</span><input className="in" value={form.dari} onChange={set('dari')} /></label>
          </section>

          <section className="card co-sec">
            <h2><span className="num">4</span>Metode pembayaran</h2>
            {PAY_OPTS.map((o) => (
              <button key={o.v} type="button" className={`opt-r ${pay === o.v ? 'on' : ''}`} onClick={() => setPay(o.v)}>
                <span className="l">
                  <span className="dot" />
                  <span>
                    <span className="t" style={{ display: 'block' }}>{o.t}</span>
                    <span className="d" style={{ display: 'block' }}>{o.d}</span>
                  </span>
                </span>
              </button>
            ))}
          </section>
        </div>

        <aside className="card ord">
          <h3>Ringkasan pesanan</h3>
          {cart.map((it, i) => {
            const p = findProduct(it.id);
            return (
              <div className="oi" key={i}>
                <div className="im"><img src={IMG[p.img]} alt="" /></div>
                <div>
                  <div className="n">{p.name}</div>
                  <div className="q">Jumlah: {it.qty}</div>
                </div>
                <div className="pp">{money(unitPrice(it) * it.qty)}</div>
              </div>
            );
          })}
          <div className="srow" style={{ marginTop: 12 }}><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="srow">
            <span>Ongkir</span>
            <span className={shipCost ? '' : 'g'}>{shipCost ? money(shipCost) : 'Gratis'}</span>
          </div>
          {discount > 0 && <div className="srow"><span>Diskon</span><span>- {money(discount)}</span></div>}
          <div className="srow tot" style={{ marginTop: 6 }}><span>Total bayar</span><b>{money(total)}</b></div>
          <label className="agree">
            <input type="checkbox" checked={form.agree} onChange={(e) => setForm((f) => ({ ...f, agree: e.target.checked }))} />
            <span>Saya setuju dengan syarat dan ketentuan Koye Parcel.</span>
          </label>
          <button type="button" className="btn btn-p btn-w" onClick={place}>
            <Icon name="lock" size={16} color="#fff" /> Bayar sekarang
          </button>
          <div className="secure"><Icon name="shield" size={14} /> Data dan pembayaran Anda dilindungi</div>
        </aside>
      </div>
    </div>
  );
}
