import { products } from '../data/products';
import './ColorVariants.css';

// Superstar(id:5), Bali(id:7), MU(id:6), Lodon(id:8)
const variantIds = [5, 7, 6, 8];
const variantBg  = ['#edf7ee', '#e8f3fd', '#fdf5ec', '#fdf0f0'];

export default function ColorVariants({ onProductClick }) {
  const variants = variantIds.map((id, i) => ({
    ...products.find(p => p.id === id),
    bg: variantBg[i],
  }));

  return (
    <section className="cv-section">
      <div className="cv-inner">
        {variants.map((v) => (
          <div
            key={v.id}
            className="cv-card"
            style={{ background: v.bg }}
            onClick={() => onProductClick && onProductClick(v)}
          >
            <div className="cv-img-wrap">
              <img src={v.image} alt={v.name} />
            </div>
            <div className="cv-info">
              <p className="cv-label">{v.name}</p>
              <p className="cv-sublabel">{v.subtitle}</p>
              <p className="cv-desc">{v.highlight}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
