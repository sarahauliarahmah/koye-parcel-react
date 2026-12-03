import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { IMG } from '../data/products.js';
import { money } from '../lib/format.js';
import { useStore } from '../context/StoreContext.jsx';

/* variant: 'wide' (tombol lebar) atau 'plus' (tombol + kecil) */
export default function ProductCard({ p, variant = 'wide' }) {
  const { fav, toggleFav, addToCart, toast } = useStore();
  const isFav = fav.includes(p.id);
  const tagCls = p.tag === 'Premium' ? 'tag dark' : p.tag === 'Baru' ? 'tag gold' : 'tag';
  const add = () => {
    addToCart(p.id);
    toast(`${p.name} ditambahkan ke keranjang`);
  };

  return (
    <article className="pc">
      <Link to={`/produk/${p.id}`} className="pc-img">
        <img src={IMG[p.img]} alt={p.name} loading="lazy" />
        {p.tag && <span className={tagCls}>{p.tag}</span>}
      </Link>
      <button
        type="button"
        className="fav"
        style={{ position: 'absolute', right: 24, top: 24 }}
        onClick={() => toggleFav(p.id)}
        aria-label="Favorit"
      >
        <Icon name="heart" size={18} fill={isFav ? 'currentColor' : 'none'} />
      </button>
      <Link to={`/produk/${p.id}`} className="pc-body">
        <div className="cat">{p.cat}</div>
        <h3>{p.name}</h3>
        <div className="rt">
          <Icon name="star" size={14} color="#C8962E" fill="#C8962E" /> {p.rating} <span>({p.rev} ulasan)</span>
        </div>
        {variant === 'plus' ? (
          <div className="prow">
            <div className="price">{money(p.price)}</div>
            <button type="button" className="btn-plus" onClick={add} aria-label="Tambah">
              <Icon name="plus" size={18} color="#fff" />
            </button>
          </div>
        ) : (
          <div className="price">{money(p.price)}</div>
        )}
      </Link>
      {variant === 'wide' && (
        <button type="button" className="btn-add" onClick={add}>
          <Icon name="cart" size={16} color="#fff" /> Tambah ke keranjang
        </button>
      )}
    </article>
  );
}

