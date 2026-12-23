import React from 'react';
import { useBlossom } from '../main.jsx';

export default function Card({ product, onInspect }) {
  const { lang, t, favorites, toggleFavorite, addToCart } = useBlossom();
  const isFav = favorites.includes(product.id);
  const localized = product.i18n?.[lang] || product.i18n?.en || { name: 'Bouquet', desc: '' };
  const categoryLabel = t.categories[product.category] || product.category;

  return (
    <article className="blossom-card">
      <div className="card-media">
        <img
          src={product.image}
          alt={localized.name}
          loading="lazy"
          onClick={() => onInspect && onInspect(product)}
        />
        <button
          type="button"
          className="fav-btn"
          aria-label="Toggle favorite"
          onClick={() => toggleFavorite(product.id)}
        >
          {isFav ? '♥' : '♡'}
        </button>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span>{categoryLabel}</span>
          <span>{product.available ? t.actions.inStock : t.actions.outOfStock}</span>
        </div>

        <h3 className="card-title">{localized.name}</h3>
        <p className="muted-price">{localized.desc}</p>

        <div className="card-price">
          {Number(product.priceUzs).toLocaleString()} {t.currency}
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn-primary"
            disabled={!product.available}
            onClick={() => addToCart(product, 1)}
          >
            {t.actions.addToCart}
          </button>
          <button type="button" className="btn-secondary" onClick={() => onInspect && onInspect(product)}>
            {t.actions.details}
          </button>
        </div>
      </div>
    </article>
  );
}