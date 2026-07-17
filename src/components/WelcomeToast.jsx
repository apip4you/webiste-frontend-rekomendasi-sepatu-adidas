import { useEffect, useState } from 'react';
import './WelcomeToast.css';

export default function WelcomeToast({ user, onDone }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Muncul setelah mount
    const t1 = setTimeout(() => setVisible(true), 100);
    // Hilang setelah 3.5 detik
    const t2 = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 400);
    }, 3500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const hour = new Date().getHours();
  const greeting =
    hour < 11 ? 'Selamat Pagi' :
    hour < 15 ? 'Selamat Siang' :
    hour < 18 ? 'Selamat Sore' : 'Selamat Malam';

  return (
    <div className={`wt-overlay ${visible ? 'wt-visible' : ''}`}>
      <div className={`wt-card ${visible ? 'wt-card-in' : ''}`}>
        <div className="wt-top-bar" />
        <div className="wt-body">
          <p className="wt-greeting">{greeting},</p>
          <h2 className="wt-name">{user.name}</h2>
          <p className="wt-msg">
            Selamat datang kembali di<br />
            <strong>Adidas Official Store.</strong>
          </p>
          <p className="wt-sub">
            Temukan koleksi terbaru dan penawaran eksklusif<br />
            yang sudah menanti kamu hari ini.
          </p>
          <div className="wt-divider" />
          <p className="wt-email">{user.email}</p>
        </div>
        <button className="wt-btn" onClick={() => { setVisible(false); setTimeout(onDone, 400); }}>
          Mulai Belanja
        </button>
      </div>
    </div>
  );
}
