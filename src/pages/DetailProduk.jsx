import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Stars from '../components/Stars.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { P, IMG, KEC } from '../data/products.js';
import { findProduct, money, tomorrow, waLink } from '../lib/format.js';
import { useStore } from '../context/StoreContext.jsx';
import NotFound from './NotFound.jsx';

const GALERI_CADANGAN = ['lebaran_berkah', 'imlek_hoki', 'natal_keluarga', 'buah', 'natal_sukacita'];
const RATING_BAR = [[5, 78], [4, 14], [3, 4], [2, 2], [1, 2]];

export default function DetailProduk() {
  const { id } = useParams();
  const p = findProduct(id);
  const { addToCart, toast } = useStore();

  const [imgIdx, setImgIdx] = useState(0);
  const [size, setSize] = useState('Reguler');
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [tab, setTab] = useState('deskripsi');
  const [date, setDate] = useState('');
  const [kec, setKec] = useState('Medan Johor');

  // reset pilihan saat berpindah produk
  useEffect(() => {
    setImgIdx(0); setSize('Reguler'); setQty(1); setNote(''); setTab('deskripsi');
    window.scrollTo(0, 0);
  }, [id]);

  if (!p) return <NotFound />;

  const galeri = [p.img, ...GALERI_CADANGAN.filter((k) => k !== p.img)].slice(0, 4);
  const idx = Math.min(imgIdx, galeri.length - 1);
  const premium = size === 'Premium';
  const harga = p.price + (premium ? 60000 : 0);
  const hemat = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  const serupa = [...P.filter((x) => x.cat === p.cat && x.id !== p.id), ...P.filter((x) => x.cat !== p.cat && x.id !== p.id)].slice(0, 4);

  const tambah = () => {
    addToCart(p.id, qty, size, note.trim());
    toast(`${qty} paket ${p.name} ditambahkan`);
    setQty(1);
  };

  return (
    <div className="wrap">
      <div className="crumb">
        <Link to="/">Beranda</Link> / <Link to="/katalog">Katalog</Link> /{' '}
        <Link to={`/katalog?cat=${encodeURIComponent(p.cat)}`}>{p.cat}</Link> / <b>{p.name}</b>
      </div>

      <div className="pd">
        <div className="gal">
          <div className="main"><img src={IMG[galeri[idx]]} alt={p.name} /></div>
          <div className="thumbs">
            {galeri.map((k, i) => (
              <button key={k} type="button" className={i === idx ? 'on' : ''} onClick={() => setImgIdx(i)} aria-label={`Foto ${i + 1}`}>
                <img src={IMG[k]} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="info">
          <span className="pill" style={{ boxShadow: 'none', background: '#F7E5D2', color: 'var(--maroon2)', padding: '6px 14px' }}>{p.cat}</span>
          <h1>{p.name}</h1>
          <div className="meta">
            <span className="st"><Stars value={p.rating} size={14} /> {p.rating}</span>
            <span>{p.rev} ulasan</span> <span>|</span> <span>Terjual {p.sold}</span>
          </div>
          <div className="pr">
            <span className="big">{money(harga)}</span>
            {p.old > 0 && (
              <>
                <span className="old">{money(p.old)}</span>
                <span className="hemat">Hemat {hemat}%</span>
              </>
            )}
          </div>
          <div className="stok"><Icon name="check" size={16} /> Stok tersedia: 18 paket</div>
          <p className="desc">{p.desc}</p>

          <div className="isi">
            <h4>Isi parcel</h4>
            <ul>
              {p.isi.map((x) => (
                <li key={x}><Icon name="check" size={16} />{x}</li>
              ))}
            </ul>
          </div>

          <span className="lbl">Ukuran keranjang</span>
          <div className="opts">
            <button type="button" className={`opt-c ${!premium ? 'on' : ''}`} onClick={() => setSize('Reguler')}>Reguler</button>
            <button type="button" className={`opt-c ${premium ? 'on' : ''}`} onClick={() => setSize('Premium')}>Premium (+Rp 60.000)</button>
          </div>

          <div className="lblrow">
            <span className="lbl">Kartu ucapan (opsional)</span>
            <small>{note.length}/200</small>
          </div>
          <textarea
            className="in"
            maxLength={200}
            placeholder="Tulis ucapan untuk penerima, misalnya: Selamat Idul Fitri, mohon maaf lahir dan batin."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <div className="row2" style={{ marginTop: 14 }}>
            <label>
              <span>Tanggal kirim</span>
              <input className="in" type="date" min={tomorrow()} value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label>
              <span>Cek ongkir ke kecamatan</span>
              <select className="in" value={kec} onChange={(e) => setKec(e.target.value)}>
                {KEC.map((k) => <option key={k}>{k}</option>)}
              </select>
            </label>
            <button
              type="button"
              className="btn btn-o"
              style={{ height: 46, padding: '0 20px' }}
              onClick={() => toast(`Ongkir ke ${kec}: Gratis (free delivery Medan)`)}
            >
              Cek
            </button>
          </div>

          <div className="deliv"><Icon name="truck" size={18} /> Free delivery. Tiba hari ini jika dipesan sebelum 15.00</div>

          <div className="buy">
            <div className="qty">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Kurangi"><Icon name="minus" size={16} /></button>
              <span>{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} aria-label="Tambah"><Icon name="plus" size={16} /></button>
            </div>
            <button type="button" className="btn btn-p" onClick={tambah}>
              <Icon name="cart" size={18} color="#fff" /> Tambah ke keranjang
            </button>
            <BeliSekarang p={p} size={size} qty={qty} note={note} />
          </div>

          <div className="wa-q">
            <Icon name="chat" size={18} />
            <a href={waLink('Halo, saya mau tanya tentang ' + p.name)} target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>
              Ada pertanyaan? Tanya admin lewat WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="tabs">
        {[
          ['deskripsi', 'Deskripsi'],
          ['ulasan', `Ulasan (${p.rev})`],
          ['pengiriman', 'Pengiriman'],
        ].map(([k, label]) => (
          <button key={k} type="button" className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{label}</button>
        ))}
      </div>

      <div className="tabc">
        {tab === 'deskripsi' && (
          <div style={{ gridColumn: '1 / -1', maxWidth: 760 }}>
            <p>{p.desc}</p>
            <p style={{ marginTop: 12, color: 'var(--muted)' }}>
              Dibuat dengan bahan pilihan dan dikemas rapi. Pilihan ukuran Premium menambahkan keranjang dan kemasan yang lebih besar.
            </p>
          </div>
        )}
        {tab === 'ulasan' && (
          <>
            <div>
              <div className="bigscore">{p.rating}</div>
              <div style={{ color: 'var(--muted)', marginTop: 4 }}>dari 5</div>
              <div style={{ marginTop: 10 }}><Stars value={p.rating} size={18} /></div>
              <div className="bars">
                {RATING_BAR.map(([n, w]) => (
                  <div className="bar" key={n}><span>{n}</span><i><b style={{ width: `${w}%` }} /></i></div>
                ))}
              </div>
            </div>
            <div className="rv">
              <div className="h"><span>Ibu Rina, Medan Johor</span><Stars value={5} size={13} /></div>
              <p>Pesan malam, besok pagi sudah sampai di rumah mertua. Isi sesuai foto dan kartu ucapannya rapi.</p>
              <small>Pembelian terverifikasi</small>
            </div>
            <div className="rv">
              <div className="h"><span>Kak Dinda, Medan Helvetia</span><Stars value={5} size={13} /></div>
              <p>Kuenya masih renyah dan kemasannya tidak penyok. Sudah dua tahun berturut-turut pesan di sini.</p>
              <small>Pembelian terverifikasi</small>
            </div>
          </>
        )}
        {tab === 'pengiriman' && (
          <div style={{ gridColumn: '1 / -1', maxWidth: 760 }}>
            <p>
              Free delivery area Medan untuk pesanan sebelum pukul 15.00 dikirim hari ini. Pengiriman luar kota menggunakan
              J&amp;T atau SiCepat dengan estimasi 2 sampai 4 hari.
            </p>
          </div>
        )}
      </div>

      <section className="serupa">
        <div className="sec-h">
          <h2>Parcel serupa</h2>
          <Link to={`/katalog?cat=${encodeURIComponent(p.cat)}`} className="link">Lihat semua</Link>
        </div>
        <div className="grid4">
          {serupa.map((x) => <ProductCard key={x.id} p={x} variant="plus" />)}
        </div>
      </section>
    </div>
  );
}

/* Tombol beli langsung: tambah ke keranjang lalu pindah ke checkout */
function BeliSekarang({ p, size, qty, note }) {
  const { addToCart } = useStore();
  const navigate = useNavigate();
  return (
    <button
      type="button"
      className="btn btn-gold"
      onClick={() => {
        addToCart(p.id, qty, size, note.trim());
        navigate('/checkout');
      }}
    >
      Beli sekarang
    </button>
  );
}
