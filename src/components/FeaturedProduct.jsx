import { useState } from 'react';
import imgPredator from '../assets/image/adidas_predator_league_fg-removebg-preview.png';
import './FeaturedProduct.css';

const featured = {
  eyebrow: 'ADIDAS',
  name: 'PREDATOR LEAGUE FG',
  subtitle: "Men's Football Boots",
  price: 'Rp 1.580.000 – Rp 2.054.000 Pro',
  btnLabel: 'COMING SOON →',
  image: imgPredator,
  description: "Engineered for precision on firm ground. The Predator League FG features a Controlframe outsole and Hybridtouch upper with rubber elements for enhanced ball control and accuracy.",
};

export default function FeaturedProduct({ onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart && onAddToCart(featured);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="fp-section" id="sport">
      <div className="fp-orange-bar" />
      <div className="fp-inner">
        <div className="fp-text">
          <p className="fp-eyebrow">{featured.eyebrow}</p>
          <h2 className="fp-name">{featured.name}</h2>
          <p className="fp-price">{featured.price}</p>
          <button className="fp-btn" onClick={handleAdd}>
            {added ? '✓ ADDED' : featured.btnLabel}
          </button>
        </div>
        <div className="fp-img-wrap">
          <img src={featured.image} alt={featured.name} />
        </div>
      </div>
    </section>
  );
}
