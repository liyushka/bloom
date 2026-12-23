import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useBlossom } from '../main.jsx';
import Card from '../components/Card.jsx';

const CATEGORIES = [
  'All',
  'Roses',
  'Tulips',
  'Peonies',
  'Mixed Bouquets',
  'Luxury Bouquets',
  'Wedding Flowers',
  'Seasonal Flowers',
  'Gifts',
];

export default function Page2() {
  const { products, t, addToCart, toggleFavorite, favorites } = useBlossom();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [category, setCategory] = useState(CATEGORIES.includes(initialCategory) ? initialCategory : 'All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [activeProduct, setActiveProduct] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const text = `${p.i18n?.en?.name || ''} ${p.i18n?.ru?.name || ''} ${p.i18n?.uz?.name || ''} ${p.category}`.toLowerCase();
      return matchCat && (!q || text.includes(q));
    });

    if (sort === 'price-asc') return [...list].sort((a, b) => a.priceUzs - b.priceUzs);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.priceUzs - a.priceUzs);
    if (sort === 'popular') return [...list].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
    return list;
  }, [products, category, search, sort]);

  const selectCategory = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <section className="band-olive">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="card-meta">BOUTIQUE CATALOG</p>
            <h2>{t.nav.catalog}</h2>
          </div>
          <span className="muted-price">{filtered.length} compositions</span>
        </div>

        <div className="toolbar" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
          <input
            type="search"
            placeholder="Search bouquets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: '1 1 240px' }}
          />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Sort: Curated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="popular">Best Selling</option>
          </select>
        </div>

        <div className="btn-row" style={{ marginBottom: '28px' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={category === cat ? 'btn-primary' : 'btn-secondary'}
              onClick={() => selectCategory(cat)}
            >
              {t.categories[cat] || cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="stat-card">
            <h3>No bouquets match your filter</h3>
            <button type="button" className="btn-primary" onClick={() => { setSearch(''); selectCategory('All'); }}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid-4">
            {filtered.map((product) => (
              <Card key={product.id} product={product} onInspect={setActiveProduct} />
            ))}
          </div>
        )}
      </div>

      {activeProduct && (
        <div className="blossom-drawer-backdrop" onClick={() => setActiveProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <h3 className="font-editorial">{activeProduct.i18n?.en?.name}</h3>
              <button type="button" className="btn-ghost" onClick={() => setActiveProduct(null)}>✕</button>
            </div>
            <img
              src={activeProduct.image}
              alt={activeProduct.i18n?.en?.name}
              style={{ width: '100%', maxHeight: '340px', borderRadius: '12px', marginBottom: '14px' }}
            />
            <p className="card-meta">{t.categories[activeProduct.category] || activeProduct.category}</p>
            <p>{activeProduct.i18n?.en?.desc}</p>
            <p><strong>{Number(activeProduct.priceUzs).toLocaleString()} {t.currency}</strong></p>
            <div className="btn-row">
              <button
                type="button"
                className="btn-primary"
                disabled={!activeProduct.available}
                onClick={() => {
                  addToCart(activeProduct, 1);
                  setActiveProduct(null);
                }}
              >
                {t.actions.addToCart}
              </button>
              <button type="button" className="btn-secondary" onClick={() => toggleFavorite(activeProduct.id)}>
                {favorites.includes(activeProduct.id) ? '♥ Saved' : '♡ Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}