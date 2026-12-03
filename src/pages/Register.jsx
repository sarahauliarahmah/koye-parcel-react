import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { IMG } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Register() {
  const { setUser, toast } = useStore();
  const navigate = useNavigate();
  const [nama, setNama] = useState('');
  const [kontak, setKontak] = useState('');
  const [pass, setPass] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !kontak.trim() || !pass) return toast('Lengkapi nama, kontak, dan password');
    if (pass.length < 6) return toast('Password minimal 6 karakter');
    setUser({ name: nama.trim() });
    toast(`Akun dibuat. Selamat datang, ${nama.trim()}`);
    navigate('/');
  };

  return (
    <section className="auth">
      <div className="auth-stage">
        <div className="auth-art r" aria-hidden="true">
          <img className="a1" src={IMG.natal_keluarga} alt="" />
          <img className="a2" src={IMG.imlek_gongxi} alt="" />
        </div>

        <div className="auth-panel tang">
          <h2>Register to Koye Parcel</h2>
          <form className="auth-form" onSubmit={submit}>
            <input className="pin" placeholder="Name" autoComplete="name" value={nama} onChange={(e) => setNama(e.target.value)} />
            <input className="pin" placeholder="Email / Nomor Telepon" autoComplete="email" value={kontak} onChange={(e) => setKontak(e.target.value)} />
            <input className="pin" type="password" placeholder="Password" autoComplete="new-password" value={pass} onChange={(e) => setPass(e.target.value)} />
            <button type="submit" className="pbtn dark">Register</button>
          </form>
          <p className="auth-alt">
            Sudah punya akun? <Link to="/login">Login saja</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
