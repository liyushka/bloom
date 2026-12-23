import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

const BlossomContext = createContext(null);

export const INITIAL_PRODUCTS = [
  {
    id: 'p-1',
    category: 'Roses',
    priceUzs: 480000,
    available: true,
    featured: true,
    bestSeller: true,
    isNew: false,
    salesCount: 64,
    favoritesCount: 29,
    image: 'https://i.pinimg.com/736x/ab/3c/56/ab3c56abfc26612da1af6b2b167bcc1a.jpg',
    i18n: {
      en: { name: 'Velvet Coral Roses', desc: 'Ecuadorian coral and dusty rose stems wrapped in botanical linen.' },
      ru: { name: 'Бархатные коралловые розы', desc: 'Эквадорские розы кораллового и пудрового оттенков в льняной упаковке.' },
      uz: { name: 'Baxmal marjon atirgullar', desc: 'Zig‘ir matoga o‘ralgan marjon va pushti Ekvador atirgullari.' },
    },
  },
  {
    id: 'p-2',
    category: 'Tulips',
    priceUzs: 360000,
    available: true,
    featured: true,
    bestSeller: true,
    isNew: true,
    salesCount: 51,
    favoritesCount: 22,
    image: 'https://i.pinimg.com/1200x/be/8d/d6/be8dd609609685c6c0bc3a8d756e0e4f.jpg',
    i18n: {
      en: { name: 'Buttercup Spring Tulips', desc: 'Crisp double tulips in butter yellow and warm peach.' },
      ru: { name: 'Весенние тюльпаны Баттеркап', desc: 'Махровые тюльпаны оттенка топленого масла и теплого персика.' },
      uz: { name: 'Bahorgi sariq lolalar', desc: 'Sariq va shaftoli tusli nafis qo‘shaloq lolalar guldastasi.' },
    },
  },
  {
    id: 'p-3',
    category: 'Peonies',
    priceUzs: 690000,
    available: true,
    featured: true,
    bestSeller: true,
    isNew: false,
    salesCount: 47,
    favoritesCount: 41,
    image: 'https://i.pinimg.com/736x/57/25/9e/57259edfbf35c00882c9d8470a624024.jpg',
    i18n: {
      en: { name: 'Sarah Bernhardt Peonies', desc: 'Lush burgundy-rose peonies with eucalyptus sprigs.' },
      ru: { name: 'Пионы Сара Бернар', desc: 'Пышные пионы бордово-розового тона с ветками эвкалипта.' },
      uz: { name: 'Sara Bernhardt pionlari', desc: 'Evkalipt shoxchalari bilan uyg‘unlashgan hashamatli pionlar.' },
    },
  },
  {
    id: 'p-4',
    category: 'Mixed Bouquets',
    priceUzs: 540000,
    available: true,
    featured: false,
    bestSeller: true,
    isNew: true,
    salesCount: 39,
    favoritesCount: 18,
    image: 'https://i.pinimg.com/736x/ac/39/07/ac390772bb2747750d36ed10e25b970c.jpg',
    i18n: {
      en: { name: 'Botanical Meadow Edit', desc: 'Artisanal mix of garden roses, ranunculus, and sage foliage.' },
      ru: { name: 'Ботанический луг', desc: 'Авторский микс садовых роз, ранункулюсов и зелени шалфея.' },
      uz: { name: 'Botanik o‘tloq guldastasi', desc: 'Bog‘ atirgullari, lyutik va mavrak barglari uyg‘unligi.' },
    },
  },
  {
    id: 'p-5',
    category: 'Luxury Bouquets',
    priceUzs: 1250000,
    available: true,
    featured: true,
    bestSeller: false,
    isNew: true,
    salesCount: 24,
    favoritesCount: 35,
    image: 'https://i.pinimg.com/1200x/05/63/92/0563926c2abad269be041400bf542d48.jpg',
    i18n: {
      en: { name: 'Imperial Plum & Rose', desc: 'Grand architectural composition in deep rose and plum tones.' },
      ru: { name: 'Императорский слива и роза', desc: 'Крупная композиция в глубоких розовых и сливовых тонах.' },
      uz: { name: 'Imperiya atirgul kompozitsiyasi', desc: 'Tiniq pushti va olxo‘ri ranglaridagi katta bayramona guldasta.' },
    },
  },
  {
    id: 'p-6',
    category: 'Wedding Flowers',
    priceUzs: 980000,
    available: true,
    featured: false,
    bestSeller: false,
    isNew: false,
    salesCount: 19,
    favoritesCount: 27,
    image: 'https://i.pinimg.com/1200x/a4/c4/6a/a4c46aa1dee01d9857a329cb638807c9.jpg',
    i18n: {
      en: { name: 'Bridal Silk Cascade', desc: 'Romantic ceremony bouquet with soft blush blooms and ribbon.' },
      ru: { name: 'Свадебный каскад', desc: 'Романтичный букет невесты с нежными бутонами и лентой.' },
      uz: { name: 'Kelinlik kaskad guldastasi', desc: 'Nafis gullar va lenta bilan bezatilgan to‘y guldastasi.' },
    },
  },
  {
    id: 'p-7',
    category: 'Seasonal Flowers',
    priceUzs: 410000,
    available: true,
    featured: false,
    bestSeller: false,
    isNew: true,
    salesCount: 31,
    favoritesCount: 15,
    image: 'https://i.pinimg.com/736x/18/91/a2/1891a225b75b269a848ada952a3dc9c6.jpg',
    i18n: {
      en: { name: 'Winter Orchard Branch', desc: 'Seasonal blossoms paired with textured berries and pine.' },
      ru: { name: 'Зимний сад', desc: 'Сезонные соцветия в сочетании с ягодами и хвоей.' },
      uz: { name: 'Qishki bog‘ guldastasi', desc: 'Mavsumiy gullar, rezavorlar va archa shoxchalari.' },
    },
  },
  {
    id: 'p-8',
    category: 'Gifts',
    priceUzs: 620000,
    available: true,
    featured: true,
    bestSeller: false,
    isNew: false,
    salesCount: 28,
    favoritesCount: 19,
    image: 'https://i.pinimg.com/1200x/39/80/77/398077d463a328a134447f0b2ccdd80e.jpg',
    i18n: {
      en: { name: 'Peach Hatbox & Truffles', desc: 'Signature hatbox arrangement ready for gifting.' },
      ru: { name: 'Персиковая шляпная коробка', desc: 'Фирменная композиция в коробке, готовая к вручению.' },
      uz: { name: 'Shaftoli qutidagi sovg‘a', desc: 'Sovg‘aga tayyor nafis qutidagi gul kompozitsiyasi.' },
    },
  },
  {
    id: 'p-9',
    category: 'Roses',
    priceUzs: 520000,
    available: false,
    featured: false,
    bestSeller: false,
    isNew: false,
    salesCount: 36,
    favoritesCount: 14,
    image: 'https://i.pinimg.com/736x/a6/e3/fb/a6e3fb17a508eb430558e9d39d3caaf9.jpg',
    i18n: {
      en: { name: 'Burgundy Velvet Edit', desc: 'Deep wine-toned roses for dramatic evening gestures.' },
      ru: { name: 'Бордовый бархат', desc: 'Насыщенные винные розы для выразительных признаний.' },
      uz: { name: 'Bordo baxmal atirgullar', desc: 'Kechki uchrashuvlar uchun to‘q bordo tusli atirgullar.' },
    },
  },
  {
    id: 'p-10',
    category: 'Mixed Bouquets',
    priceUzs: 455000,
    available: true,
    featured: false,
    bestSeller: false,
    isNew: true,
    salesCount: 22,
    favoritesCount: 12,
    image: 'https://i.pinimg.com/736x/ad/ce/0c/adce0c8c82d98eca203514128edf7b09.jpg',
    i18n: {
      en: { name: 'Sunlit Coral Atelier', desc: 'Cheerful coral and amber stems with crisp greenery.' },
      ru: { name: 'Солнечный коралл', desc: 'Яркие коралловые и янтарные цветы со свежей зеленью.' },
      uz: { name: 'Quyoshli marjon guldastasi', desc: 'Yorqin marjon va sarg‘ish gullar hamda ko‘katlar.' },
    },
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'BLM-1042',
    createdAt: '2026-12-20 14:20',
    customerName: 'Madina Karimova',
    customerPhone: '+998 90 123 45 67',
    deliveryAddress: 'Tashkent, Mirzo Ulugbek, Buyuk Ipak Yuli 44',
    deliveryDate: '2026-12-24',
    deliveryTime: '12:00 - 14:00',
    deliveryMethod: 'Courier',
    paymentMethod: 'Cash',
    comment: 'Call 10 min before arrival',
    status: 'Confirmed',
    subtotalUzs: 480000,
    deliveryUzs: 35000,
    totalUzs: 515000,
    items: [{ id: 'p-1', name: 'Velvet Coral Roses', qty: 1, priceUzs: 480000 }],
    telegramStatus: 'sent',
  },
  {
    id: 'BLM-1043',
    createdAt: '2026-12-22 18:05',
    customerName: 'Timur Akhmedov',
    customerPhone: '+998 93 555 01 92',
    deliveryAddress: 'Tashkent, Yakkasaray, Shota Rustaveli 18',
    deliveryDate: '2026-12-24',
    deliveryTime: '17:00 - 19:00',
    deliveryMethod: 'Courier',
    paymentMethod: 'Card on delivery',
    comment: 'Include handwritten card',
    status: 'Preparing',
    subtotalUzs: 690000,
    deliveryUzs: 35000,
    totalUzs: 725000,
    items: [{ id: 'p-3', name: 'Sarah Bernhardt Peonies', qty: 1, priceUzs: 690000 }],
    telegramStatus: 'sent',
  },
];

