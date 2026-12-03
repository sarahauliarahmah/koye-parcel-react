import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { IMG } from '../data/products.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Login() {
  const { setUser, toast } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !pass) return toast('Isi email dan password dulu');
    const nama = email.split('@')[0];
    setUser({ name: nama });
    toast(`Selamat datang, ${nama}`);
    navigate('/');
  };

  return (
    <section className="auth">
      <div className="auth-stage">
        <div className="auth-panel tan">
          <h2>Login to Koye Parcel</h2>
          <form className="auth-form" onSubmit={submit}>
            <input className="pin" type="email" placeholder="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="pin" type="password" placeholder="Password" autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} />
            <button type="submit" className="pbtn">Login</button>
          </form>
          <p className="auth-alt">
            Belum ada akun? <Link to="/register">Register Sekarang</Link>
          </p>
        </div>

        <div className="auth-art l" aria-hidden="true">
          <img className="a1" src={IMG.natal_keluarga} alt="" />
          <img className="a2" src={IMG.imlek_gongxi} alt="" />
        </div>
      </div>
    </section>
  );
}
