import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap fg">
        <div>
          <Logo gold />
          <p>
            Parcel dan hampers buatan tangan dari Medan. Sudah 10 tahun menemani momen Lebaran, Imlek, Natal, hingga
            wisuda dan jenguk keluarga.
          </p>
        </div>
        <div>
          <h4>Belanja</h4>
          <div className="lnk">
            <Link to="/katalog?cat=Lebaran">Parcel Lebaran</Link>
            <Link to="/katalog?cat=Imlek">Hampers Imlek</Link>
            <Link to="/katalog?cat=Natal">Parcel Natal</Link>
            <Link to="/katalog?cat=Buah%20Segar">Buah Segar</Link>
          </div>
        </div>
        <div>
          <h4>Bantuan</h4>
          <div className="lnk">
            <Link to="/">Cara memesan</Link>
            <Link to="/lacak">Lacak pesanan</Link>
            <Link to="/">Info pengiriman</Link>
            <Link to="/">Pertanyaan umum</Link>
          </div>
        </div>
        <div>
          <h4>Kunjungi kami</h4>
          <div className="ct"><Icon name="pin" size={18} /><span>Toko Koye Parcel, Jl. (alamat toko), Kota Medan</span></div>
          <div className="ct"><Icon name="phone" size={18} /><span>WhatsApp 0812-xxxx-xxxx</span></div>
          <div className="ct"><Icon name="insta" size={18} /><span>@koyeparcel.medan</span></div>
        </div>
      </div>
      <div className="wrap fb">
        <span>2026 Koye Parcel Medan. Semua hak dilindungi.</span>
        <div className="pays">
          <span>QRIS</span><span>GoPay</span><span>OVO</span><span>DANA</span><span>Virtual Account</span><span>Kartu</span>
        </div>
      </div>
    </footer>
  );
}
