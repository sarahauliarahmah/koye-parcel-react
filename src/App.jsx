import { Route, Routes } from 'react-router-dom';
import { AuthLayout, MainLayout } from './components/Layouts.jsx';
import Beranda from './pages/Beranda.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Katalog from './pages/Katalog.jsx';
import DetailProduk from './pages/DetailProduk.jsx';
import Keranjang from './pages/Keranjang.jsx';
import Checkout from './pages/Checkout.jsx';
import Pembayaran from './pages/Pembayaran.jsx';
import LacakPesanan from './pages/LacakPesanan.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/katalog" element={<Katalog />} />
        <Route path="/produk/:id" element={<DetailProduk />} />
        <Route path="/keranjang" element={<Keranjang />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/pembayaran" element={<Pembayaran />} />
        <Route path="/lacak" element={<LacakPesanan />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
