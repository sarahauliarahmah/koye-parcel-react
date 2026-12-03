import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import StepBar from '../components/StepBar.jsx';
import { IMG } from '../data/products.js';
import { findProduct, money, unitPrice } from '../lib/format.js';
import { useStore } from '../context/StoreContext.jsx';

const DURASI = 5; // detik simulasi menunggu pembayaran

const METODE = {
  qris: { judul: 'QRIS', petunjuk: 'Scan kode QR dengan aplikasi bank atau e-wallet Anda.' },
  ewallet: { judul: 'E-wallet', petunjuk: 'Konfirmasi pembayaran di aplikasi e-wallet Anda.' },
  va: { judul: 'Virtual account', petunjuk: 'Transfer ke nomor virtual account berikut sebelum batas waktu.' },
  card: { judul: 'Kartu kredit atau debit', petunjuk: 'Kami sedang memverifikasi kartu Anda dengan bank penerbit.' },
};

// pola QR tiruan (21 x 21) dengan tiga sudut penanda, dibuat deterministik agar tidak berubah tiap render
function buildQr() {
  const n = 21;
  const cells = [];
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const corner = [[0, 0], [n - 7, 0], [0, n - 7]].find(([cx, cy]) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7);
      let on;
      if (corner) {
        const lx = x - corner[0] - 3;
        const ly = y - corner[1] - 3;
        const d = Math.max(Math.abs(lx), Math.abs(ly));
        on = d === 3 || d <= 1;
      } else {
        on = rnd() > 0.5;
      }
      cells.push(on);
    }
  }
  return cells;
}
const QR_CELLS = buildQr();

export default function Pembayaran() {
  const { pending, setPending, confirmPayment, toast } = useStore();
  const navigate = useNavigate();
  const [sisa, setSisa] = useState(DURASI);
  const selesai = useRef(false);

  useEffect(() => {
    if (!pending || selesai.current) return undefined;
    if (sisa <= 0) {
      selesai.current = true;
      confirmPayment(pending);
      toast('Pembayaran berhasil. Pesanan sedang kami proses.');
      navigate('/lacak');
      return undefined;
    }
    const t = setTimeout(() => setSisa((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sisa, pending, confirmPayment, navigate, toast]);

  if (!pending) return <Navigate to="/keranjang" replace />;

  const m = METODE[pending.payKey];
  const progres = ((DURASI - sisa) / DURASI) * 100;

  const batal = () => {
    setPending(null);
    toast('Pembayaran dibatalkan. Barang di keranjang tetap tersimpan.');
    navigate('/keranjang');
  };

  return (
    <div className="wrap">
      <StepBar current={2} />
      <h1 className="pg-h">Pembayaran</h1>

      <div className="co-g">
        <section className="card pay-card">
          <div className="pay-head">
            <span className="pay-m">{m.judul}</span>
            <span className="pay-wait">Menunggu pembayaran</span>
          </div>

          <div className="pay-body">
            {pending.payKey === 'qris' && (
              <div className="qr" aria-label="Kode QRIS simulasi">
                {QR_CELLS.map((on, i) => (
                  <div key={i} className={on ? 'qr-c on' : 'qr-c'} />
                ))}
              </div>
            )}

            {pending.payKey === 'va' && (
              <div className="va">
                <small>Nomor virtual account (BCA)</small>
                <b>8808 1234 5678 9012</b>
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    navigator.clipboard?.writeText('8808123456789012').catch(() => {});
                    toast('Nomor virtual account disalin');
                  }}
                >
                  Salin nomor
                </button>
              </div>
            )}

            {(pending.payKey === 'ewallet' || pending.payKey === 'card') && (
              <div className="ew">
                <span className="spin" aria-hidden="true" />
                {pending.payKey === 'ewallet' ? 'Menunggu konfirmasi di aplikasi' : 'Memverifikasi kartu ****4242'}
              </div>
            )}

            <p className="pay-note">{m.petunjuk}</p>

            <div className="pay-timer">
              <div className="pay-prog"><i style={{ width: `${progres}%` }} /></div>
              <span>Simulasi selesai dalam {sisa} detik</span>
            </div>
          </div>

          <div className="pay-foot">
            <span>Total: <b>{money(pending.total)}</b></span>
            <button type="button" className="btn btn-o" onClick={batal}>Batalkan pembayaran</button>
          </div>
        </section>

        <aside className="card ord">
          <h3>Ringkasan pesanan</h3>
          <div className="srow" style={{ paddingTop: 0 }}><span>No. pesanan</span><b>{pending.no}</b></div>
          {pending.items.map((it, i) => {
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
          <div className="srow tot" style={{ marginTop: 10 }}><span>Total bayar</span><b>{money(pending.total)}</b></div>
          <div className="secure"><Icon name="lock" size={14} /> Pembayaran simulasi, tidak ada dana yang terpotong</div>
        </aside>
      </div>
    </div>
  );
}
