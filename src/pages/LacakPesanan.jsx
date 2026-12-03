import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { IMG, LAB, DESC, HEAD, WA } from '../data/products.js';
import { findProduct, money, unitPrice, waLink } from '../lib/format.js';
import { useStore } from '../context/StoreContext.jsx';

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export default function LacakPesanan() {
  const { order, reorder, toast, advanceOrder } = useStore();
  const navigate = useNavigate();
  const [rate, setRate] = useState(0);
  const [review, setReview] = useState('');

  // status pengiriman berubah setiap 3 detik sampai pesanan tiba
  const status = order?.status;
  useEffect(() => {
    if (status === undefined || status >= 3) return undefined;
    const t = setInterval(advanceOrder, 3000);
    return () => clearInterval(t);
  }, [status, advanceOrder]);

  if (!order) {
    return (
      <div className="wrap" style={{ padding: '60px 0' }}>
        <div className="card empty" style={{ padding: 50 }}>
          <p style={{ marginBottom: 16 }}>Belum ada pesanan untuk dilacak.</p>
          <Link to="/katalog" className="btn btn-p">Belanja sekarang</Link>
        </div>
      </div>
    );
  }

  const poin = Math.floor(order.total / 10000);

  const sendReview = () => {
    if (!rate) return toast('Pilih bintang dulu');
    toast('Terima kasih atas ulasannya!');
    setRate(0);
    setReview('');
  };

  const invoice = () => {
    const rows = order.items.map((it) => {
      const p = findProduct(it.id);
      return `<tr><td style="padding:10px;border-bottom:1px solid #ddd">${escapeHtml(p.name)} (${it.size})</td><td style="padding:10px;border-bottom:1px solid #ddd">${it.qty} paket</td><td style="padding:10px;border-bottom:1px solid #ddd;text-align:right">${money(unitPrice(it) * it.qty)}</td></tr>`;
    }).join('');
    const w = window.open('', '_blank');
    if (!w) return toast('Pop-up diblokir. Izinkan pop-up untuk melihat invoice.');
    w.document.write(`<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Invoice ${order.no}</title></head><body style="font-family:Arial,sans-serif;padding:36px;color:#222;max-width:720px;margin:auto"><h1 style="color:#7B1E2C;margin:0">Koye Parcel Medan</h1><p>Invoice ${order.no}<br>Penerima: ${escapeHtml(order.nama)}<br>Alamat: ${escapeHtml(order.alamat)}<br>Jadwal: ${escapeHtml(order.jadwal)}<br>Pembayaran: ${order.pay}</p><table style="width:100%;border-collapse:collapse;margin-top:18px">${rows}</table><p style="font-size:18px;font-weight:bold;text-align:right;margin-top:14px">Total: ${money(order.total)}</p><p style="color:#777;font-size:12px">Simpan halaman ini sebagai PDF lewat menu cetak (Ctrl+P / Cmd+P).</p></body></html>`);
    w.document.close();
  };

  return (
    <>
      <section className="ok">
        <div className="wrap">
          <div className="circ"><Icon name="check" size={36} color="#fff" /></div>
          <h1>{HEAD[order.status]}</h1>
          <p>Pembayaran sudah kami terima dan setiap perubahan status dikirim ke WhatsApp Anda.</p>
        </div>
      </section>

      <div className="wrap">
        <div className="lk-g">
          <div className="card lk-c">
            <h2>
              Status pengiriman
              <span className="badge">{LAB[order.status]}</span>
            </h2>
            <div className="tl">
              {LAB.map((label, i) => {
                const st = i < order.status ? 'done' : i === order.status ? 'cur' : 'pend';
                const desc = i === 2 && order.status === 2 ? 'Kurir sedang menuju alamat penerima. Estimasi tiba 14.00 sampai 16.00.' : DESC[i];
                const time = order.times[i];
                return (
                  <div className={`tli ${st}`} key={label}>
                    <div className="dt">
                      {st === 'done' && <Icon name="check" size={14} color="#fff" />}
                      {st === 'cur' && <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                    </div>
                    <div>
                      <h4>{label}</h4>
                      <p>{desc}</p>
                      {time ? (
                        <div className="tm2">{time}</div>
                      ) : st === 'cur' ? (
                        <div className="tm2">Sedang diproses</div>
                      ) : st === 'pend' ? (
                        <div className="tm2" style={{ color: '#9A8A84' }}>Menunggu</div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card lk-c">
            <h2>Detail pesanan</h2>
            <div className="dl"><span>Nomor pesanan</span><b>{order.no}</b></div>
            <div className="dl"><span>Penerima</span><b>{order.nama}</b></div>
            <div className="dl"><span>Alamat</span><b>{order.alamat}</b></div>
            <div className="dl"><span>Jadwal kirim</span><b>{order.jadwal}</b></div>
            <div style={{ marginTop: 14 }}>
              {order.items.map((it, i) => {
                const p = findProduct(it.id);
                return (
                  <div className="oit" key={i}>
                    <div className="im"><img src={IMG[p.img]} alt="" /></div>
                    <div>
                      <div className="n">{p.name}</div>
                      <div className="q">{it.qty} paket</div>
                    </div>
                    <div className="pp">{money(unitPrice(it) * it.qty)}</div>
                  </div>
                );
              })}
            </div>
            <div className="lk-tot"><span>Total dibayar ({order.pay})</span><b>{money(order.total)}</b></div>
            <div className="acts">
              <a className="btn btn-wa" href={waLink('Halo, saya ingin menanyakan pesanan ' + order.no)} target="_blank" rel="noopener">
                <Icon name="chat" size={18} color="#fff" /> Hubungi via WhatsApp
              </a>
              <button type="button" className="btn btn-o" onClick={invoice}>
                <Icon name="dl" size={18} /> Unduh invoice
              </button>
            </div>
          </div>
        </div>

        <div className="lk-g" style={{ marginTop: 24 }}>
          <div className="card lk-c">
            <h2>Bagaimana parcel-nya?</h2>
            <p style={{ color: 'var(--muted)', marginTop: -12, marginBottom: 6 }}>
              Ulasan Anda membantu keluarga lain di Medan memilih parcel.
            </p>
            <div className="stars-in">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" className={n <= rate ? 'on' : ''} onClick={() => setRate(n)} aria-label={`${n} bintang`}>
                  <Icon name="star" size={30} fill={n <= rate ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
            <textarea className="in" placeholder="Ceritakan pengalaman Anda" value={review} onChange={(e) => setReview(e.target.value)} />
            <button type="button" className="btn btn-p" style={{ marginTop: 16 }} onClick={sendReview}>Kirim ulasan</button>
          </div>

          <div>
            <div className="loy">
              <h3><Icon name="gift" size={24} color="var(--maroon)" /> Anda dapat {poin} poin loyalitas</h3>
              <p>Tukarkan poin untuk potongan harga pada pesanan berikutnya.</p>
            </div>
            <div className="card rem">
              <h3><Icon name="bell" size={22} color="var(--maroon2)" /> Ingatkan saya di momen berikutnya</h3>
              <p>Kami kabari 30 hari sebelum Natal dan Imlek.</p>
              <div className="acts">
                <button type="button" className="btn btn-o" onClick={() => toast('Kami akan mengingatkan 30 hari sebelum Natal dan Imlek')}>
                  Ingatkan saya
                </button>
                <button
                  type="button"
                  className="btn btn-p"
                  onClick={() => {
                    reorder();
                    navigate('/keranjang');
                  }}
                >
                  Pesan lagi
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
