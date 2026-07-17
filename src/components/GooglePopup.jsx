import { useState } from 'react';
import './GooglePopup.css';

/* Akun Google simulasi */
const GOOGLE_ACCOUNTS = [
  { name: 'Afif Syafik',    email: 'afifsyafik756@gmail.com', avatar: 'AF' },
  { name: 'Pengguna Baru',  email: 'penggunabaru@gmail.com',  avatar: 'PB' },
];

const AVATAR_COLORS = ['#4285F4', '#EA4335', '#34A853', '#FBBC05', '#9C27B0'];

export default function GooglePopup({ onLogin, onClose }) {
  const [step, setStep]       = useState('choose');   // 'choose' | 'loading'
  const [selected, setSelected] = useState(null);

  const handleSelect = (acc) => {
    setSelected(acc);
    setStep('loading');
    setTimeout(() => {
      onLogin({
        name:   acc.name,
        email:  acc.email,
        avatar: acc.avatar,
        avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      });
    }, 1400);
  };

  return (
    <div className="gp-backdrop" onClick={onClose}>
      <div className="gp-popup" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="gp-header">
          {/* Google logo SVG */}
          <svg viewBox="0 0 48 48" width="24" height="24" className="gp-google-logo">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>
          <div>
            <p className="gp-title">Masuk dengan Google</p>
            <p className="gp-domain">accounts.google.com</p>
          </div>
          <button className="gp-close" onClick={onClose} aria-label="Tutup">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {step === 'choose' && (
          <>
            <p className="gp-subtitle">Pilih akun untuk melanjutkan ke<br /><strong>Adidas Official Store</strong></p>

            <div className="gp-accounts">
              {GOOGLE_ACCOUNTS.map((acc, i) => (
                <button
                  key={acc.email}
                  className="gp-account-row"
                  onClick={() => handleSelect(acc)}
                >
                  <div
                    className="gp-acc-avatar"
                    style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                  >
                    {acc.avatar}
                  </div>
                  <div className="gp-acc-info">
                    <p className="gp-acc-name">{acc.name}</p>
                    <p className="gp-acc-email">{acc.email}</p>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" width="14" height="14">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </button>
              ))}

              {/* Gunakan akun lain */}
              <button className="gp-account-row gp-other" onClick={() => {}}>
                <div className="gp-acc-avatar gp-acc-avatar--other">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                </div>
                <div className="gp-acc-info">
                  <p className="gp-acc-name">Gunakan akun lain</p>
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2" width="14" height="14">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            </div>

            <p className="gp-footer-note">
              Untuk melanjutkan, Google akan membagikan nama, alamat email, dan foto profil kamu dengan Adidas Official Store.
            </p>
          </>
        )}

        {step === 'loading' && (
          <div className="gp-loading">
            <div className="gp-loading-avatar" style={{ background: AVATAR_COLORS[0] }}>
              {selected?.avatar}
            </div>
            <p className="gp-loading-name">{selected?.name}</p>
            <p className="gp-loading-email">{selected?.email}</p>
            <div className="gp-loading-bar">
              <div className="gp-loading-fill" />
            </div>
            <p className="gp-loading-msg">Memverifikasi akun...</p>
          </div>
        )}
      </div>
    </div>
  );
}
