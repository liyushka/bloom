import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';

export default function Footer() {
  const { t, notify } = useBlossom();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      notify('Enter a valid email address', 'error');
      return;
    }
    notify('Subscribed to BLOSSOM seasonal notes', 'success');
    setEmail('');
  };

  return (
    <footer className="blossom-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark">{t.brand}</div>
            <p className="hero-copy">
              Editorial flower boutique in Tashkent crafting seasonal bouquets, wedding florals, and same-day courier gifts.
            </p>
          </div>

          <div>
            <h4 className="font-editorial">Navigation</h4>
            <div className="checkout-form">
              <Link to="/">{t.nav.home}</Link>
              <Link to="/catalog">{t.nav.catalog}</Link>
              <Link to="/favorites">{t.nav.favorites}</Link>
              <Link to="/about">{t.nav.about}</Link>
              <Link to="/contact">{t.nav.contact}</Link>
            </div>
          </div>

          <div>
            <h4 className="font-editorial">Contact</h4>
            <p>Tashkent, Amir Temur Ave 108</p>
            <p>+998 90 987 65 43</p>
            <p>Telegram: @floristicmagazin_bot</p>
            <p>Daily: 08:00 – 22:00</p>
          </div>

          <div>
            <h4 className="font-editorial">Newsletter</h4>
            <form onSubmit={handleSubscribe} className="checkout-form">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 BLOSSOM Boutique. All rights reserved.</span>
          <span>Demo storage via localStorage • Payments: Cash & Card on delivery</span>
        </div>
      </div>
    </footer>
  );
}