import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';

export default function Footer() {
  const { t, notify } = useBlossom();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      notify(t.footer.badEmail, 'error');
      return;
    }
    notify(t.footer.subscribed, 'success');
    setEmail('');
  };

  return (
    <footer className="blossom-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark">{t.brand}</div>
            <p className="hero-copy">{t.footer.tagline}</p>
          </div>

          <div>
            <h4 className="font-editorial">{t.footer.navTitle}</h4>
            <div className="checkout-form">
              <Link to="/">{t.nav.home}</Link>
              <Link to="/catalog">{t.nav.catalog}</Link>
              <Link to="/favorites">{t.nav.favorites}</Link>
              <Link to="/about">{t.nav.about}</Link>
              <Link to="/contact">{t.nav.contact}</Link>
            </div>
          </div>

          <div>
            <h4 className="font-editorial">{t.footer.contactTitle}</h4>
            <p>{t.footer.address}</p>
            <p>+998 90 987 65 43</p>
            <p>Telegram: @floristicmagazin_bot</p>
            <p>{t.footer.hours}</p>
          </div>

          <div>
            <h4 className="font-editorial">{t.footer.newsletterTitle}</h4>
            <form onSubmit={handleSubscribe} className="checkout-form">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">{t.footer.subscribeBtn}</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.rights}</span>
          <span>{t.footer.demoNote}</span>
        </div>
      </div>
    </footer>
  );
}