import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBlossom, INITIAL_PRODUCTS, INITIAL_ORDERS } from '../main.jsx';

const ORDER_STATUSES = [
  'New',
  'Confirmed',
  'Preparing',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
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

const EMPTY_FORM = {
  nameEn: '',
  nameRu: '',
  nameUz: '',
  descEn: '',
  category: 'Roses',
  priceUzs: '450000',
  image: 'https://i.pinimg.com/736x/ab/3c/56/ab3c56abfc26612da1af6b2b167bcc1a.jpg',
  available: true,
  featured: false,
  bestSeller: false,
  isNew: true,
};

export default function Page6() {
  const {
    products,
    orders,
    favorites,
    t,
    adminAuthed,
    setAdminAuthed,
    setLoginModalOpen,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    setOrders,
    sendTelegramNotification,
    notify,
    theme,
    setTheme,
  } = useBlossom();

  const [tab, setTab] = useState('dashboard');
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [orderFilter, setOrderFilter] = useState('All');
  const [retryingId, setRetryingId] = useState(null);

  const metrics = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const revenue = activeOrders.reduce((sum, o) => sum + Number(o.totalUzs || 0), 0);
    const uniqueCustomers = new Set(
      orders.map((o) => (o.customerPhone || o.customerName || '').trim().toLowerCase()).filter(Boolean)
    ).size;

    const topProducts = [...products]
      .sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0))
      .slice(0, 5);

    const monthlySales = [
      { month: 'Aug', total: 4120000 },
      { month: 'Sep', total: 5680000 },
      { month: 'Oct', total: 6340000 },
      { month: 'Nov', total: 7850000 },
      { month: 'Dec', total: Math.max(9200000, revenue) },
    ];

    return { revenue, uniqueCustomers, topProducts, monthlySales };
  }, [orders, products]);

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'All') return orders;
    return orders.filter((o) => o.status === orderFilter);
  }, [orders, orderFilter]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const price = Number(form.priceUzs);
    if (!form.nameEn.trim() || Number.isNaN(price) || price <= 0) {
      notify('Provide a product name and positive UZS price', 'error');
      return;
    }

    const payload = {
      category: form.category,
      priceUzs: price,
      image: form.image.trim() || INITIAL_PRODUCTS[0].image,
      available: Boolean(form.available),
      featured: Boolean(form.featured),
      bestSeller: Boolean(form.bestSeller),
      isNew: Boolean(form.isNew),
      i18n: {
        en: { name: form.nameEn.trim(), desc: form.descEn.trim() || 'Signature BLOSSOM bouquet.' },
        ru: { name: (form.nameRu || form.nameEn).trim(), desc: form.descEn.trim() || 'Авторский букет BLOSSOM.' },
        uz: { name: (form.nameUz || form.nameEn).trim(), desc: form.descEn.trim() || 'BLOSSOM mualliflik guldastasi.' },
      },
    };

    if (editingId) {
      updateProduct(editingId, payload);
      setEditingId(null);
    } else {
      addProduct(payload);
    }

    setForm(EMPTY_FORM);
    setTab('products');
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm({
      nameEn: product.i18n?.en?.name || '',
      nameRu: product.i18n?.ru?.name || '',
      nameUz: product.i18n?.uz?.name || '',
      descEn: product.i18n?.en?.desc || '',
      category: product.category,
      priceUzs: String(product.priceUzs),
      image: product.image,
      available: product.available,
      featured: product.featured,
      bestSeller: product.bestSeller,
      isNew: product.isNew,
    });
    setTab('add-product');
  };

  const handleRetryTelegram = async (order) => {
    setRetryingId(order.id);
    try {
      await sendTelegramNotification(order);
      setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, telegramStatus: 'sent' } : o)));
      notify(`Telegram sent for #${order.id}`, 'success');
    } catch (err) {
      notify(`Telegram retry failed: ${err.message}`, 'error');
    } finally {
      setRetryingId(null);
    }
  };

  if (!adminAuthed) {
    return (
      <section className="band-plum" style={{ minHeight: '85vh', display: 'grid', placeItems: 'center' }}>
        <div className="modal-card">
          <p className="card-meta">RESTRICTED WORKSPACE</p>
          <h2 className="font-editorial" style={{ marginTop: 0 }}>BLOSSOM Admin Panel</h2>
          <p className="demo-warning">
            Demo credentials: <strong>salom</strong> / <strong>0000</strong>. Frontend-only demo authentication is not production-secure.
          </p>
          <div className="btn-row" style={{ marginTop: '16px' }}>
            <button type="button" className="btn-primary" onClick={() => setLoginModalOpen(true)}>
              Open Login Modal
            </button>
            <Link to="/" className="btn-secondary">Return to Storefront</Link>
          </div>
        </div>
      </section>
    );
  }

  const maxMonthly = Math.max(...metrics.monthlySales.map((m) => m.total), 1);

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="brand-mark" style={{ marginBottom: '12px' }}>BLOSSOM ADMIN</div>
        {[
          ['dashboard', 'Dashboard'],
          ['products', 'Products'],
          ['add-product', editingId ? 'Edit Product' : 'Add Product'],
          ['orders', 'Orders'],
          ['customers', 'Customers'],
          ['favorites-stats', 'Favorites Statistics'],
          ['sales-stats', 'Sales Statistics'],
          ['settings', 'Settings'],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={`admin-nav-btn ${tab === key ? 'active' : ''}`}
            onClick={() => setTab(key)}
          >
            {label}
          </button>
        ))}

        <Link to="/" className="admin-nav-btn" style={{ marginTop: '12px' }}>
          ← Storefront
        </Link>

        <button
          type="button"
          className="btn-primary full-width"
          style={{ marginTop: 'auto' }}
          onClick={() => setAdminAuthed(false)}
        >
          {t.actions.logout}
        </button>
      </aside>

      <div className="admin-content band-olive">
        <div className="section-header">
          <div>
            <p className="card-meta">DEMO LOCALSTORAGE BACKOFFICE</p>
            <h2>{tab.replace('-', ' ').toUpperCase()}</h2>
          </div>
          <span className="muted-price">
            Shared production orders require a server database.
          </span>
        </div>

        {tab === 'dashboard' && (
          <>
            <div className="stats-grid">
              <div className="stat-card"><span>Total Products</span><h3>{products.length}</h3></div>
              <div className="stat-card"><span>Total Orders</span><h3>{orders.length}</h3></div>
              <div className="stat-card"><span>Total Customers</span><h3>{metrics.uniqueCustomers}</h3></div>
              <div className="stat-card">
                <span>Total Revenue</span>
                <h3>{metrics.revenue.toLocaleString()} {t.currency}</h3>
              </div>
            </div>

            <div className="grid-2" style={{ marginBottom: '24px' }}>
              <div className="stat-card">
                <h3 className="card-title">Monthly Sales (UZS)</h3>
                <div className="checkout-form">
                  {metrics.monthlySales.map((m) => (
                    <div key={m.month}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                        <strong>{m.month}</strong>
                        <span>{m.total.toLocaleString()} UZS</span>
                      </div>
                      <div style={{ backgroundColor: 'var(--bg-plum-band)', height: '12px', borderRadius: '999px', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${Math.round((m.total / maxMonthly) * 100)}%`,
                            height: '100%',
                            backgroundColor: 'var(--bg-accent-coral)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="stat-card">
                <h3 className="card-title">Best-Selling Products</h3>
                <table className="admin-table">
                  <thead>
                    <tr><th>Bouquet</th><th>Sold</th><th>Price</th></tr>
                  </thead>
                  <tbody>
                    {metrics.topProducts.map((p) => (
                      <tr key={p.id}>
                        <td>{p.i18n?.en?.name}</td>
                        <td>{p.salesCount || 0}</td>
                        <td>{Number(p.priceUzs).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="stat-card">
              <h3 className="card-title">Recent Orders</h3>
              <table className="admin-table">
                <thead>
                  <tr><th>Order #</th><th>Customer</th><th>Status</th><th>Telegram</th><th>Total</th></tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o.id}>
                      <td>#{o.id}</td>
                      <td>{o.customerName}</td>
                      <td>{o.status}</td>
                      <td>{o.telegramStatus || 'local'}</td>
                      <td>{Number(o.totalUzs).toLocaleString()} UZS</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 'products' && (
          <div className="stat-card" style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Photo</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td><img src={p.image} alt={p.i18n?.en?.name} style={{ width: '48px', height: '56px', borderRadius: '6px' }} /></td>
                    <td><strong>{p.i18n?.en?.name}</strong></td>
                    <td>{p.category}</td>
                    <td>{Number(p.priceUzs).toLocaleString()} UZS</td>
                    <td>
                      <button
                        type="button"
                        className="btn-ghost"
                        onClick={() => updateProduct(p.id, { available: !p.available })}
                      >
                        {p.available ? 'In Stock' : 'Sold Out'}
                      </button>
                    </td>
                    <td>{p.featured ? '★ Yes' : 'No'}</td>
                    <td>
                      <div className="btn-row">
                        <button type="button" className="btn-secondary" onClick={() => startEdit(p)}>Edit</button>
                        <button type="button" className="btn-ghost" onClick={() => deleteProduct(p.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'add-product' && (
          <form className="stat-card checkout-form" style={{ maxWidth: '720px' }} onSubmit={handleSaveProduct}>
            <h3 className="card-title">{editingId ? 'Edit Bouquet' : 'Create New Bouquet'}</h3>
            <div className="two-col-inputs">
              <input placeholder="Name (EN) *" value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} required />
              <input placeholder="Name (RU)" value={form.nameRu} onChange={(e) => setForm({ ...form, nameRu: e.target.value })} />
            </div>
            <div className="two-col-inputs">
              <input placeholder="Name (UZ)" value={form.nameUz} onChange={(e) => setForm({ ...form, nameUz: e.target.value })} />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="two-col-inputs">
              <input type="number" placeholder="Price (UZS) *" value={form.priceUzs} onChange={(e) => setForm({ ...form, priceUzs: e.target.value })} required />
              <input placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </div>
            <label className="muted-price">
              Upload local photo (stored as data URL in localStorage):
              <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ marginTop: '6px', width: '100%' }} />
            </label>
            <textarea rows="3" placeholder="Description" value={form.descEn} onChange={(e) => setForm({ ...form, descEn: e.target.value })} />
            <div className="btn-row">
              <label><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Available</label>
              <label><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
              <label><input type="checkbox" checked={form.bestSeller} onChange={(e) => setForm({ ...form, bestSeller: e.target.checked })} /> Best Seller</label>
              <label><input type="checkbox" checked={form.isNew} onChange={(e) => setForm({ ...form, isNew: e.target.checked })} /> New Arrival</label>
            </div>
            <div className="btn-row">
              <button type="submit" className="btn-primary">{editingId ? 'Save Changes' : 'Add Product'}</button>
              {editingId && (
                <button type="button" className="btn-ghost" onClick={() => { setEditingId(null); setForm(EMPTY_FORM); }}>
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        )}

        {tab === 'orders' && (
          <div className="stat-card" style={{ overflowX: 'auto' }}>
            <div className="toolbar" style={{ marginBottom: '14px' }}>
              <select value={orderFilter} onChange={(e) => setOrderFilter(e.target.value)}>
                <option value="All">All Statuses</option>
                {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Address</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Telegram</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => (
                  <tr key={o.id}>
                    <td><strong>#{o.id}</strong><div className="muted-price">{o.createdAt}</div></td>
                    <td>{o.customerName}<div className="muted-price">{o.customerPhone}</div></td>
                    <td>{o.deliveryAddress}</td>
                    <td>{(o.items || []).map((i) => `${i.name} ×${i.qty}`).join(', ')}</td>
                    <td>{Number(o.totalUzs).toLocaleString()} UZS</td>
                    <td>
                      <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)}>
                        {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <span>{o.telegramStatus || 'local'}</span>
                      {o.telegramStatus !== 'sent' && (
                        <button
                          type="button"
                          className="btn-ghost"
                          disabled={retryingId === o.id}
                          onClick={() => handleRetryTelegram(o)}
                        >
                          Retry
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'customers' && (
          <div className="stat-card" style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr><th>Customer</th><th>Phone</th><th>Orders</th><th>Last Address</th><th>Spend</th></tr>
              </thead>
              <tbody>
                {Object.values(
                  orders.reduce((acc, o) => {
                    const key = o.customerPhone || o.customerName;
                    if (!acc[key]) {
                      acc[key] = { name: o.customerName, phone: o.customerPhone, address: o.deliveryAddress, count: 0, spend: 0 };
                    }
                    acc[key].count += 1;
                    acc[key].spend += Number(o.totalUzs || 0);
                    return acc;
                  }, {})
                ).map((c) => (
                  <tr key={c.phone || c.name}>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.phone}</td>
                    <td>{c.count}</td>
                    <td>{c.address}</td>
                    <td>{c.spend.toLocaleString()} UZS</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'favorites-stats' && (
          <div className="stat-card">
            <h3 className="card-title">Favorites Statistics ({favorites.length} active in current browser)</h3>
            <table className="admin-table">
              <thead>
                <tr><th>Bouquet</th><th>Saved Count</th><th>In My Favorites</th></tr>
              </thead>
              <tbody>
                {[...products]
                  .sort((a, b) => (b.favoritesCount || 0) - (a.favoritesCount || 0))
                  .map((p) => (
                    <tr key={p.id}>
                      <td>{p.i18n?.en?.name}</td>
                      <td>{p.favoritesCount || 0}</td>
                      <td>{favorites.includes(p.id) ? '♥ Yes' : 'No'}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'sales-stats' && (
          <div className="stat-card">
            <h3 className="card-title">Sales Statistics</h3>
            <p>Confirmed/Active Revenue: <strong>{metrics.revenue.toLocaleString()} UZS</strong></p>
            <table className="admin-table">
              <thead>
                <tr><th>Bouquet</th><th>Units Sold</th><th>Estimated Revenue</th></tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.i18n?.en?.name}</td>
                    <td>{p.salesCount || 0}</td>
                    <td>{((p.salesCount || 0) * Number(p.priceUzs || 0)).toLocaleString()} UZS</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'settings' && (
          <div className="stat-card checkout-form" style={{ maxWidth: '640px' }}>
            <h3 className="card-title">Boutique & Telegram Configuration</h3>
            <p>Telegram Bot: <strong>@floristicmagazin_bot</strong> (Admin Chat ID: <code>1838847684</code>)</p>
            <p className="muted-price">
              Server secrets live exclusively in Vercel env vars (<code>TELEGRAM_BOT_TOKEN</code>, <code>TELEGRAM_ADMIN_CHAT_ID</code>). Never place tokens in frontend code.
            </p>
            <div className="btn-row">
              <button type="button" className="btn-secondary" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                Theme: {theme.toUpperCase()}
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  localStorage.setItem('blossom_products', JSON.stringify(INITIAL_PRODUCTS));
                  localStorage.setItem('blossom_orders', JSON.stringify(INITIAL_ORDERS));
                  window.location.reload();
                }}
              >
                Reset Demo Data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}