import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useBlossom } from '../main.jsx';

export default function Header() {
  const {
    theme,
    setTheme,
    lang,
    setLang,
    t,
    favorites,
    cart,
    setCartOpen,
    adminAuthed,
    setAdminAuthed,
    setLoginModalOpen,
    motionPaused,
    setMotionPaused,
  } = useBlossom();

  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <header className="blossom-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand-mark" onClick={() => setMenuOpen(false)}>
          {t.brand}
        </NavLink>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>{t.nav.home}</NavLink>
          <NavLink to="/catalog" onClick={() => setMenuOpen(false)}>{t.nav.catalog}</NavLink>
          <NavLink to="/favorites" onClick={() => setMenuOpen(false)}>{t.nav.favorites}</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>{t.nav.about}</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</NavLink>
          <NavLink to="/admin" onClick={() => setMenuOpen(false)}>{t.nav.admin}</NavLink>
        </nav>

        <div className="header-actions">
          <select
            className="lang-select"
            aria-label="Language"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="en">EN</option>
            <option value="ru">RU</option>
            <option value="uz">UZ</option>
          </select>

          <button type="button" className="icon-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === 'light' ? '☾' : '☀'}
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setMotionPaused((prev) => !prev)}
            title="Toggle snow & petals"
          >
            {motionPaused ? '❄ off' : '❄'}
          </button>

          <NavLink to="/favorites" className="icon-btn" title={t.nav.favorites}>
            ♥ {favorites.length}
          </NavLink>

          <button type="button" className="icon-btn" onClick={() => setCartOpen(true)} title={t.actions.cart}>
            🛍 {cartCount}
          </button>

          {adminAuthed ? (
            <button type="button" className="icon-btn" onClick={() => setAdminAuthed(false)}>
              {t.actions.logout}
            </button>
          ) : (
            <button type="button" className="icon-btn" onClick={() => setLoginModalOpen(true)}>
              {t.actions.login}
            </button>
          )}

          <button
            type="button"
            className="burger-btn"
            aria-label="Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}