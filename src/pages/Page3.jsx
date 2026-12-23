import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom } from '../main.jsx';
import Card from '../components/Card.jsx';

export default function Page3() {
  const { products, favorites, toggleFavorite, addToCart, t } = useBlossom();
  const [inspectProduct, setInspectProduct] = useState(null);

  const savedProducts = useMemo(
    () => products.filter((item) => favorites.includes(item.id)),
    [products, favorites]
  );

  const totalSavedValue = useMemo(
    () => savedProducts.reduce((sum, item) => sum + Number(item.priceUzs || 0), 0),
    [savedProducts]
  );

  const handleMoveAllToCart = () => {
    const availableItems = savedProducts.filter((item) => item.available);
    availableItems.forEach((item) => addToCart(item, 1));
  };

  return (
    <section className="band-olive">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="card-meta">CURATED WISHLIST • LOCALSTORAGE</p>
            <h2>{t.nav.favorites}</h2>
          </div>
          <div className="btn-row">
            <span className="btn-secondary">
              ♥ {savedProducts.length}
            </span>
            {savedProducts.length > 0 && (
              <>
                <button type="button" className="btn-primary" onClick={handleMoveAllToCart}>
                  {t.actions.addToCart} (All)
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => savedProducts.forEach((item) => toggleFavorite(item.id))}
                >
                  {t.actions.clear}
                </button>
              </>
            )}
          </div>
        </div>

        {savedProducts.length === 0 ? (
          <div className="stat-card" style={{ padding: '42px', textAlign: 'center' }}>
            <h3 className="font-editorial" style={{ fontSize: '2rem', marginTop: 0 }}>
              Your favorites list is empty
            </h3>
            <p className="hero-copy" style={{ margin: '0 auto 24px' }}>
              Save roses, tulips, or luxury hatboxes while browsing so you can compare prices and order in one click.
            </p>
            <Link to="/catalog" className="btn-primary">
              {t.actions.explore}
            </Link>
          </div>
        ) : (
          <>
            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
              <div className="stat-card">
                <span className="card-meta">SAVED ITEMS</span>
                <h3 className="card-title">{savedProducts.length}</h3>
              </div>
              <div className="stat-card">
                <span className="card-meta">COMBINED VALUE</span>
                <h3 className="card-title">
                  {totalSavedValue.toLocaleString()} {t.currency}
                </h3>
              </div>
              <div className="stat-card">
                <span className="card-meta">PERSISTENCE</span>
                <h3 className="card-title">Browser localStorage</h3>
              </div>
            </div>

            <div className="grid-4">
              {savedProducts.map((product) => (
                <Card key={product.id} product={product} onInspect={setInspectProduct} />
              ))}
            </div>
          </>
        )}
      </div>

      {inspectProduct && (
        <div className="blossom-drawer-backdrop" onClick={() => setInspectProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h3 className="font-editorial">
                {inspectProduct.i18n?.en?.name || 'Bouquet'}
              </h3>
              <button type="button" className="btn-ghost" onClick={() => setInspectProduct(null)}>
                ✕
              </button>
            </div>
            <img
              src={inspectProduct.image}
              alt={inspectProduct.i18n?.en?.name || 'Bouquet'}
              style={{ width: '100%', maxHeight: '320px', borderRadius: '12px', marginBottom: '14px' }}
            />
            <p>{inspectProduct.i18n?.en?.desc}</p>
            <p>
              <strong>
                {Number(inspectProduct.priceUzs).toLocaleString()} {t.currency}
              </strong>
            </p>
            <div className="btn-row">
              <button
                type="button"
                className="btn-primary"
                disabled={!inspectProduct.available}
                onClick={() => {
                  addToCart(inspectProduct, 1);
                  setInspectProduct(null);
                }}
              >
                {t.actions.addToCart}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  toggleFavorite(inspectProduct.id);
                  setInspectProduct(null);
                }}
              >
                Remove from Favorites
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}