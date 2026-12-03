import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';
import { useStore } from '../context/StoreContext.jsx';

const CATEGORY_LINKS = ['Lebaran', 'Imlek', 'Natal', 'Buah Segar'];

export default function Header() {
  const { count, toast, fav } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const [q, setQ] = useState('');

  useEffect(() => {
    setQ(params.get('q') || '');
  }, [params]);

  const onSearch = (e) => {
    if (e.key === 'Enter') navigate(`/katalog?q=${encodeURIComponent(q.trim())}`);
  };

  const activeCat = location.pathname === '/katalog' ? params.get('cat') : null;

  return (
    <header className="mh">
      <div className="wrap">
        <div className="row">
          <Logo />
          <div className="search">
            <Icon name="search" size={18} />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={onSearch}
              placeholder="Cari parcel, hampers, atau buah segar"
              aria-label="Cari"
            />
          </div>
          <div className="hicons">
            <Link to="/login">
              <Icon name="user" size={22} />
              <span>Akun</span>
            </Link>
            <button type="button" onClick={() => toast(`Favorit kamu: ${fav.length} produk`)}>
              <Icon name="heart" size={22} />
              <span>Favorit</span>
            </button>
            <Link to="/keranjang">
              <Icon name="cart" size={22} />
              <span>Keranjang</span>
              {count > 0 && <b>{count}</b>}
            </Link>
          </div>
        </div>
        <nav className="nav">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/katalog" className={() => (location.pathname === '/katalog' && !activeCat ? 'on' : '')}>
            Katalog
          </NavLink>
          {CATEGORY_LINKS.map((c) => (
            <Link key={c} to={`/katalog?cat=${encodeURIComponent(c)}`} className={activeCat === c ? 'on' : ''}>
              {c}
            </Link>
          ))}
          <NavLink to="/lacak">Lacak Pesanan</NavLink>
        </nav>
      </div>
    </header>
  );
}
