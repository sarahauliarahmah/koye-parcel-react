import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Stars from '../components/Stars.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { IMG, MAPS } from '../data/products.js';
import { findProduct, waLink } from '../lib/format.js';
import { useStore } from '../context/StoreContext.jsx';

const KATEGORI = [
  { nama: 'Lebaran', desc: 'Kurma, kue kering, dan sirup', img: 'lebaran_kat' },
  { nama: 'Imlek', desc: 'Jeruk mandarin dan kue keberuntungan', img: 'imlek_kat' },
  { nama: 'Natal', desc: 'Cookies dan hadiah hangat', img: 'natal_kat' },
  { nama: 'Buah Segar', desc: 'Segar untuk jenguk dan syukuran', img: 'buah' },
];

const PALING_SERING = [1, 4, 2, 3];

const ULASAN = [
  { nama: 'Ibu Rina', lokasi: 'Medan Johor', inisial: 'I', teks: 'Pesan malam, besok pagi parcel sudah sampai di rumah mertua. Isi sesuai foto dan kartu ucapannya rapi.' },
  { nama: 'Pak Hendra', lokasi: 'Medan Sunggal', inisial: 'P', teks: 'Tidak perlu tanya admin lagi. Semua pilihan dan harga ada di situs, bayar QRIS langsung beres.' },
  { nama: 'Kak Sinta', lokasi: 'Medan Petisah', inisial: 'K', teks: 'Buah segarnya benar-benar segar. Langganan tiap Natal dan Imlek untuk kolega kantor.' },
];

const MANFAAT = [
  { icon: 'truck', judul: 'Free delivery area Medan', sub: 'Diantar langsung, tanpa ongkir.' },
  { icon: 'edit', judul: 'Kartu ucapan custom', sub: 'Tulis pesan sesuai momen kamu.' },
  { icon: 'bag', judul: 'Stok tampil real-time', sub: 'Sama dengan stok di toko kami.' },
  { icon: 'shield', judul: 'Bayar aman otomatis', sub: 'QRIS, e-wallet, dan virtual account.' },
];

export default function Beranda() {
  const { toast } = useStore();
  const top = PALING_SERING.map((id) => findProduct(id));

  return (
    <>
      <section className="hero">
        <div className="wrap hero-g">
          <div>
            <span className="pill">
              <Icon name="star" size={14} color="#C8962E" fill="#C8962E" /> Dipercaya keluarga Medan selama 10 tahun
            </span>
            <h1>Parcel istimewa, dibuat langsung di Medan.</h1>
            <p>Pilih parcel, tulis kartu ucapan, lalu bayar dari rumah. Kami antar ke pintu penerima di seluruh Medan.</p>
            <div className="cta">
              <Link to="/katalog" className="btn btn-p">Belanja sekarang</Link>
              <Link to="/katalog" className="btn btn-o">Lihat katalog</Link>
            </div>
          </div>
          <div className="hero-img">
            <img src={IMG.lebaran_silat} alt="Parcel Lebaran Silaturahmi" />
            <div className="fl fl1">
              <Icon name="star" size={18} color="#C8962E" fill="#C8962E" />
              <div><b>4.9</b> <span style={{ color: 'var(--muted)' }}>dari 600+ ulasan</span></div>
            </div>
            <div className="fl fl2">
              <span className="i"><Icon name="truck" size={18} /></span>
              <div><b>Pesan hari ini</b><br /><span style={{ color: 'var(--muted)', fontSize: 12 }}>Tiba hari ini di Medan</span></div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap ben">
        {MANFAAT.map((m) => (
          <div className="ben-i" key={m.judul}>
            <span className="i"><Icon name={m.icon} size={20} /></span>
            <div><b>{m.judul}</b><span>{m.sub}</span></div>
          </div>
        ))}
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sec-h">
            <div>
              <h2>Belanja sesuai momen</h2>
              <p>Koleksi musiman yang selalu kami perbarui setiap tahun.</p>
            </div>
            <Link to="/katalog" className="link">Lihat semua kategori</Link>
          </div>
          <div className="grid4">
            {KATEGORI.map((k) => (
              <Link to={`/katalog?cat=${encodeURIComponent(k.nama)}`} key={k.nama} className="card cc">
                <div className="im"><img src={IMG[k.img]} alt={k.nama} loading="lazy" /></div>
                <h3>{k.nama}</h3>
                <p>{k.desc}</p>
                <span className="lk">Lihat koleksi</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-h">
            <div>
              <h2>Paling sering dipesan</h2>
              <p>Pilihan favorit pelanggan Koye Parcel bulan ini.</p>
            </div>
            <Link to="/katalog" className="link">Lihat katalog lengkap</Link>
          </div>
          <div className="grid4">
            {top.map((p) => <ProductCard key={p.id} p={p} variant="plus" />)}
          </div>
        </div>
      </section>

      <section className="how">
        <div className="wrap">
          <h2>Cara memesan di Koye Parcel</h2>
          <p className="sub">Empat langkah, semuanya bisa dari ponsel atau laptop.</p>
          <div className="grid4">
            <div className="step"><div className="n">1</div><h3>Pilih parcel</h3><p>Telusuri kategori per momen dan harga dengan jelas.</p></div>
            <div className="step"><div className="n">2</div><h3>Tulis kartu ucapan</h3><p>Isi pesan dan tanggal kirim di halaman keranjang.</p></div>
            <div className="step"><div className="n">3</div><h3>Bayar otomatis</h3><p>QRIS, e-wallet, atau virtual account.</p></div>
            <div className="step"><div className="n">4</div><h3>Parcel diantar</h3><p>Pantau status dan halaman lacak pesanan.</p></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2 style={{ fontSize: 38, marginBottom: 26 }}>Kata pelanggan kami</h2>
          <div className="grid3">
            {ULASAN.map((u) => (
              <div className="card tm" key={u.nama}>
                <div className="stars"><Stars value={5} size={15} /></div>
                <p>{u.teks}</p>
                <div className="who">
                  <span className="av">{u.inisial}</span>
                  <div><b>{u.nama}</b><span>{u.lokasi}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap visit">
          <div className="card vbox">
            <h3>Mampir ke toko kami</h3>
            <div className="vrow">
              <Icon name="pin" size={18} />
              <span>Jl. Rahmadsyah No.321, Kota Matsum I, Kec. Medan Area, Kota Medan, Sumatera Utara 20111</span>
            </div>
            <div className="vrow">
              <Icon name="clock" size={18} />
              <span>Setiap hari, pukul 09.00 sampai 20.00</span>
            </div>
            <div className="vbtn">
              <a className="btn btn-wa" href={waLink('Halo Koye Parcel, saya ingin bertanya.')} target="_blank" rel="noopener">
                <Icon name="chat" size={18} color="#fff" /> Chat WhatsApp
              </a>
              <a className="btn btn-o" href={MAPS} target="_blank" rel="noopener">Lihat lokasi</a>
            </div>
          </div>
          <div className="office">
            <h3><Icon name="building" size={26} color="var(--maroon)" /> Pesan untuk kantor dan instansi</h3>
            <p>Butuh puluhan parcel untuk kolega atau klien? Kirim daftar penerima, kami siapkan penawaran dan jadwal antar.</p>
            <button
              type="button"
              className="btn btn-p"
              onClick={() => toast('Permintaan penawaran dikirim. Tim kami akan menghubungi Anda.')}
            >
              Minta penawaran
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
