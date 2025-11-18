import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { loginApi } from '../axios.js';
import { setSession } from '../utils/storage.js';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    if (!form.email || !form.password) {
      setErr('Email dan password wajib diisi.');
      return;
    }
    setLoading(true);
    try {
      const { token, user } = await loginApi(form);
      setSession({ token, user });
      onLogin?.(user);
      navigate(from, { replace: true });
    } catch (error) {
      setErr(error?.message || 'Gagal login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h1>Login</h1>
      <p className="muted">Gunakan akun terdaftar untuk masuk.</p>

      {err && <div className="alert danger">{err}</div>}

      <form onSubmit={submit} className="form">
        <label>
          <span>Email</span>
          <input type="email" name="email" placeholder="nama@domain.com" value={form.email} onChange={onChange} autoFocus required />
        </label>

        <label>
          <span>Password</span>
          <div className="password-field">
            <input type={showPwd ? 'text' : 'password'} name="password" placeholder="••••••••" value={form.password} onChange={onChange} required minLength={6} />
            <button type="button" className="link" onClick={() => setShowPwd((v) => !v)} aria-label="toggle password visibility">
              {showPwd ? 'Sembunyikan' : 'Tampilkan'}
            </button>
          </div>
        </label>

        <button className="btn primary block" disabled={loading}>
          {loading ? 'Memproses...' : 'Masuk'}
        </button>
      </form>

      <div className="muted small">
        Belum punya akun? <Link to="/register">Daftar</Link>
      </div>
    </div>
  );
}
