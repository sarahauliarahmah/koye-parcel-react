import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { P, CATS, MOMEN } from '../data/products.js';

const PER_HALAMAN = 9;

const defaultFilter = (cat, q) => ({
  q: q || '',
  cats: cat ? [cat] : [],
  moments: [],
  min: '',
  max: '',
  free: true,
  luar: false,
  sort: 'terlaris',
});

export default function Katalog() {
  const [params] = useSearchParams();
  const [showFilter, setShowFilter] = useState(false);
  const cat = params.get('cat');
  const q = params.get('q');

  const [f, setF] = useState(() => defaultFilter(cat, q));
  const [page, setPage] = useState(1);
  const [draftMin, setDraftMin] = useState('');
  const [draftMax, setDraftMax] = useState('');

  // ikuti perubahan kategori/pencarian dari URL (misal klik menu)
  useEffect(() => {
    setF(defaultFilter(cat, q));
    setPage(1);
    setDraftMin('');
    setDraftMax('');
  }, [cat, q]);

  const update = (patch) => {
    setF((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const list = useMemo(() => {
    let a = P.slice();
    const term = f.q.trim().toLowerCase();
    if (term) a = a.filter((p) => (p.name + ' ' + p.cat).toLowerCase().includes(term));
    if (f.cats.length) a = a.filter((p) => f.cats.includes(p.cat));
    if (f.moments.length) a = a.filter((p) => p.moments.some((m) => f.moments.includes(m)));
    if (f.min) a = a.filter((p) => p.price >= Number(f.min));
    if (f.max) a = a.filter((p) => p.price <= Number(f.max));
    if (f.luar) a = a.filter((p) => p.luar);
    const sorters = {
      terlaris: (x, y) => y.rev - x.rev,
      murah: (x, y) => x.price - y.price,
      mahal: (x, y) => y.price - x.price,
      rating: (x, y) => y.rating - x.rating,
    };
    return a.sort(sorters[f.sort] || sorters.terlaris);
  }, [f]);

  const pages = Math.max(1, Math.ceil(list.length / PER_HALAMAN));
  const current = Math.min(page, pages);
  const items = list.slice((current - 1) * PER_HALAMAN, current * PER_HALAMAN);
  const countCat = (c) => P.filter((p) => p.cat === c).length;

  const toggle = (key, value, checked) => {
    const arr = f[key];
    update({ [key]: checked ? [...new Set([...arr, value])] : arr.filter((x) => x !== value) });
  };

  const applyPrice = () => update({ min: draftMin, max: draftMax });
  const reset = () => {
    setF(defaultFilter(null, ''));
    setPage(1);
    setDraftMin('');
    setDraftMax('');
  };

  return (
    <>
      <section className="kat-hero">
        <div className="wrap">
          <div className="crumb"><Link to="/">Beranda</Link> / <b>Katalog</b></div>
          <h1>Katalog parcel dan hampers</h1>
          <p>Pilih berdasarkan momen, anggaran, atau tujuan pengiriman. Stok di halaman ini selalu sama dengan stok di toko kami.</p>
        </div>
      </section>

      <div className="wrap kat-g">
        <aside className={`card filter${showFilter ? ' open' : ''}`}>
          <div className="fh">
            <h3>Filter</h3>
            <button type="button" className="link" onClick={reset}>Atur ulang</button>
          </div>

          <h4>Kategori</h4>
          <label className="ck">
            <input type="checkbox" checked={f.cats.length === 0} onChange={() => update({ cats: [] })} />
            Semua kategori <em>{P.length}</em>
          </label>
          {CATS.map((c) => (
            <label className="ck" key={c}>
              <input type="checkbox" checked={f.cats.includes(c)} onChange={(e) => toggle('cats', c, e.target.checked)} />
              {c} <em>{countCat(c)}</em>
            </label>
          ))}

          <h4>Momen spesial</h4>
          {MOMEN.map((m) => (
            <label className="ck" key={m}>
              <input type="checkbox" checked={f.moments.includes(m)} onChange={(e) => toggle('moments', m, e.target.checked)} />
              {m}
            </label>
          ))}

          <h4>Rentang harga</h4>
          <div className="range">
            <input className="in" type="number" placeholder="Rp 100.000" value={draftMin} onChange={(e) => setDraftMin(e.target.value)} />
            <span>-</span>
            <input className="in" type="number" placeholder="Rp 500.000" value={draftMax} onChange={(e) => setDraftMax(e.target.value)} />
          </div>

          <h4>Pengiriman</h4>
          <label className="ck"><input type="checkbox" checked={f.free} onChange={(e) => update({ free: e.target.checked })} /> Free delivery area Medan</label>
          <label className="ck"><input type="checkbox" checked={f.luar} onChange={(e) => update({ luar: e.target.checked })} /> Bisa dikirim ke luar kota</label>

          <button type="button" className="btn btn-p btn-w" style={{ marginTop: 22 }} onClick={applyPrice}>
            Terapkan filter
          </button>
        </aside>

        <div>
          <button type="button" className="mob-filter-btn" onClick={() => setShowFilter((v) => !v)} aria-expanded={showFilter}>
            <Icon name="sparkle" size={18} /> {showFilter ? 'Tutup filter' : 'Filter produk'}
          </button>
          <div className="kat-top">
            <div className="l">
              <span>Menampilkan {items.length} dari {list.length} produk</span>
              {f.cats.map((c) => (
                <span className="chip" key={c}>
                  {c}
                  <button type="button" onClick={() => update({ cats: f.cats.filter((x) => x !== c) })} aria-label="Hapus">
                    <Icon name="x" size={12} />
                  </button>
                </span>
              ))}
              {f.moments.map((m) => (
                <span className="chip" key={m}>
                  {m}
                  <button type="button" onClick={() => update({ moments: f.moments.filter((x) => x !== m) })} aria-label="Hapus">
                    <Icon name="x" size={12} />
                  </button>
                </span>
              ))}
              {f.free && (
                <span className="chip">
                  Free delivery Medan
                  <button type="button" onClick={() => update({ free: false })} aria-label="Hapus">
                    <Icon name="x" size={12} />
                  </button>
                </span>
              )}
              {f.q && (
                <span className="chip">
                  "{f.q}"
                  <button type="button" onClick={() => update({ q: '' })} aria-label="Hapus">
                    <Icon name="x" size={12} />
                  </button>
                </span>
              )}
            </div>
            <select className="sel" value={f.sort} onChange={(e) => update({ sort: e.target.value })} aria-label="Urutkan">
              <option value="terlaris">Urutan: Terlaris</option>
              <option value="murah">Harga terendah</option>
              <option value="mahal">Harga tertinggi</option>
              <option value="rating">Rating tertinggi</option>
            </select>
          </div>

          {items.length ? (
            <div className="grid3">
              {items.map((p) => <ProductCard key={p.id} p={p} />)}
            </div>
          ) : (
            <div className="card empty" style={{ padding: 50 }}>Tidak ada produk yang cocok dengan filter ini.</div>
          )}

          {pages > 1 && (
            <div className="pager">
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  type="button"
                  className={i + 1 === current ? 'on' : ''}
                  onClick={() => {
                    setPage(i + 1);
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
