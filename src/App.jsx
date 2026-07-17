import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BannerSection from './components/BannerSection';
import FeaturedProduct from './components/FeaturedProduct';
import ColorVariants from './components/ColorVariants';
import BestOfAdidas from './components/BestOfAdidas';
import InfoSection from './components/InfoSection';
import Footer from './components/Footer';
import ProductDetailPage from './components/ProductDetailPage';
import CartSidebar from './components/CartSidebar';
import './App.css';

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen]               = useState(false);
  const [cartItems, setCartItems]             = useState([]);

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="app">
      <Navbar onCartClick={() => setCartOpen(true)} cartCount={cartCount} />

      {selectedProduct ? (
        <ProductDetailPage
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      ) : (
        <>
          <main>
            <HeroSection onProductClick={setSelectedProduct} />
            <BannerSection />
            <FeaturedProduct onAddToCart={handleAddToCart} />
            <ColorVariants onProductClick={setSelectedProduct} />
            <BestOfAdidas onProductClick={setSelectedProduct} onAddToCart={handleAddToCart} />
            <InfoSection />
          </main>
          <Footer />
        </>
      )}

      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onRemove={handleRemoveFromCart}
      />
    </div>
  );
}

export default App;
