import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap" style={{ padding: '80px 0', textAlign: 'center' }}>
      <h1 style={{ fontSize: 44, marginBottom: 12 }}>Halaman tidak ditemukan</h1>
      <p style={{ color: 'var(--muted)', marginBottom: 24 }}>Produk atau halaman yang Anda cari tidak tersedia.</p>
      <Link to="/katalog" className="btn btn-p">Lihat katalog</Link>
    </div>
  );
}
