import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerApi } from '../axios.js';
import { setSession } from '../utils/storage.js';

export default function Register({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const navigate = useNavigate();

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (!form.name || !form.email || !form.password) {
      setErr('Nama, email, dan password wajib diisi.');
      return;
    }
    if (form.password.length < 6) {
      setErr('Password minimal 6 karakter.');
      return;
    }

    setLoading(true);
    try {
      const { token, user } = await registerApi(form);
      setSession({ token, user });
      onLogin?.(user);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setErr(error?.message || 'Gagal mendaftar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h1>Register</h1>
      <p className="muted">Buat akun baru untuk mulai menggunakan aplikasi.</p>

      {err && <div className="alert danger">{err}</div>}

      <form onSubmit={submit} className="form">
        <label>
          <span>Nama</span>
          <input type="text" name="name" placeholder="Nama lengkap" value={form.name} onChange={onChange} autoFocus required />
        </label>

        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="nama@domain.com" value={form.email} onChange={onChange} required />
        </label>

        <label>
          <span>Password</span>
          <div className="password-field">
            <input type={showPwd ? 'text' : 'password'} name="password" placeholder="Minimal 6 karakter" value={form.password} onChange={onChange} required minLength={6} />
            <button type="button" className="link" onClick={() => setShowPwd((v) => !v)}>
              {showPwd ? 'Sembunyikan' : 'Tampilkan'}
            </button>
          </div>
        </label>

        <button className="btn primary block" disabled={loading}>
          {loading ? 'Memproses...' : 'Daftar'}
        </button>
      </form>

      <div className="muted small">
        Sudah punya akun? <Link to="/login">Masuk</Link>
      </div>
    </div>
  );
}
