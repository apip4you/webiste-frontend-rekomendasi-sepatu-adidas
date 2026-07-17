import { useState } from 'react';
import logoAdidas from '../assets/image/logo adidas.png';
import './ProductDetailPage.css';

const SIZES = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12];

// Format harga ke Rupiah
function toRupiah(usd) {
  const rate = 15800;
  const rp = usd * rate;
  return 'Rp ' + rp.toLocaleString('id-ID');
}

export default function ProductDetailPage({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded]               = useState(false);
  const [activeTab, setActiveTab]       = useState('details');

  if (!product) return null;

  const handleAdd = () => {
    if (!selectedSize) return;
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  // Harga dalam Rupiah
  const priceMin = toRupiah(product.price);
  const priceMax = toRupiah(Math.round(product.price * 1.1));

  return (
    <div className="pdp-wrapper">

      {/* ══ PRODUCT BODY ══ */}
      <div className="pdp-body">

        {/* ── Left: shoe image ── */}
        <div className="pdp-img-col">
          <img src={product.image} alt={product.name} className="pdp-img" />
        </div>

        {/* ── Right: product info ── */}
        <div className="pdp-info-col">

          {/* Back */}
          <button className="pdp-back" onClick={onClose}>← Back to Shop</button>

          {/* Product name + subtitle */}
          <div className="pdp-header">
            <p className="pdp-category">{product.category}</p>
            <h1 className="pdp-name">{product.name}</h1>
            <p className="pdp-subtitle">{product.subtitle}</p>
            {product.highlight && (
              <p className="pdp-highlight">{product.highlight}</p>
            )}
          </div>

          {/* Description */}
          <p className="pdp-desc">{product.description}</p>

          {/* ── Price row — sesuai referensi: harga + "Free shipping" satu baris ── */}
          <div className="pdp-price-row">
            <span className="pdp-price">{priceMin} – {priceMax} Pro</span>
            <span className="pdp-free-ship">Free shipping over Rp 1.264.000</span>
          </div>

          {/* ── SELECT SIZE + Size Guide ── */}
          <div className="pdp-field">
            <div className="pdp-size-header">
              <p className="pdp-label">Select Size</p>
              <a href="#" className="pdp-size-guide">Size Guide</a>
            </div>
            <div className="pdp-size-grid">
              {SIZES.map(s => (
                <button
                  key={s}
                  className={`pdp-size-btn ${selectedSize === s ? 'active' : ''}`}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* ── CTA: SELECT A SIZE button + wishlist icon ── */}
          <div className="pdp-cta-row">
            <button
              className={`pdp-buy-btn ${!selectedSize ? 'disabled' : ''}`}
              onClick={handleAdd}
              disabled={!selectedSize}
            >
              {added ? '✓ Added to Cart' : selectedSize ? `Buy — US ${selectedSize}` : 'Select a Size'}
            </button>
            <button className="pdp-wish-btn" aria-label="Add to wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
            </button>
          </div>

          {/* ── Tabs: DETAILS | FEATURES | CARE ── */}
          <div className="pdp-tabs">
            <div className="pdp-tab-nav">
              {[
                { key: 'details',  label: 'Details'  },
                { key: 'features', label: 'Features' },
                { key: 'care',     label: 'Care'     },
              ].map(t => (
                <button
                  key={t.key}
                  className={`pdp-tab-btn ${activeTab === t.key ? 'active' : ''}`}
                  onClick={() => setActiveTab(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="pdp-tab-content">

              {/* DETAILS — gunakan specs dari data produk */}
              {activeTab === 'details' && (
                <div className="pdp-tab-panel">
                  {/* Material & Color selalu tampil di atas */}
                  <div className="pdp-detail-row">
                    <span className="pdp-detail-key">Material</span>
                    <span className="pdp-detail-val">{product.material || '—'}</span>
                  </div>
                  <div className="pdp-detail-row">
                    <span className="pdp-detail-key">Color</span>
                    <span className="pdp-detail-val">{product.color || '—'}</span>
                  </div>
                  <div className="pdp-detail-row">
                    <span className="pdp-detail-key">Category</span>
                    <span className="pdp-detail-val">{product.category || '—'}</span>
                  </div>
                  {/* Specs tambahan */}
                  {product.specs &&
                    Object.entries(product.specs)
                      .filter(([key]) => !['Upper','Lining','Outsole','Closure'].includes(key))
                      .map(([key, val]) => (
                        <div key={key} className="pdp-detail-row">
                          <span className="pdp-detail-key">{key}</span>
                          <span className="pdp-detail-val">{val}</span>
                        </div>
                      ))
                  }
                  {/* Technology */}
                  {product.technology && (
                    <div className="pdp-detail-row">
                      <span className="pdp-detail-key">Technology</span>
                      <span className="pdp-detail-val">{product.technology}</span>
                    </div>
                  )}
                  {/* Article selalu tampil */}
                  <div className="pdp-detail-row">
                    <span className="pdp-detail-key">Article</span>
                    <span className="pdp-detail-val">ADI-{String(product.id).padStart(5, '0')}</span>
                  </div>
                </div>
              )}

              {/* FEATURES */}
              {activeTab === 'features' && (
                <ul className="pdp-features-list">
                  {(product.features || []).map((f, i) => (
                    <li key={i} className="pdp-feature-item">
                      <span className="pdp-feature-dot" />
                      {f}
                    </li>
                  ))}
                  {(!product.features || product.features.length === 0) && (
                    <li className="pdp-feature-item">
                      <span className="pdp-feature-dot" />
                      No additional features listed.
                    </li>
                  )}
                </ul>
              )}

              {/* CARE — gunakan care dari data produk */}
              {activeTab === 'care' && (
                <div className="pdp-tab-panel">
                  {product.care
                    ? Object.entries(product.care).map(([key, val]) => (
                        <div key={key} className="pdp-detail-row">
                          <span className="pdp-detail-key">{key}</span>
                          <span className="pdp-detail-val">{val}</span>
                        </div>
                      ))
                    : (
                      <>
                        <div className="pdp-detail-row">
                          <span className="pdp-detail-key">Washing</span>
                          <span className="pdp-detail-val">Hand wash only, cold water</span>
                        </div>
                        <div className="pdp-detail-row">
                          <span className="pdp-detail-key">Drying</span>
                          <span className="pdp-detail-val">Air dry, away from direct sunlight</span>
                        </div>
                        <div className="pdp-detail-row">
                          <span className="pdp-detail-key">Storage</span>
                          <span className="pdp-detail-val">Store in a cool, dry place</span>
                        </div>
                        <div className="pdp-detail-row">
                          <span className="pdp-detail-key">Cleaning</span>
                          <span className="pdp-detail-val">Use a soft brush or damp cloth</span>
                        </div>
                      </>
                    )
                  }
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

      {/* ══ DETAIL PAGE FOOTER — sesuai referensi ══ */}
      <footer className="pdp-footer">

        {/* Logo kiri atas footer */}
        <div className="pdp-footer-logo-wrap">
          <img src={logoAdidas} alt="Adidas" className="pdp-footer-logo" />
        </div>

        {/* 3 kolom: About Adidas | Our Contact | Social Media */}
        <div className="pdp-footer-cols">
          <div className="pdp-footer-col">
            <h4 className="pdp-footer-col-title">About Adidas</h4>
            <p className="pdp-footer-col-text">
              Adidas AG is a German multinational corporation, founded in 1949 by Adolf Dassler. It is
              the largest sportswear manufacturer in Europe and the second largest in the world, designing
              and manufacturing shoes, clothing, and accessories for athletes and lifestyle consumers
              worldwide. The brand's mission is to be the best sports brand in the world.
            </p>
          </div>

          <div className="pdp-footer-col">
            <h4 className="pdp-footer-col-title">Our Contact</h4>
            <p className="pdp-footer-col-text">
              Adidas AG<br />
              Adi-Dassler-Straße 1<br />
              91074 Herzogenaurach<br />
              Germany<br /><br />
              Tel: +49 9132 84-0
            </p>
          </div>

          <div className="pdp-footer-col">
            <h4 className="pdp-footer-col-title">Social Media</h4>
            <p className="pdp-footer-col-text">
              Instagram: @adidas<br />
              Twitter / X: @adidas<br />
              Facebook: /adidas<br />
              YouTube: /adidas<br />
              TikTok: @adidas
            </p>
          </div>
        </div>

        <p className="pdp-footer-copy">© {new Date().getFullYear()} adidas official</p>
      </footer>
    </div>
  );
}
