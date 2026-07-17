import logoAdidas from '../assets/image/logo adidas.png';
import './BannerSection.css';

export default function BannerSection() {
  return (
    <section className="banner-section">
      <div className="banner-orange-bar" />
      <div className="banner-bg" />

      <div className="banner-content">
        <div className="banner-left">
          <button className="banner-btn banner-btn--outline">SHOP OUTLET</button>
          <button className="banner-btn banner-btn--solid">TERMS &amp; CONDITIONS →</button>
        </div>

        <div className="banner-center">
          <img src={logoAdidas} alt="Adidas" className="banner-logo" />
        </div>

        <div className="banner-right" />
      </div>
    </section>
  );
}