export const TRANSLATIONS = {
  en: {
    brand: 'BLOSSOM',
    nav: { home: 'Home', catalog: 'Catalog', favorites: 'Favorites', about: 'About & Delivery', contact: 'Contact', admin: 'Admin' },
    actions: {
      shopNow: 'Shop Now',
      explore: 'Explore Collection',
      addToCart: 'Add to Cart',
      inStock: 'In Stock',
      outOfStock: 'Sold Out',
      details: 'Details',
      login: 'Admin Login',
      logout: 'Logout',
      cart: 'Cart',
      checkout: 'Checkout',
      clear: 'Clear',
      retryTelegram: 'Retry Telegram Notification',
    },
    categories: {
      All: 'All',
      Roses: 'Roses',
      Tulips: 'Tulips',
      Peonies: 'Peonies',
      'Mixed Bouquets': 'Mixed Bouquets',
      'Luxury Bouquets': 'Luxury Bouquets',
      'Wedding Flowers': 'Wedding Flowers',
      'Seasonal Flowers': 'Seasonal Flowers',
      Gifts: 'Gifts',
    },
    currency: 'UZS',
    deliveryFee: 35000,
    pickupFee: 0,
  },
  ru: {
    brand: 'BLOSSOM',
    nav: { home: 'Главная', catalog: 'Каталог', favorites: 'Избранное', about: 'О нас и доставка', contact: 'Контакты', admin: 'Админ' },
    actions: {
      shopNow: 'Купить сейчас',
      explore: 'Смотреть коллекцию',
      addToCart: 'В корзину',
      inStock: 'В наличии',
      outOfStock: 'Нет в наличии',
      details: 'Подробнее',
      login: 'Вход',
      logout: 'Выйти',
      cart: 'Корзина',
      checkout: 'Оформить заказ',
      clear: 'Очистить',
      retryTelegram: 'Повторить отправку в Telegram',
    },
    categories: {
      All: 'Все',
      Roses: 'Розы',
      Tulips: 'Тюльпаны',
      Peonies: 'Пионы',
      'Mixed Bouquets': 'Сборные букеты',
      'Luxury Bouquets': 'Люкс букеты',
      'Wedding Flowers': 'Свадебные цветы',
      'Seasonal Flowers': 'Сезонные цветы',
      Gifts: 'Подарки',
    },
    currency: 'UZS',
    deliveryFee: 35000,
    pickupFee: 0,
  },
  uz: {
    brand: 'BLOSSOM',
    nav: { home: 'Bosh sahifa', catalog: 'Katalog', favorites: 'Sevimlilar', about: 'Biz va yetkazish', contact: 'Aloqa', admin: 'Admin' },
    actions: {
      shopNow: 'Xarid qilish',
      explore: 'To‘plamni ko‘rish',
      addToCart: 'Savatga',
      inStock: 'Mavjud',
      outOfStock: 'Tugagan',
      details: 'Batafsil',
      login: 'Kirish',
      logout: 'Chiqish',
      cart: 'Savat',
      checkout: 'Buyurtma berish',
      clear: 'Tozalash',
      retryTelegram: 'Telegram xabarini qayta yuborish',
    },
    categories: {
      All: 'Barchasi',
      Roses: 'Atirgullar',
      Tulips: 'Lolalar',
      Peonies: 'Pionlar',
      'Mixed Bouquets': 'Aralash guldastalar',
      'Luxury Bouquets': 'Hashamatli guldastalar',
      'Wedding Flowers': 'To‘y gullari',
      'Seasonal Flowers': 'Mavsumiy gullar',
      Gifts: 'Sovg‘alar',
    },
    currency: 'UZS',
    deliveryFee: 35000,
    pickupFee: 0,
  },
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function BlossomProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('blossom_theme') || 'light');
  const [lang, setLang] = useState(() => localStorage.getItem('blossom_lang') || 'en');
  const [motionPaused, setMotionPaused] = useState(() => localStorage.getItem('blossom_motion_paused') === 'true');
  const [products, setProducts] = useState(() => readStorage('blossom_products', INITIAL_PRODUCTS));
  const [favorites, setFavorites] = useState(() => readStorage('blossom_favorites', ['p-1', 'p-3']));
  const [cart, setCart] = useState(() => readStorage('blossom_cart', []));
  const [orders, setOrders] = useState(() => readStorage('blossom_orders', INITIAL_ORDERS));
  const [adminAuthed, setAdminAuthed] = useState(() => localStorage.getItem('blossom_admin_auth') === 'true');
  const [cartOpen, setCartOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('blossom_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('blossom_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('blossom_motion_paused', String(motionPaused));
  }, [motionPaused]);

  useEffect(() => {
    localStorage.setItem('blossom_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('blossom_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('blossom_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('blossom_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('blossom_admin_auth', String(adminAuthed));
  }, [adminAuthed]);

  const notify = (message, type = 'info') => {
    setToast({ message, type, id: Date.now() });
    window.clearTimeout(window.__blossomToastTimer);
    window.__blossomToastTimer = window.setTimeout(() => setToast(null), 3600);
  };

  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      setProducts((prods) =>
        prods.map((p) =>
          p.id === productId ? { ...p, favoritesCount: Math.max(0, (p.favoritesCount || 0) + (exists ? -1 : 1)) } : p
        )
      );
      notify(exists ? 'Removed from favorites' : 'Saved to favorites', 'info');
      return next;
    });
  };

  const addToCart = (product, qty = 1) => {
    if (!product.available) {
      notify('This bouquet is currently sold out', 'error');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + qty } : item));
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.i18n?.[lang]?.name || product.i18n?.en?.name || 'Bouquet',
          priceUzs: product.priceUzs,
          image: product.image,
          qty,
        },
      ];
    });
    notify('Added to cart', 'success');
  };

  const updateCartQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)));
  };

  const clearCart = () => setCart([]);

  const addProduct = (newProduct) => {
    const item = {
      ...newProduct,
      id: `p-${Date.now()}`,
      salesCount: 0,
      favoritesCount: 0,
    };
    setProducts((prev) => [item, ...prev]);
    notify('Product created', 'success');
  };

  const updateProduct = (id, patch) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    notify('Product updated', 'success');
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
    notify('Product deleted', 'info');
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    notify(`Order ${orderId}: ${status}`, 'success');
  };

  const sendTelegramNotification = async (order) => {
    const res = await fetch('/api/telegram-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      throw new Error(data.error || 'Telegram endpoint not configured');
    }
    return data;
  };

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      lang,
      setLang,
      t: TRANSLATIONS[lang] || TRANSLATIONS.en,
      motionPaused,
      setMotionPaused,
      products,
      favorites,
      toggleFavorite,
      cart,
      addToCart,
      updateCartQty,
      clearCart,
      cartOpen,
      setCartOpen,
      orders,
      setOrders,
      addProduct,
      updateProduct,
      deleteProduct,
      updateOrderStatus,
      adminAuthed,
      setAdminAuthed,
      loginModalOpen,
      setLoginModalOpen,
      toast,
      notify,
      sendTelegramNotification,
    }),
    [theme, lang, motionPaused, products, favorites, cart, cartOpen, orders, adminAuthed, loginModalOpen, toast]
  );

  return <BlossomContext.Provider value={value}>{children}</BlossomContext.Provider>;
}

export function useBlossom() {
  const ctx = useContext(BlossomContext);
  if (!ctx) throw new Error('useBlossom must be used inside BlossomProvider');
  return ctx;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <BlossomProvider>
        <App />
      </BlossomProvider>
    </BrowserRouter>
  </React.StrictMode>
);