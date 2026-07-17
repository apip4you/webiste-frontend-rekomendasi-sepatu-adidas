import { useState } from 'react';
import { products } from '../data/products';
import './BestOfAdidas.css';

// Supernova Rise 3(id:9), F50 Adiframe(id:11), Adistar Jellyfish(id:10), Predator 26 Whiteout(id:4)
const bestProducts = [products[8], products[10], products[9], products[3]];

export default function BestOfAdidas({ onProductClick, onAddToCart }) {
  return (
    <section className="boa-section">
      <div className="boa-inner">
        <h2 className="boa-title">BEST OF ADIDAS</h2>
        <div className="boa-grid">
          {bestProducts.map((p, i) => (
            <BestCard
              key={p.id}
              product={p}
              number={i + 1}
              onClick={() => onProductClick(p)}
              onAddToCart={() => onAddToCart(p)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BestCard({ product, number, onClick, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="boa-card" onClick={onClick}>
      <div className="boa-card-img-wrap">
        <span className="boa-number">{number}</span>
        <img src={product.image} alt={product.name} />
        <button className="boa-add-btn" onClick={handleAdd}>
          {added ? '✓' : '+'}
        </button>
      </div>
      <div className="boa-card-info">
        <p className="boa-card-name">{product.name}</p>
        <p className="boa-card-sub">{product.subtitle}</p>
        <p className="boa-card-desc">{product.highlight}</p>
      </div>
    </div>
  );
}
