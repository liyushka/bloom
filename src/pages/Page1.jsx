import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';
import Card from '../components/Card.jsx';
import Ribbon from '../components/Ribbon.jsx';

const TESTIMONIALS = [
  { name: 'Kamola R.', city: 'Tashkent', quote: 'Arrived in 50 minutes with crisp stems and a rich, editorial palette.' },
  { name: 'Azizbek T.', city: 'Samarkand', quote: 'The coral roses and hatbox felt genuinely couture. Zero generic wrapping.' },
  { name: 'Dilnoza M.', city: 'Tashkent', quote: 'Ordered wedding florals here — every table looked balanced and lush.' },
];

const GALLERY_PHOTOS = [
  'https://i.pinimg.com/736x/ab/3c/56/ab3c56abfc26612da1af6b2b167bcc1a.jpg',
  'https://i.pinimg.com/1200x/be/8d/d6/be8dd609609685c6c0bc3a8d756e0e4f.jpg',
  'https://i.pinimg.com/736x/57/25/9e/57259edfbf35c00882c9d8470a624024.jpg',
  'https://i.pinimg.com/736x/ac/39/07/ac390772bb2747750d36ed10e25b970c.jpg',
  'https://i.pinimg.com/1200x/05/63/92/0563926c2abad269be041400bf542d48.jpg',
  'https://i.pinimg.com/1200x/a4/c4/6a/a4c46aa1dee01d9857a329cb638807c9.jpg',
];

export default function Page1() {
  const { products, t, addToCart } = useBlossom();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const categories = ['Roses', 'Tulips', 'Peonies', 'Mixed Bouquets', 'Luxury Bouquets', 'Wedding Flowers', 'Seasonal Flowers', 'Gifts'];

  return (
    <div>
      {/* 1-7. Editorial Hero */}
      <section className="band-olive" style={{ position: 'relative' }}>
        <span className="blossom-petal" style={{ top: '12%', left: '6%' }} aria-hidden="true" />
        <span className="blossom-petal" style={{ top: '76%', left: '46%', animationDelay: '3s' }} aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <p className="card-meta">BLOSSOM ATELIER • TASHKENT</p>
            <h1 className="hero-title">Flowers Sculpted With Editorial Intention</h1>
            <p className="hero-copy">
              Boutique stems, seasonal compositions, and temperature-controlled courier delivery crafted for unforgettable moments.
            </p>
            <div className="btn-row">
              <Link to="/catalog" className="btn-primary">{t.actions.shopNow}</Link>
              <Link to="/about" className="btn-secondary">{t.actions.explore}</Link>
            </div>
          </div>
          <div className="hero-media">
            <img
              src="https://i.pinimg.com/1200x/05/63/92/0563926c2abad269be041400bf542d48.jpg"
              alt="BLOSSOM signature floral composition"
            />
          </div>
        </div>
      </section>

      <Ribbon />

      {/* 8. Popular Categories */}
      <section className="band-sage">
        <div className="container">
          <div className="section-header">
            <h2>Popular Categories</h2>
            <Link to="/catalog" className="btn-secondary">{t.actions.explore}</Link>
          </div>
          <div className="grid-4">
            {categories.map((cat, idx) => (
              <Link
                key={cat}
                to={`/catalog?category=${encodeURIComponent(cat)}`}
                className="blossom-card"
                style={{ padding: '20px' }}
              >
                <span className="card-meta">0{idx + 1}</span>
                <h3 className="card-title">{t.categories[cat] || cat}</h3>
                <span className="muted-price">Browse stems →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Best-Selling Bouquets */}
      <section className="band-peach">
        <div className="container">
          <div className="section-header">
            <h2>Best-Selling Bouquets</h2>
            <Link to="/catalog" className="btn-primary">{t.actions.shopNow}</Link>
          </div>
          <div className="grid-4">
            {bestSellers.map((p) => (
              <Card key={p.id} product={p} onInspect={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. New Arrivals */}
      <section className="band-pink">
        <div className="container">
          <div className="section-header">
            <h2>New Arrivals</h2>
            <Link to="/catalog" className="btn-secondary">{t.actions.explore}</Link>
          </div>
          <div className="grid-4">
            {newArrivals.map((p) => (
              <Card key={p.id} product={p} onInspect={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 11-12. Featured & Seasonal Collections */}
      <section className="band-green">
        <div className="container">
          <div className="section-header">
            <h2>Featured & Seasonal Edit</h2>
            <Link to="/about" className="btn-primary">Delivery Zones</Link>
          </div>
          <div className="grid-4">
            {featured.map((p) => (
              <Card key={p.id} product={p} onInspect={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* 13-15. Why Choose BLOSSOM, Testimonials, Promo */}
      <section className="band-olive">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose BLOSSOM</h2>
          </div>
          <div className="grid-3" style={{ marginBottom: '36px' }}>
            <div className="stat-card">
              <h3 className="card-title">Direct Farm Sourcing</h3>
              <p>Stems arrive chilled from partner growers without long warehouse delays.</p>
            </div>
            <div className="stat-card">
              <h3 className="card-title">Architectural Balance</h3>
              <p>Every bouquet is composed for silhouette, contrast, and 7+ day vase life.</p>
            </div>
            <div className="stat-card">
              <h3 className="card-title">Instant Telegram Dispatch</h3>
              <p>Orders route straight to our florists with live status tracking.</p>
            </div>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((item) => (
              <article key={item.name} className="blossom-card" style={{ padding: '20px' }}>
                <p>“{item.quote}”</p>
                <strong>{item.name}</strong>
                <span className="muted-price">{item.city}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 16-17. Gallery & Promo */}
      <section className="band-sage">
        <div className="container">
          <div className="section-header">
            <h2>Atelier Lookbook</h2>
            <Link to="/contact" className="btn-primary">Custom Orders</Link>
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
              <h3 className="font-editorial">{selectedProduct.i18n?.en?.name}</h3>
              <button type="button" className="btn-ghost" onClick={() => setSelectedProduct(null)}>✕</button>
            </div>
            <img src={selectedProduct.image} alt={selectedProduct.i18n?.en?.name} style={{ width: '100%', maxHeight: '320px', borderRadius: '12px', marginBottom: '14px' }} />
            <p>{selectedProduct.i18n?.en?.desc}</p>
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