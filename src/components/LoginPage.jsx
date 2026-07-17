import { useState } from 'react';
import logoAdidas from '../assets/image/logo adidas.png';
import GooglePopup from './GooglePopup';
import './LoginPage.css';

export default function LoginPage({ onLogin }) {
  const [name, setName]             = useState('');
  const [email, setEmail]           = useState('');
  const [error, setError]           = useState('');
  const [loading, setLoading]       = useState(false);
  const [showGoogle, setShowGoogle] = useState(false);

  /* ── Login manual ── */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim())                          { setError('Nama tidak boleh kosong.'); return; }
    if (!email.trim() || !email.includes('@')) { setError('Masukkan email yang valid.'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin({ name: name.trim(), email: email.trim(), avatar: null, provider: 'manual' });
    }, 900);
  };

  /* ── Login Google (simulasi) ── */
  const handleGoogleLogin = (googleUser) => {
    setShowGoogle(false);
    onLogin({ ...googleUser, provider: 'google' });
  };

  return (
    <>
      <div className="login-page">

        {/* ══ LEFT — Branding ══ */}
        <div className="login-left">
          <div className="login-left-overlay" />
          <div className="login-left-content">
            <img src={logoAdidas} alt="Adidas" className="login-brand-logo" />
            <h1 className="login-brand-title">Impossible<br />Is Nothing.</h1>
            <p className="login-brand-sub">
              Selamat datang di Adidas Official Store.<br />
              Masuk untuk pengalaman belanja terbaik.
            </p>
          </div>
          <div className="login-stripes">
            <span /><span /><span />
          </div>
        </div>

        {/* ══ RIGHT — Form ══ */}
        <div className="login-right">
          <div className="login-form-wrap">

            <p className="login-eyebrow">ADIDAS OFFICIAL STORE</p>
            <h2 className="login-title">Masuk ke Akun</h2>
            <p className="login-subtitle">
              Pilih cara masuk yang paling mudah untukmu.
            </p>

            {/* ── Google Button ── */}
            <button
              className="login-google-btn"
              type="button"
              onClick={() => setShowGoogle(true)}
            >
              <svg viewBox="0 0 48 48" width="18" height="18">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                <path fill="none" d="M0 0h48v48H0z"/>
              </svg>
              Lanjutkan dengan Google
            </button>

            {/* ── Divider ── */}
            <div className="login-divider">
              <span />
              <p>atau masuk dengan email</p>
              <span />
            </div>

            {/* ── Manual Form ── */}
            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="login-field">
                <label htmlFor="login-name">Nama Lengkap</label>
                <input
                  id="login-name"
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  value={name}
                  onChange={e => { setName(e.target.value); setError(''); }}
                  autoComplete="name"
                />
              </div>

              <div className="login-field">
                <label htmlFor="login-email">Alamat Email</label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="Contoh: budi@email.com"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  autoComplete="email"
                />
              </div>

              {error && (
                <div className="login-error">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {error}
                </div>
              )}

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? <span className="login-spinner" /> : 'Masuk Sekarang'}
              </button>
            </form>

            <p className="login-note">
              Dengan masuk, kamu menyetujui{' '}
              <a href="#">Syarat &amp; Ketentuan</a> dan{' '}
              <a href="#">Kebijakan Privasi</a> Adidas Official Store.
            </p>
          </div>
        </div>
      </div>

      {/* Google Popup */}
      {showGoogle && (
        <GooglePopup
          onLogin={handleGoogleLogin}
          onClose={() => setShowGoogle(false)}
        />
      )}
    </>
  );
}
