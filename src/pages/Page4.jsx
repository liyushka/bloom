import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';
import Ribbon from '../components/Ribbon.jsx';

const DELIVERY_ZONES = [
  { zone: 'Central Tashkent (Mirzo Ulugbek, Yakkasaray, Yunusabad)', window: '60 – 90 min', price: '35,000 UZS' },
  { zone: 'Outer Tashkent Districts & Sergeli', window: '90 – 150 min', price: '55,000 UZS' },
  { zone: 'Boutique Pickup (Amir Temur Ave 108)', window: 'Ready in 30 min', price: 'Free' },
  { zone: 'Scheduled VIP / Wedding Event Fleet', window: 'Exact slot', price: 'Custom quote' },
];

const FAQS = [
  {
    q: 'How do you keep stems fresh during winter courier delivery?',
    a: 'Every bouquet leaves our atelier in hydrated sleeves inside insulated thermal bags, with a handwritten care card and flower food packet.',
  },
  {
    q: 'Can I schedule delivery for a specific date and time?',
    a: 'Yes. Select your preferred delivery date and window inside the slide-out cart checkout before submitting.',
  },
  {
    q: 'Which payment methods are supported?',
    a: 'Cash and card on delivery are supported in UZS. Online card gateways are not simulated in this demo build.',
  },
  {
    q: 'Are orders and products stored in a shared database?',
    a: 'No. This demo uses browser-local localStorage for products, favorites, cart, and orders, while new orders can notify Telegram via the Vercel serverless API.',
  },
];

export default function Page4() {
  const { t } = useBlossom();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div>
      <section className="band-sage" style={{ position: 'relative' }}>
        <span className="blossom-petal" style={{ top: '18%', right: '8%' }} aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <p className="card-meta">STORY • CRAFT • LOGISTICS</p>
            <h1 className="hero-title">{t.nav.about}</h1>
            <p className="hero-copy">
              BLOSSOM began as an editorial flower studio focused on sculptural proportion, rich botanical contrast, and reliable same-day delivery across Tashkent.
            </p>
            <div className="btn-row">
              <Link to="/catalog" className="btn-primary">{t.actions.shopNow}</Link>
              <Link to="/contact" className="btn-secondary">Contact Atelier</Link>
            </div>
          </div>
          <div className="hero-media">
            <img
              src="https://i.pinimg.com/736x/ac/39/07/ac390772bb2747750d36ed10e25b970c.jpg"
              alt="BLOSSOM florists preparing a botanical bouquet"
            />
          </div>
        </div>
      </section>

      <section className="band-peach">
        <div className="container">
          <div className="section-header">
            <h2>Philosophy & Bouquet Preparation</h2>
          </div>
          <div className="grid-3">
            <article className="blossom-card" style={{ padding: '22px' }}>
              <span className="card-meta">01 • SELECTION</span>
              <h3 className="card-title">Flower Selection</h3>
              <p>We inspect petal density, stem hydration, and color harmony across roses, tulips, peonies, and seasonal branches.</p>
            </article>
            <article className="blossom-card" style={{ padding: '22px' }}>
              <span className="card-meta">02 • FLORISTS</span>
              <h3 className="card-title">Our Florists</h3>
              <p>Editorial designers balance negative space, linen or hatbox textures, and natural movement without rigid filler.</p>
            </article>
            <article className="blossom-card" style={{ padding: '22px' }}>
              <span className="card-meta">03 • PREPARATION</span>
              <h3 className="card-title">Bouquet Preparation</h3>
              <p>Stems are freshly conditioned, spiral-tied, photographed prior to dispatch, and logged in our order queue.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>Delivery Zones & Pricing</h2>
          </div>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Zone / Option</th>
                <th>Estimated Window</th>
                <th>Fee (UZS)</th>
              </tr>
            </thead>
            <tbody>
              {DELIVERY_ZONES.map((row) => (
                <tr key={row.zone}>
                  <td><strong>{row.zone}</strong></td>
                  <td>{row.window}</td>
                  <td>{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Ribbon />

      <section className="band-pink">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="checkout-form">
            {FAQS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.q} className="stat-card">
                  <button
                    type="button"
                    className="btn-ghost full-width"
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700 }}
                    onClick={() => setOpenFaq(expanded ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span>{expanded ? '−' : '+'}</span>
                  </button>
                  {expanded && <p style={{ marginTop: '12px', marginBottom: 0 }}>{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}