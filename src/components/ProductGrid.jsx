import { useState } from 'react';
import { products } from '../data/products';
import './ProductGrid.css';

const CATEGORIES = ['All', 'Originals', 'Running', 'Football'];

export default function ProductGrid({ onProductClick, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <section className="grid-section" id="products">
      <div className="grid-inner">
        {/* Header */}
        <div className="grid-header">
          <div className="grid-title-wrap">
            <h2 className="grid-title">Our Collection</h2>
            <p className="grid-subtitle">Discover the latest styles from Adidas</p>
          </div>
          <div className="grid-filters">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="product-grid">
          {filtered.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => onProductClick(product)}
              onAddToCart={() => onAddToCart(product)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onClick, onAddToCart }) {
  const [hovered, setHovered] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart();
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className="product-card"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="product-card-img-wrap">
        {product.tag && (
          <span className={`product-card-tag ${product.tag === 'New' ? 'tag-blue' : product.tag === 'Hot' ? 'tag-red' : ''}`}>
            {product.tag}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="product-card-img"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x220/f5f5f0/000000?text=${encodeURIComponent(product.name)}`;
          }}
        />
        {hovered && (
          <button className="quick-add-btn" onClick={handleAdd}>
            {added ? '✓ Added' : 'Quick Add'}
          </button>
        )}
      </div>
      <div className="product-card-info">
        <div className="product-card-top">
          <p className="product-card-category">{product.category}</p>
          <div className="product-card-color-dot" style={{ background: product.colorHex }} />
        </div>
        <p className="product-card-name">{product.name}</p>
        <p className="product-card-sub">{product.subtitle}</p>
        <p className="product-card-price">${product.price}</p>
      </div>
    </div>
  );
}
