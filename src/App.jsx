import React, { useMemo, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { BlossomProvider, useBlossom } from './main.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Ribbon from './components/Ribbon.jsx';
import Page1 from './pages/Page1.jsx';
import Page2 from './pages/Page2.jsx';
import Page3 from './pages/Page3.jsx';
import Page4 from './pages/Page4.jsx';
import Page5 from './pages/Page5.jsx';
import Page6 from './pages/Page6.jsx';
import './App.css';

const SNOW_FLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 3.7) % 100}%`,
  size: `${4 + (i % 4) * 2}px`,
  duration: `${11 + (i % 7) * 2.5}s`,
  delay: `${-((i * 1.9) % 12)}s`,
  opacity: 0.18 + (i % 4) * 0.08,
}));

function CartDrawer({ onOrderSuccess }) {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    clearCart,
    t,
    orders,
    setOrders,
    setProducts,
    notify,
    sendTelegramNotification,
  } = useBlossom();

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    deliveryAddress: '',
    deliveryDate: '2026-12-25',
    deliveryTime: '14:00 - 16:00',
    deliveryMethod: 'Courier',
    paymentMethod: 'Cash',
    comment: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [lastOrder, setLastOrder] = useState(null);

  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.priceUzs * item.qty, 0), [cart]);
  const deliveryCost = cart.length === 0 ? 0 : form.deliveryMethod === 'Pickup' ? t.pickupFee : t.deliveryFee;
  const total = subtotal + deliveryCost;

  if (!cartOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting || cart.length === 0) return;
    setErrorMsg('');

    if (form.customerName.trim().length < 2) {
      setErrorMsg('Please enter customer name.');
      return;
    }
    if (form.customerPhone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (form.deliveryMethod === 'Courier' && form.deliveryAddress.trim().length < 5) {
      setErrorMsg('Please enter delivery address.');
      return;
    }

    setSubmitting(true);
    const now = new Date();
    const order = {
      id: `BLM-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`,
      ...form,
      deliveryAddress: form.deliveryMethod === 'Pickup' ? 'Boutique Pickup — Tashkent' : form.deliveryAddress.trim(),
      status: 'New',
      subtotalUzs: subtotal,
      deliveryUzs: deliveryCost,
      totalUzs: total,
      items: cart.map(({ id, name, qty, priceUzs }) => ({ id, name, qty, priceUzs })),
      telegramStatus: 'pending',
    };

    try {
      await sendTelegramNotification(order);
      order.telegramStatus = 'sent';
      notify(`Order #${order.id} placed & sent to Telegram`, 'success');
    } catch (err) {
      order.telegramStatus = 'failed';
      setErrorMsg(`Order saved locally, but Telegram failed: ${err.message}`);
      notify('Order saved locally; Telegram notification needs retry', 'error');
    }

    setOrders([order, ...orders]);
    setProducts((prev) =>
      prev.map((p) => {
        const bought = cart.find((c) => c.id === p.id);
        return bought ? { ...p, salesCount: (p.salesCount || 0) + bought.qty } : p;
      })
    );
    clearCart();
    setLastOrder(order);
    setSubmitting(false);
    if (onOrderSuccess) onOrderSuccess(order);
  };

  const handleRetryTelegram = async (order) => {
    setSubmitting(true);
    setErrorMsg('');
    try {
      await sendTelegramNotification(order);
      setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, telegramStatus: 'sent' } : o)));
      setLastOrder({ ...order, telegramStatus: 'sent' });
      notify('Telegram notification sent', 'success');
    } catch (err) {
      setErrorMsg(`Retry failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="blossom-drawer-backdrop" onClick={() => setCartOpen(false)}>
      <aside className="blossom-drawer" onClick={(e) => e.stopPropagation()} aria-label={t.actions.cart}>
        <div className="drawer-head">
          <h3 className="font-editorial">{t.actions.cart}</h3>
          <button type="button" className="btn-ghost" onClick={() => setCartOpen(false)}>
            ✕
          </button>
        </div>

        {lastOrder && cart.length === 0 && (
          <div className="order-confirmation-box">
            <strong>Order #{lastOrder.id} confirmed</strong>
            <p>Telegram status: {lastOrder.telegramStatus}</p>
            {lastOrder.telegramStatus === 'failed' && (
              <button type="button" className="btn-primary" disabled={submitting} onClick={() => handleRetryTelegram(lastOrder)}>
                {t.actions.retryTelegram}
              </button>
            )}
          </div>
        )}

        {cart.length === 0 ? (
          <div className="empty-box">
            <p>Your cart is currently empty.</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <strong>{item.name}</strong>
                    <div className="muted-price">{(item.priceUzs * item.qty).toLocaleString()} {t.currency}</div>
                    <div className="qty-controls">
                      <button type="button" onClick={() => updateCartQty(item.id, item.qty - 1)}>-</button>
                      <span>{item.qty}</span>
                      <button type="button" onClick={() => updateCartQty(item.id, item.qty + 1)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <form className="checkout-form" onSubmit={handleSubmit}>
              <h4 className="font-editorial">{t.actions.checkout}</h4>
              <input
                type="text"
                placeholder="Customer name *"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                required
              />
              <input
                type="tel"
                placeholder="Phone (+998 ...) *"
                value={form.customerPhone}
                onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                required
              />
              <select
                value={form.deliveryMethod}
                onChange={(e) => setForm({ ...form, deliveryMethod: e.target.value })}
              >
                <option value="Courier">Courier Delivery (35,000 UZS)</option>
                <option value="Pickup">Boutique Pickup (Free)</option>
              </select>
              {form.deliveryMethod === 'Courier' && (
                <input
                  type="text"
                  placeholder="Delivery address *"
                  value={form.deliveryAddress}
                  onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
                  required
                />
              )}
              <div className="two-col-inputs">
                <input
                  type="date"
                  value={form.deliveryDate}
                  onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Time window"
                  value={form.deliveryTime}
                  onChange={(e) => setForm({ ...form, deliveryTime: e.target.value })}
                  required
                />
              </div>
              <select
                value={form.paymentMethod}
                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
              >
                <option value="Cash">Cash</option>
                <option value="Card on delivery">Card on delivery</option>
              </select>
              <textarea
                rows="2"
                placeholder="Card message / courier comment"
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
              />

              {errorMsg && <div className="alert-error">{errorMsg}</div>}

              <div className="cart-totals">
                <div><span>Subtotal</span><strong>{subtotal.toLocaleString()} {t.currency}</strong></div>
                <div><span>Delivery</span><strong>{deliveryCost.toLocaleString()} {t.currency}</strong></div>
                <div className="grand-total"><span>Total</span><strong>{total.toLocaleString()} {t.currency}</strong></div>
              </div>

              <button type="submit" className="btn-primary full-width" disabled={submitting}>
                {submitting ? 'Sending...' : `${t.actions.checkout} — ${total.toLocaleString()} ${t.currency}`}
              </button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}

function AdminLoginModal() {
  const { loginModalOpen, setLoginModalOpen, setAdminAuthed, notify } = useBlossom();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!loginModalOpen) return null;

  const submit = (e) => {
    e.preventDefault();
    if (username.trim() === 'salom' && password === '0000') {
      setAdminAuthed(true);
      setLoginModalOpen(false);
      setError('');
      notify('Demo admin session active', 'success');
    } else {
      setError('Invalid demo credentials. Use salom / 0000.');
    }
  };

  return (
    <div className="blossom-drawer-backdrop" onClick={() => setLoginModalOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h3 className="font-editorial">BLOSSOM Admin Login</h3>
          <button type="button" className="btn-ghost" onClick={() => setLoginModalOpen(false)}>✕</button>
        </div>
        <p className="demo-warning">
          Demo credentials: <strong>salom</strong> / <strong>0000</strong>. Frontend-only demo auth is not production-secure.
        </p>
        <form onSubmit={submit} className="checkout-form">
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
          {error && <div className="alert-error">{error}</div>}
          <button type="submit" className="btn-primary full-width">Sign In</button>
        </form>
      </div>
    </div>
  );
}

function Shell() {
  const { pathname } = useLocation();
  const { motionPaused, toast } = useBlossom();
  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <div className={`blossom-shell ${motionPaused ? 'motion-paused' : ''}`}>
      <div className="blossom-snow-layer" aria-hidden="true">
        {SNOW_FLAKES.map((flake) => (
          <span
            key={flake.id}
            className="blossom-flake"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              opacity: flake.opacity,
            }}
          />
        ))}
      </div>

      {!isAdminRoute && <Header />}

      <main className="blossom-main">
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/catalog" element={<Page2 />} />
          <Route path="/favorites" element={<Page3 />} />
          <Route path="/about" element={<Page4 />} />
          <Route path="/contact" element={<Page5 />} />
          <Route path="/admin/*" element={<Page6 />} />
          <Route path="*" element={<Page1 />} />
        </Routes>
      </main>

      {!isAdminRoute && <Ribbon />}
      {!isAdminRoute && <Footer />}

      <CartDrawer />
      <AdminLoginModal />

      {toast && (
        <div className={`blossom-toast toast-${toast.type}`} role="status">
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return <Shell />;
}