import React, { useMemo, useState } from 'react';
import { useBlossom } from '../main.jsx';

const CONTACT_FAQS = [
  {
    q: 'Can I request a custom color palette for a bouquet?',
    a: 'Yes. Mention your preferred stems or wrap style in the form below or directly inside the cart comment field before checkout.',
  },
  {
    q: 'How do I open the checkout drawer?',
    a: 'Click the bag icon in the top navigation bar from any page to review quantities, delivery fee, and payment on delivery.',
  },
  {
    q: 'Where can I verify my recent demo orders?',
    a: 'Open the Admin tab, sign in with the demo credentials (salom / 0000), and inspect the Orders and Sales Statistics views.',
  },
];

export default function Page5() {
  const { t, cart, setCartOpen, notify } = useBlossom();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState(null);

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.priceUzs * item.qty, 0),
    [cart]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);

    if (form.name.trim().length < 2) {
      setStatus({ type: 'error', text: 'Please enter your full name (at least 2 characters).' });
      return;
    }
    if (!/[0-9+()\s-]{7,}/.test(form.phone.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid phone number.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (form.message.trim().length < 10) {
      setStatus({ type: 'error', text: 'Please include at least 10 characters in your message.' });
      return;
    }

    setStatus({
      type: 'success',
      text: 'Inquiry received locally. For urgent same-day bouquets, message @floristicmagazin_bot or call our desk.',
    });
    notify('Contact message validated and recorded', 'success');
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div>
      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="card-meta">CLIENT CONCIERGE • TASHKENT</p>
              <h2>{t.nav.contact}</h2>
            </div>
            <button type="button" className="btn-primary" onClick={() => setCartOpen(true)}>
              {t.actions.checkout} ({cart.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>

          <div className="grid-2">
            <div className="stat-card" style={{ padding: '26px' }}>
              <h3 className="card-title" style={{ marginTop: 0 }}>Send a Message</h3>
              <p className="muted-price">
                Event florals, corporate gifting, or questions about stem availability.
              </p>

              <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                <input
                  type="text"
                  placeholder="Customer name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone number (+998 ...) *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <textarea
                  rows="4"
                  placeholder="Tell us about your occasion, date, or bouquet request *"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />

                {status && (
                  <div className={status.type === 'error' ? 'alert-error' : 'order-confirmation-box'}>
                    {status.text}
                  </div>
                )}

                <button type="submit" className="btn-primary full-width">
                  Send Inquiry
                </button>
              </form>
            </div>

            <div className="checkout-form">
              <div className="stat-card" style={{ padding: '24px' }}>
                <h3 className="card-title" style={{ marginTop: 0 }}>Business Information</h3>
                <p><strong>Boutique:</strong> BLOSSOM Floral Atelier</p>
                <p><strong>Address:</strong> Amir Temur Ave 108, Tashkent</p>
                <p><strong>Phone:</strong> +998 90 987 65 43</p>
                <p><strong>Working Hours:</strong> Monday – Sunday, 08:00 – 22:00</p>
                <div className="btn-row" style={{ marginTop: '12px' }}>
                  <a
                    href="https://t.me/floristicmagazin_bot"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                  >
                    Telegram Bot
                  </a>
                  <a
                    href="https://t.me/demodayblossom_bot"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-ghost"
                  >
                    @demodayblossom_bot
                  </a>
                </div>
              </div>

              <div className="stat-card" style={{ padding: '24px' }}>
                <h3 className="card-title" style={{ marginTop: 0 }}>Checkout Snapshot</h3>
                <p>
                  Items in cart: <strong>{cart.reduce((s, i) => s + i.qty, 0)}</strong>
                </p>
                <p>
                  Subtotal: <strong>{cartSubtotal.toLocaleString()} {t.currency}</strong>
                </p>
                <p className="muted-price">
                  Payment options: Cash or Card on delivery. Orders save to localStorage and trigger the Vercel Telegram endpoint when configured.
                </p>
                <button type="button" className="btn-primary" onClick={() => setCartOpen(true)}>
                  Open Checkout Drawer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="band-sage">
        <div className="container">
          <div className="section-header">
            <h2>Customer Support FAQ</h2>
          </div>
          <div className="grid-3">
            {CONTACT_FAQS.map((item) => (
              <article key={item.q} className="blossom-card" style={{ padding: '20px' }}>
                <h3 className="card-title">{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}