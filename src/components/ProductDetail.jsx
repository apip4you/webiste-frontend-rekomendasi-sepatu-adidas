import { useState } from 'react';
import './ProductDetail.css';

const SIZES = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12];

export default function ProductDetail({ product, onClose, onAddToCart }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    if (!selectedSize) return;
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-modal" onClick={e => e.stopPropagation()}>
        {/* Close */}
        <button className="detail-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Image */}
        <div className="detail-img-wrap">
          <img
            src={product.image}
            alt={product.name}
            className="detail-img"
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/500x400/f5f5f0/000000?text=${encodeURIComponent(product.name)}`;
            }}
          />
        </div>

        {/* Info */}
        <div className="detail-info">
          <p className="detail-category">{product.category}</p>
          <h2 className="detail-name">{product.name}</h2>
          <p className="detail-subtitle">{product.subtitle}</p>
          <p className="detail-price">${product.price}</p>
          <p className="detail-desc">{product.description}</p>

          {/* Colors */}
          <div className="detail-colors">
            <p className="detail-label">Color</p>
            <div className="detail-swatches">
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  className={`detail-swatch ${selectedColor === i ? 'active' : ''}`}
                  style={{ background: c }}
                  onClick={() => setSelectedColor(i)}
                  aria-label={`Color ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="detail-sizes">
            <p className="detail-label">
              Select Size {selectedSize && <span className="selected-size">— US {selectedSize}</span>}
            </p>
            <div className="size-grid">
              {SIZES.map(size => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <button
            className={`detail-add-btn ${!selectedSize ? 'disabled' : ''}`}
            onClick={handleAdd}
            disabled={!selectedSize}
          >
            {added ? '✓ Added to Cart' : selectedSize ? 'Add to Cart' : 'Select a Size'}
          </button>
        </div>
      </div>
    </div>
  );
}
