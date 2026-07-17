import { products } from '../data/products';
import './HeroSection.css';

// Ambil produk langsung dari products.js (id 1 = Ice Blue, id 2 = Adizero)
const heroMeta = [
  {
    id: 1,
    eyebrow: 'ADIDAS SPECIAL',
    displayName: 'ICE BLUE',
    bg: '#f0ede8',
    soldOut: false,
    btnLabel: 'SHOP NOW',
    btnStyle: 'btn-dark',
  },
  {
    id: 2,
    eyebrow: 'ADIDAS',
    displayName: 'ADIZERO',
    bg: '#ebebeb',
    soldOut: true,
    btnLabel: 'SOLD OUT →',
    btnStyle: 'btn-dark',
  },
];

const RATE = 15800;
function toRp(usd) {
  return 'Rp ' + (usd * RATE).toLocaleString('id-ID');
}

export default function HeroSection({ onProductClick }) {
  const heroProducts = heroMeta.map(meta => {
    const prod = products.find(p => p.id === meta.id);
    return { ...prod, ...meta };
  });

  return (
    <section className="hero-section">
      {heroProducts.map((p, i) => {
        const priceMin = toRp(p.price);
        const priceMax = toRp(Math.round(p.price * 1.1));
        return (
          <div
            key={p.id}
            className={`hero-row ${i % 2 === 1 ? 'hero-row--alt' : ''}`}
            style={{ background: p.bg }}
            onClick={() => onProductClick && onProductClick(p)}
          >
            {/* Left: Text */}
            <div className="hero-row-text">
              <p className="hero-eyebrow">{p.eyebrow}</p>
              <h2 className="hero-name">{p.displayName}</h2>
              <p className="hero-price">{priceMin} – {priceMax} Pro</p>
              <button className={`hero-btn ${p.btnStyle} ${p.soldOut ? 'sold-out' : ''}`}>
                {p.btnLabel}
              </button>
            </div>

            {/* Right: Image only */}
            <div className="hero-row-img">
              <img src={p.image} alt={p.displayName} />
            </div>
          </div>
        );
      })}
    </section>
  );
}
