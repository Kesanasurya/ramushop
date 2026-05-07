import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { dark, toggleTheme } = useTheme();
  const { totalItems, toggleCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(id);
    if (el) {
      const offset = document.querySelector('.navbar')?.offsetHeight || 80;
      window.scrollTo({ top: el.offsetTop - offset, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#" className="logo">
          <span className="logo-emoji">🍌</span>
          <span>Ramu Shop</span>
        </a>

        <div className={`nav-menu${menuOpen ? ' active' : ''}`}>
          {['home', 'products', 'about', 'contact'].map((s) => (
            <a
              key={s}
              href={`#${s}`}
              className="nav-link"
              onClick={(e) => handleNavClick(e, `#${s}`)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="icon-btn theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
          >
            <i className={`fa-solid ${dark ? 'fa-sun' : 'fa-moon'}`}></i>
          </button>

          <button
            className="icon-btn cart-btn"
            onClick={toggleCart}
            aria-label="Open Cart"
          >
            <i className="fa-solid fa-shopping-cart"></i>
            <span className="cart-badge">{totalItems}</span>
          </button>

          <button
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Open Menu"
          >
            <i className={`fa-solid ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </nav>
  );
}
