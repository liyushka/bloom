import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';
import Card from '../components/Card.jsx';
import Ribbon from '../components/Ribbon.jsx';

const HERO_PHOTO = 'https://i.pinimg.com/736x/77/e1/0b/77e10b4e1e65259a68d87e43bcfd7d72.jpg';

const GALLERY_PHOTOS = [
  'https://i.pinimg.com/736x/ab/3c/56/ab3c56abfc26612da1af6b2b167bcc1a.jpg',
  'https://i.pinimg.com/1200x/be/8d/d6/be8dd609609685c6c0bc3a8d756e0e4f.jpg',
  'https://i.pinimg.com/736x/57/25/9e/57259edfbf35c00882c9d8470a624024.jpg',
  'https://i.pinimg.com/736x/ac/39/07/ac390772bb2747750d36ed10e25b970c.jpg',
  'https://i.pinimg.com/1200x/05/63/92/0563926c2abad269be041400bf542d48.jpg',
  'https://i.pinimg.com/1200x/a4/c4/6a/a4c46aa1dee01d9857a329cb638807c9.jpg',
];

const CATEGORIES = [
  'Roses',
  'Tulips',
  'Peonies',
  'Mixed Bouquets',
  'Luxury Bouquets',
  'Wedding Flowers',
  'Seasonal Flowers',
  'Gifts',
];

export default function Page1() {
  const { products, lang, t, addToCart } = useBlossom();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      <section className="editorial-hero">
        <div className="editorial-hero-copy">
          <div className="hero-kicker">
            <span>{t.home.kicker}</span>
            <span className="hero-badge">🌷 🦢 {t.home.seasonBadge}</span>
          </div>
          <h1 className="hero-title">
            <span>Blossom</span>
            {t.home.heroTitle}
          </h1>
          <p className="hero-copy">{t.home.heroCopy}</p>
          <div className="btn-row">
            <Link to="/catalog" className="btn-primary">{t.actions.shopNow}</Link>
            <Link to="/about" className="btn-secondary">{t.actions.explore}</Link>
          </div>
          <div className="hero-strip">
            <div><strong>60–90 min</strong><span>{t.home.stripDelivery}</span></div>
            <div><strong>7+ days</strong><span>{t.home.stripFresh}</span></div>
            <div><strong>Telegram</strong><span>{t.home.stripDispatch}</span></div>
          </div>
        </div>
        <div className="editorial-hero-photo">
          <img src={HERO_PHOTO} alt="BLOSSOM editorial hero floral arrangement" />
        </div>
      </section>

      <Ribbon />

      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>🌷 {t.home.categoriesTitle}</h2>
            <Link to="/catalog" className="btn-secondary">{t.actions.explore}</Link>
          </div>
          <div className="grid-4">
            {CATEGORIES.map((cat, idx) => (
              <Link
                key={cat}
                to={`/catalog?category=${encodeURIComponent(cat)}`}
                className="blossom-card"
                style={{ padding: '22px' }}
              >
                <span className="card-meta">0{idx + 1}</span>
                <h3 className="card-title">{t.categories[cat] || cat}</h3>
                <span className="muted-price">{t.home.browseStems} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band-peach">
        <div className="container">
          <div className="section-header">
            <h2>🌸 {t.home.bestSellers}</h2>
            <Link to="/catalog" className="btn-primary">{t.actions.shopNow}</Link>
          </div>
          <div className="grid-4">
            {bestSellers.map((p) => (
              <Card key={p.id} product={p} onInspect={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      <section className="band-pink">
        <div className="container">
          <div className="section-header">
            <h2>🪷 {t.home.newArrivals}</h2>
            <Link to="/catalog" className="btn-secondary">{t.actions.explore}</Link>
          </div>
          <div className="grid-4">
            {newArrivals.map((p) => (
              <Card key={p.id} product={p} onInspect={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      <section className="band-green">
        <div className="container">
          <div className="section-header">
            <h2>🦢 {t.home.featuredTitle}</h2>
            <Link to="/about" className="btn-primary">{t.home.deliveryZones}</Link>
          </div>
          <div className="grid-4">
            {featured.map((p) => (
              <Card key={p.id} product={p} onInspect={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>{t.home.whyTitle}</h2>
          </div>
          <div className="grid-3" style={{ marginBottom: '36px' }}>
            {t.home.reasons.map((r) => (
              <div key={r.title} className="stat-card">
                <h3 className="card-title">{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>

          <div className="grid-3">
            {t.home.testimonials.map((item) => (
              <article key={item.name} className="blossom-card" style={{ padding: '22px' }}>
                <p>“{item.quote}”</p>
                <strong>{item.name}</strong>
                <span className="muted-price">{item.city}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band-sage">
        <div className="container">
          <div className="section-header">
            <h2>{t.home.lookbook}</h2>
            <Link to="/contact" className="btn-primary">{t.home.customOrders}</Link>
          </div>
          <div className="grid-3">
            {GALLERY_PHOTOS.map((src, i) => (
              <div key={src} className="blossom-card" style={{ aspectRatio: '4 / 5' }}>
                <img src={src} alt={`BLOSSOM lookbook ${i + 1}`} style={{ width: '100%', height: '100%' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <div className="blossom-drawer-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h3 className="font-editorial">{selectedProduct.i18n?.[lang]?.name || selectedProduct.i18n?.en?.name}</h3>
              <button type="button" className="btn-ghost" onClick={() => setSelectedProduct(null)}>✕</button>
            </div>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.i18n?.[lang]?.name || selectedProduct.i18n?.en?.name}
              style={{ width: '100%', maxHeight: '320px', marginBottom: '14px' }}
            />
            <p>{selectedProduct.i18n?.[lang]?.desc || selectedProduct.i18n?.en?.desc}</p>
            <p><strong>{Number(selectedProduct.priceUzs).toLocaleString()} {t.currency}</strong></p>
            <button
              type="button"
              className="btn-primary full-width"
              onClick={() => {
                addToCart(selectedProduct, 1);
                setSelectedProduct(null);
              }}
            >
              {t.actions.addToCart}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}