import { useState } from 'react';
import logoAdidas from '../assets/image/logo adidas.png';
import './Navbar.css';

export default function Navbar({ onCartClick, cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <a href="#" className="navbar-logo" aria-label="Adidas Home">
          <img src={logoAdidas} alt="Adidas" className="navbar-logo-img" />
        </a>

        {/* Nav Links */}
        <ul className="navbar-links">
          <li><a href="#" className="active">Home</a></li>
          <li><a href="#sport">Sport</a></li>
          <li><a href="#collections">Style</a></li>
        </ul>

        {/* Right: Search + Icons */}
        <div className="navbar-actions">
          <div className="navbar-search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Search..." aria-label="Search" />
          </div>
          <button className="icon-btn" aria-label="Wishlist">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          </button>
          <button className="icon-btn cart-btn" aria-label="Cart" onClick={onCartClick}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button className="hamburger" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <ul>
            <li><a href="#" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#sport" onClick={() => setMenuOpen(false)}>Sport</a></li>
            <li><a href="#collections" onClick={() => setMenuOpen(false)}>Style</a></li>
          </ul>
        </div>
      )}
    </nav>
  );
}
