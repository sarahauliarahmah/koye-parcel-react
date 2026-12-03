import { Outlet } from 'react-router-dom';
import Topbar from './Topbar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Logo from './Logo.jsx';
import Toast from './Toast.jsx';

/* Layout untuk halaman utama: topbar + header lengkap + footer */
export function MainLayout() {
  return (
    <>
      <Topbar />
      <Header />
      <Outlet />
      <Footer />
      <Toast />
    </>
  );
}

/* Layout untuk login dan register: topbar + logo saja + footer */
export function AuthLayout() {
  return (
    <>
      <Topbar />
      <header className="mh">
        <div className="wrap">
          <div className="row" style={{ height: 84 }}>
            <Logo />
          </div>
        </div>
      </header>
      <Outlet />
      <Footer />
      <Toast />
    </>
  );
}

