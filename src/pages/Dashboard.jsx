import { useEffect, useState } from 'react';
import { getUser } from '../utils/storage.js';
import { profileApi } from '../axios.js';

export default function Dashboard() {
  const [me, setMe] = useState(getUser());
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  // Contoh fetch profil (opsional, akan pakai mock jika belum punya backend)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const { user } = await profileApi();
        if (mounted) setMe(user);
      } catch (e) {
        // Abaikan atau tampilkan error
        setErr(e?.message || 'Gagal memuat profil');
      } finally {
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="card">
      <h2>Dashboard</h2>
      {loading && <p className="muted">Memuat profil...</p>}
      {err && <div className="alert danger">{err}</div>}

      {me ? (
        <div>
          <p>
            Selamat datang, <strong>{me.name || me.email}</strong> 🎉
          </p>
          <ul className="details">
            <li>
              <span>Email:</span> {me.email}
            </li>
            {me.name && (
              <li>
                <span>Nama:</span> {me.name}
              </li>
            )}
          </ul>
        </div>
      ) : (
        <p>Tidak ada data pengguna.</p>
      )}
    </div>
  );
}
